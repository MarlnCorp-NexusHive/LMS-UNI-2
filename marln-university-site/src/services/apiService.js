// Centralized API Service for Multi-Tenant LMS
// Handles all API communications with tenant-aware routing

class ApiService {
  constructor() {
    this.baseConfig = {
      timeout: 30000, // 30 seconds
      retryAttempts: 3,
      retryDelay: 1000, // 1 second
    };
    
    this.requestQueue = new Map(); // For request deduplication
    this.cache = new Map(); // Simple in-memory cache
    this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
  }

  // Get tenant context (will be injected)
  getTenantContext() {
    // This will be set by the TenantProvider
    return window.__tenantContext || null;
  }

  // Set tenant context (called by TenantProvider)
  setTenantContext(tenantContext) {
    window.__tenantContext = tenantContext;
  }

  // Build full API URL with tenant context
  buildUrl(endpoint, params = {}) {
    const tenantContext = this.getTenantContext();
    if (!tenantContext) {
      throw new Error('Tenant context not available');
    }

    const baseUrl = tenantContext.getApiUrl(endpoint);
    const url = new URL(baseUrl);
    
    // Add query parameters
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.append(key, value);
      }
    });

    return url.toString();
  }

  // Get headers with tenant context
  getHeaders(customHeaders = {}) {
    const tenantContext = this.getTenantContext();
    if (!tenantContext) {
      throw new Error('Tenant context not available');
    }

    return {
      ...tenantContext.getApiHeaders(),
      ...customHeaders
    };
  }

  // Generate cache key
  getCacheKey(method, url, body) {
    const bodyString = body ? JSON.stringify(body) : '';
    return `${method}:${url}:${bodyString}`;
  }

  // Check if response is cached and valid
  getCachedResponse(cacheKey) {
    const cached = this.cache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
      return cached.data;
    }
    return null;
  }

  // Cache response
  setCachedResponse(cacheKey, data) {
    this.cache.set(cacheKey, {
      data,
      timestamp: Date.now()
    });
  }

  // Clear cache
  clearCache(pattern = null) {
    if (pattern) {
      for (const key of this.cache.keys()) {
        if (key.includes(pattern)) {
          this.cache.delete(key);
        }
      }
    } else {
      this.cache.clear();
    }
  }

  // Request deduplication
  getRequestKey(method, url, body) {
    const bodyString = body ? JSON.stringify(body) : '';
    return `${method}:${url}:${bodyString}`;
  }

  // Main request method with retry logic
  async request(method, endpoint, options = {}) {
    const {
      body,
      params = {},
      headers = {},
      timeout = this.baseConfig.timeout,
      retryAttempts = this.baseConfig.retryAttempts,
      useCache = true,
      skipDeduplication = false
    } = options;

    const url = this.buildUrl(endpoint, params);
    const requestKey = this.getRequestKey(method, url, body);
    const cacheKey = this.getCacheKey(method, url, body);

    // Check cache for GET requests
    if (useCache && method === 'GET') {
      const cached = this.getCachedResponse(cacheKey);
      if (cached) {
        console.log('📦 Cache hit:', endpoint);
        return cached;
      }
    }

    // Check for duplicate requests
    if (!skipDeduplication && this.requestQueue.has(requestKey)) {
      console.log('⏳ Waiting for duplicate request:', endpoint);
      return this.requestQueue.get(requestKey);
    }

    // Create request promise
    const requestPromise = this._makeRequest(method, url, {
      body,
      headers,
      timeout,
      retryAttempts
    });

    // Add to queue for deduplication
    if (!skipDeduplication) {
      this.requestQueue.set(requestKey, requestPromise);
    }

    try {
      const response = await requestPromise;
      
      // Cache successful GET responses
      if (useCache && method === 'GET' && response.success) {
        this.setCachedResponse(cacheKey, response);
      }

      return response;
    } finally {
      // Remove from queue
      if (!skipDeduplication) {
        this.requestQueue.delete(requestKey);
      }
    }
  }

  // Internal request method with retry logic
  async _makeRequest(method, url, options, attempt = 1) {
    const { body, headers, timeout, retryAttempts } = options;

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeout);

      const requestOptions = {
        method,
        headers: this.getHeaders(headers),
        signal: controller.signal,
        ...(body && { body: JSON.stringify(body) })
      };

      console.log(`🌐 API Request [${attempt}/${retryAttempts}]:`, method, url);

      const response = await fetch(url, requestOptions);
      clearTimeout(timeoutId);

      const data = await this._handleResponse(response);

      if (data.success) {
        console.log(`✅ API Success:`, method, url);
        return data;
      } else {
        throw new Error(data.message || 'API request failed');
      }
    } catch (error) {
      console.error(`❌ API Error [${attempt}/${retryAttempts}]:`, error.message);

      if (attempt < retryAttempts && this._shouldRetry(error)) {
        const delay = this.baseConfig.retryDelay * Math.pow(2, attempt - 1);
        console.log(`⏳ Retrying in ${delay}ms...`);
        
        await new Promise(resolve => setTimeout(resolve, delay));
        return this._makeRequest(method, url, options, attempt + 1);
      }

      throw this._handleError(error);
    }
  }

  // Handle response
  async _handleResponse(response) {
    const contentType = response.headers.get('content-type');
    
    let data;
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      data = { text: await response.text() };
    }

    if (!response.ok) {
      throw new Error(data.message || `HTTP ${response.status}: ${response.statusText}`);
    }

    return {
      success: true,
      data: data.data || data,
      meta: data.meta || {},
      status: response.status,
      headers: Object.fromEntries(response.headers.entries())
    };
  }

  // Handle errors
  _handleError(error) {
    if (error.name === 'AbortError') {
      return new Error('Request timeout');
    }
    
    if (error.message.includes('Failed to fetch')) {
      return new Error('Network error - please check your connection');
    }

    return error;
  }

  // Determine if request should be retried
  _shouldRetry(error) {
    if (error.name === 'AbortError') return true;
    if (error.message.includes('Network error')) return true;
    if (error.message.includes('timeout')) return true;
    return false;
  }

  // Convenience methods
  async get(endpoint, params = {}, options = {}) {
    return this.request('GET', endpoint, { params, ...options });
  }

  async post(endpoint, body = {}, options = {}) {
    return this.request('POST', endpoint, { body, ...options });
  }

  async put(endpoint, body = {}, options = {}) {
    return this.request('PUT', endpoint, { body, ...options });
  }

  async patch(endpoint, body = {}, options = {}) {
    return this.request('PATCH', endpoint, { body, ...options });
  }

  async delete(endpoint, options = {}) {
    return this.request('DELETE', endpoint, options);
  }

  // File upload method
  async uploadFile(endpoint, file, additionalData = {}, options = {}) {
    const formData = new FormData();
    formData.append('file', file);
    
    Object.entries(additionalData).forEach(([key, value]) => {
      formData.append(key, value);
    });

    const url = this.buildUrl(endpoint);
    const headers = this.getHeaders();
    delete headers['Content-Type']; // Let browser set it for FormData

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: formData
    });

    return this._handleResponse(response);
  }

  // Batch requests
  async batch(requests) {
    const promises = requests.map(({ method, endpoint, body, params, options }) => 
      this.request(method, endpoint, { body, params, ...options })
    );

    return Promise.allSettled(promises);
  }

  // Health check
  async healthCheck() {
    try {
      // Simple connectivity test - just try to reach the API base
      const response = await fetch('/api/auth/login', {
        method: 'OPTIONS',
        headers: {
          'tenantId': 'marln',
          'Content-Type': 'application/json'
        },
        signal: AbortSignal.timeout(3000) // 3 second timeout
      });
      
      // If we get any response (even 404/405), the API is reachable
      console.log('✅ API Health Check: API is reachable');
      return true;
    } catch (error) {
      console.log('❌ API Health Check: API is not reachable:', error.message);
      return false;
    }
  }
}

// Create singleton instance
const apiService = new ApiService();

export default apiService;
