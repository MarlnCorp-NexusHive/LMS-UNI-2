import React, { createContext, useContext, useState, useEffect } from 'react';
import apiService from '../services/apiService';

const TenantContext = createContext();

export const TenantProvider = ({ children }) => {
  const [currentTenant, setCurrentTenant] = useState(null);
  const [tenants, setTenants] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Initialize tenant from localStorage or URL
  useEffect(() => {
    const initializeTenant = async () => {
      try {
        // Skip tenant initialization for root path, tenant creation page, and any tenant-related pages
        const currentPath = window.location.pathname;
        if (currentPath === '/' || currentPath === '/tenant' || currentPath.startsWith('/tenant/')) {
          return;
        }

        // Check for tenant in URL (e.g., /tenant/university-1/dashboard)
        const pathSegments = window.location.pathname.split('/');
        const tenantFromUrl = pathSegments[1] === 'tenant' ? pathSegments[2] : null;
        
        // Check for tenant in localStorage
        const savedTenant = localStorage.getItem('currentTenant');
        console.log('🔍 TenantContext Debug:', {
          currentPath,
          savedTenant,
          tenantFromUrl: pathSegments[1] === 'tenant' ? pathSegments[2] : null
        });
        
        // Check for tenant in subdomain (e.g., university1.marln.com)
        const subdomain = window.location.hostname.split('.')[0];
        const tenantFromSubdomain = subdomain !== 'www' && subdomain !== 'localhost' ? subdomain : null;
        
        const tenantId = tenantFromUrl || savedTenant || tenantFromSubdomain;
        
        if (tenantId) {
          await loadTenant(tenantId);
        } else {
          // Load default tenant or show tenant selection
          await loadDefaultTenant();
        }
      } catch (err) {
        console.error('Failed to initialize tenant:', err);
        setError('Failed to load tenant information');
      }
    };

    initializeTenant();
  }, []);

  const loadTenant = async (tenantId) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // In a real implementation, this would fetch from your backend
      const tenant = await fetchTenantFromAPI(tenantId);
      setCurrentTenant(tenant);
      localStorage.setItem('currentTenant', tenantId);
      
      // Update document title and meta tags
      document.title = `${tenant.name} - MarLn LMS`;
      
      // Update URL if needed (but not for root path, tenant creation page, or login)
      const currentPath = window.location.pathname;
      if (!currentPath.includes(`/tenant/${tenantId}`) && 
          currentPath !== '/' &&
          currentPath !== '/tenant' && 
          currentPath !== '/login' &&
          !currentPath.startsWith('/tenant/') &&
          !currentPath.includes('/tenant')) {
        const newPath = `/tenant/${tenantId}${currentPath}`;
        window.history.replaceState({}, '', newPath);
      }
    } catch (err) {
      console.error('Failed to load tenant:', err);
      setError(`Failed to load tenant: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const loadDefaultTenant = async () => {
    // Load the first available tenant or create a default one
    try {
      const defaultTenant = {
        id: 'default',
        name: 'MarLn University',
        domain: 'marln.com',
        settings: {
          theme: 'default',
          language: 'en',
          features: {
            ai: true,
            analytics: true,
            multiLanguage: true
          }
        },
        api: {
          baseUrl: import.meta.env.VITE_API_BASE_URL || 'https://api.marln.com',
          version: 'v1'
        }
      };
      
      setCurrentTenant(defaultTenant);
    } catch (err) {
      console.error('Failed to load default tenant:', err);
      setError('Failed to load default tenant');
    }
  };

  const switchTenant = async (tenantId) => {
    await loadTenant(tenantId);
  };

  const getTenantConfig = () => {
    if (!currentTenant) return null;
    
    return {
      id: currentTenant.id,
      name: currentTenant.name,
      apiBaseUrl: currentTenant.api?.baseUrl || import.meta.env.VITE_API_BASE_URL,
      apiVersion: currentTenant.api?.version || 'v1',
      features: currentTenant.settings?.features || {},
      theme: currentTenant.settings?.theme || 'default',
      language: currentTenant.settings?.language || 'en'
    };
  };

  const getApiHeaders = () => {
    const config = getTenantConfig();
    if (!config) return {};

    return {
      'Content-Type': 'application/json',
      'X-Tenant-ID': config.id,
      'X-API-Version': config.apiVersion,
      'Authorization': `Bearer ${localStorage.getItem('authToken') || ''}`,
      'X-Client-Version': '1.0.0',
      'X-Platform': 'web'
    };
  };

  const getApiUrl = (endpoint) => {
    const config = getTenantConfig();
    if (!config) return endpoint;
    
    const baseUrl = config.apiBaseUrl;
    const version = config.apiVersion;
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint.slice(1) : endpoint;
    
    return `${baseUrl}/${version}/${cleanEndpoint}`;
  };

  const clearTenantData = () => {
    setCurrentTenant(null);
    localStorage.removeItem('currentTenant');
    console.log('🧹 Tenant data cleared');
  };

  const value = {
    currentTenant,
    tenants,
    isLoading,
    error,
    switchTenant,
    getTenantConfig,
    getApiHeaders,
    getApiUrl,
    reloadTenant: () => currentTenant && loadTenant(currentTenant.id),
    clearTenantData
  };

  // Inject tenant context into API service
  useEffect(() => {
    apiService.setTenantContext(value);
  }, [value]);

  return (
    <TenantContext.Provider value={value}>
      {children}
    </TenantContext.Provider>
  );
};

export const useTenant = () => {
  const context = useContext(TenantContext);
  if (!context) {
    throw new Error('useTenant must be used within a TenantProvider');
  }
  return context;
};

// Mock function - replace with actual API call
const fetchTenantFromAPI = async (tenantId) => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Mock tenant data - replace with actual API response
  const mockTenants = {
    'university-1': {
      id: 'university-1',
      name: 'King Saud University',
      domain: 'ksu.marln.com',
      settings: {
        theme: 'ksu',
        language: 'ar',
        features: {
          ai: true,
          analytics: true,
          multiLanguage: true,
          hijriCalendar: true
        }
      },
      api: {
        baseUrl: 'https://api.marln.com',
        version: 'v1'
      }
    },
    'university-2': {
      id: 'university-2',
      name: 'King Abdulaziz University',
      domain: 'kau.marln.com',
      settings: {
        theme: 'kau',
        language: 'ar',
        features: {
          ai: true,
          analytics: true,
          multiLanguage: true,
          hijriCalendar: true
        }
      },
      api: {
        baseUrl: 'https://api.marln.com',
        version: 'v1'
      }
    },
    'default': {
      id: 'default',
      name: 'MarLn University',
      domain: 'marln.com',
      settings: {
        theme: 'default',
        language: 'en',
        features: {
          ai: true,
          analytics: true,
          multiLanguage: true
        }
      },
      api: {
        baseUrl: 'https://api.marln.com',
        version: 'v1'
      }
    }
  };

  return mockTenants[tenantId] || mockTenants['default'];
};
