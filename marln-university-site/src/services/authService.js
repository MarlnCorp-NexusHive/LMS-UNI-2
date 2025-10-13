// Authentication Service for Multi-Tenant LMS
import apiService from './apiService';

class AuthService {
  constructor() {
    this.endpoint = 'auth';
    this.tokenKey = 'authToken';
    this.refreshTokenKey = 'refreshToken';
    this.userKey = 'userData';
    this.tenantKey = 'currentTenant';
  }

  // Login with tenant context - Two-step authentication process
  async login(credentials) {
    const { email, password, tenantId, rememberMe = false } = credentials;
    
    try {
      // First try demo mode authentication
      const demoAuth = this._tryDemoAuthentication(email, password, tenantId);
      if (demoAuth.success) {
        console.log('🔍 Demo authentication successful');
        return demoAuth;
      }

      // If demo auth fails, try API authentication
      console.log('🔍 Demo auth failed, trying API authentication');
      
      // Step 1: Login API to get JWT token and userID
      const loginResponse = await this._makeLoginRequest(email, password, tenantId);
      
      if (!loginResponse.success) {
        return loginResponse;
      }

      const { id: userId, token } = loginResponse.data;
      
      // Step 2: Get user role using the userID and token
      const roleResponse = await this._getUserRole(userId, token, tenantId);
      
      if (!roleResponse.success) {
        return roleResponse;
      }

      // Extract role information and convert to lowercase to match system expectations
      const roleData = roleResponse.data[0]; // Get first role from array
      console.log('🔍 Role API Response:', roleData);
      console.log('🔍 Original Role Name:', roleData.roleName);
      
      // Map role names to system expectations
      const roleMapping = {
        'admin': 'admin',
        'administrator': 'admin',
        'instructor': 'instructor',
        'teacher': 'instructor',
        'student': 'student',
        'learner': 'student'
      };
      
      const originalRole = roleData.roleName.toLowerCase();
      const roleName = roleMapping[originalRole] || originalRole;
      console.log('🔍 Mapped Role Name:', roleName);
      const permissions = roleData.permissions || [];

      // Create user object with role information
      const user = {
        id: userId,
        userId: userId, // Add userId for user details fetching
        email: email,
        role: roleName,
        permissions: permissions.map(p => p.permissionName),
        roleId: roleData.roleId,
        roleDescription: roleData.roleDescription,
        tenantId: tenantId, // Add tenantId for user details fetching
        token: token // Add token for user details fetching
      };
      
      console.log('🔍 Created User Object:', user);
      console.log('🔍 User Role:', user.role);

      // Create tenant object
      const tenant = {
        id: tenantId,
        name: tenantId
      };
      
      // Store authentication data
      this.setToken(token);
      this.setUser(user);
      this.setTenant(tenant);
      
      // Set token expiration (assuming 2 hours from the JWT)
      const expirationTime = Date.now() + (2 * 60 * 60 * 1000); // 2 hours
      localStorage.setItem('tokenExpiration', expirationTime.toString());

      return {
        success: true,
        user,
        tenant,
        token
      };
    } catch (error) {
      console.error('Login error:', error);
      throw new Error(error.message || 'Login failed');
    }
  }

  // Demo authentication for local development
  _tryDemoAuthentication(email, password, tenantId) {
    console.log('🔍 Trying demo authentication for:', email);
    
    // Demo user credentials
    const demoUsers = [
      { id: 1, email: 'admin@uni.com', password: 'admin123', role: 'admin' },
      { id: 2, email: 'instructor@uni.com', password: 'instructor123', role: 'instructor' },
      { id: 3, email: 'student@uni.com', password: 'student123', role: 'student' },
    ];
    
    // Find matching user
    const user = demoUsers.find(u => u.email === email && u.password === password);
    
    if (!user) {
      console.log('🔍 Demo authentication failed: Invalid credentials');
      return {
        success: false,
        message: 'Invalid email or password'
      };
    }
    
    // Check tenant ID
    if (tenantId !== 'marln') {
      console.log('🔍 Demo authentication failed: Invalid tenant ID');
      return {
        success: false,
        message: 'Invalid tenant ID. Use "marln" for demo.'
      };
    }
    
    console.log('🔍 Demo authentication successful for:', user.role);
    
    // Create demo user object
    const demoUser = {
      id: user.id,
      userId: user.id,
      email: user.email,
      role: user.role,
      permissions: this._getDemoPermissions(user.role),
      roleId: user.id,
      roleDescription: `${user.role} role for demo`,
      tenantId: tenantId,
      token: `demo-token-${user.id}-${Date.now()}`
    };
    
    // Create demo tenant
    const tenant = {
      id: tenantId,
      name: 'MarLn University Demo'
    };
    
    // Store authentication data
    this.setToken(demoUser.token);
    this.setUser(demoUser);
    this.setTenant(tenant);
    
    // Set token expiration (2 hours)
    const expirationTime = Date.now() + (2 * 60 * 60 * 1000);
    localStorage.setItem('tokenExpiration', expirationTime.toString());
    
    return {
      success: true,
      user: demoUser,
      tenant,
      token: demoUser.token
    };
  }
  
  // Get demo permissions based on role
  _getDemoPermissions(role) {
    const permissions = {
      admin: ['read', 'write', 'delete', 'manage_users', 'manage_courses', 'view_analytics'],
      instructor: ['read', 'write', 'manage_courses', 'view_students', 'grade_assignments'],
      student: ['read', 'submit_assignments', 'view_grades', 'access_materials']
    };
    return permissions[role] || [];
  }

  // Step 1: Make login request to get JWT token and userID
  async _makeLoginRequest(email, password, tenantId) {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        mode: 'cors',
        headers: {
          'tenantId': tenantId,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization, tenantId'
        },
        body: JSON.stringify({
          email,
          password
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      return {
        success: true,
        data: data
      };
    } catch (error) {
      console.error('Login API error:', error);
      return {
        success: false,
        message: error.message || 'Login request failed'
      };
    }
  }

  // Step 2: Get user role using userID and token
  async _getUserRole(userId, token, tenantId) {
    try {
      const response = await fetch(`/rbac/user/${userId}`, {
        method: 'GET',
        mode: 'cors',
        headers: {
          'tenantId': tenantId,
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization, tenantId'
        }
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      return {
        success: true,
        data: data
      };
    } catch (error) {
      console.error('Role API error:', error);
      return {
        success: false,
        message: error.message || 'Role request failed'
      };
    }
  }

  // Logout
  async logout() {
    try {
      // Call logout endpoint to invalidate token on server
      await apiService.post(`${this.endpoint}/logout`);
    } catch (error) {
      console.warn('Logout API call failed:', error);
    } finally {
      // Clear local storage regardless of API call success
      this.clearAuthData();
    }
  }

  // Register new user
  async register(userData) {
    const { email, password, firstName, lastName, role, tenantId, ...additionalData } = userData;
    
    return apiService.post(`${this.endpoint}/register`, {
      email,
      password,
      first_name: firstName,
      last_name: lastName,
      role,
      tenant_id: tenantId,
      ...additionalData
    });
  }

  // Refresh token
  async refreshToken() {
    try {
      const refreshToken = this.getRefreshToken();
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      const response = await apiService.post(`${this.endpoint}/refresh`, {
        refresh_token: refreshToken
      });

      if (response.success) {
        const { token, refresh_token } = response.data;
        this.setToken(token);
        if (refresh_token) {
          this.setRefreshToken(refresh_token);
        }
        return token;
      }

      throw new Error('Token refresh failed');
    } catch (error) {
      console.error('Token refresh error:', error);
      this.clearAuthData();
      throw error;
    }
  }

  // Check if user is authenticated
  isAuthenticated() {
    const token = this.getToken();
    const user = this.getUser();
    
    if (!token || !user) {
      return false;
    }

    // Check token expiration
    const expirationTime = localStorage.getItem('tokenExpiration');
    if (expirationTime && Date.now() > parseInt(expirationTime)) {
      this.clearAuthData();
      return false;
    }

    return true;
  }

  // Get current user
  getCurrentUser() {
    return this.getUser();
  }

  // Get current tenant
  getCurrentTenant() {
    return this.getTenant();
  }

  // Check if user has specific role
  hasRole(role) {
    const user = this.getCurrentUser();
    return user && user.role === role;
  }

  // Check if user has any of the specified roles
  hasAnyRole(roles) {
    const user = this.getCurrentUser();
    return user && roles.includes(user.role);
  }

  // Check if user has permission
  hasPermission(permission) {
    const user = this.getCurrentUser();
    return user && user.permissions && user.permissions.includes(permission);
  }

  // Check if user has any of the specified permissions
  hasAnyPermission(permissions) {
    const user = this.getCurrentUser();
    return user && user.permissions && permissions.some(p => user.permissions.includes(p));
  }

  // Change password
  async changePassword(currentPassword, newPassword) {
    const user = this.getCurrentUser();
    if (!user) {
      throw new Error('User not authenticated');
    }

    return apiService.post(`${this.endpoint}/change-password`, {
      current_password: currentPassword,
      new_password: newPassword,
      user_id: user.id
    });
  }

  // Reset password request
  async requestPasswordReset(email, tenantId = null) {
    return apiService.post(`${this.endpoint}/reset-password`, {
      email,
      tenant_id: tenantId
    });
  }

  // Reset password with token
  async resetPassword(token, newPassword) {
    return apiService.post(`${this.endpoint}/reset-password-confirm`, {
      token,
      new_password: newPassword
    });
  }

  // Verify email
  async verifyEmail(token) {
    return apiService.post(`${this.endpoint}/verify-email`, {
      token
    });
  }

  // Resend verification email
  async resendVerificationEmail(email, tenantId = null) {
    return apiService.post(`${this.endpoint}/resend-verification`, {
      email,
      tenant_id: tenantId
    });
  }

  // Update user profile
  async updateProfile(profileData) {
    const user = this.getCurrentUser();
    if (!user) {
      throw new Error('User not authenticated');
    }

    const response = await apiService.put(`${this.endpoint}/profile`, profileData);
    
    if (response.success) {
      // Update stored user data
      const updatedUser = { ...user, ...response.data };
      this.setUser(updatedUser);
    }

    return response;
  }

  // Get user sessions
  async getUserSessions() {
    return apiService.get(`${this.endpoint}/sessions`);
  }

  // Revoke session
  async revokeSession(sessionId) {
    return apiService.delete(`${this.endpoint}/sessions/${sessionId}`);
  }

  // Revoke all sessions
  async revokeAllSessions() {
    return apiService.delete(`${this.endpoint}/sessions`);
  }

  // Get authentication status
  async getAuthStatus() {
    try {
      const response = await apiService.get(`${this.endpoint}/status`);
      return response;
    } catch (error) {
      console.error('Auth status check failed:', error);
      return { success: false, authenticated: false };
    }
  }

  // Switch tenant (for multi-tenant users)
  async switchTenant(tenantId) {
    try {
      const response = await apiService.post(`${this.endpoint}/switch-tenant`, {
        tenant_id: tenantId
      });

      if (response.success) {
        const { user, tenant } = response.data;
        this.setUser(user);
        this.setTenant(tenant);
        return { success: true, user, tenant };
      }

      return response;
    } catch (error) {
      console.error('Tenant switch failed:', error);
      throw error;
    }
  }

  // Get available tenants for user
  async getAvailableTenants() {
    return apiService.get(`${this.endpoint}/tenants`);
  }

  // Token management
  getToken() {
    return localStorage.getItem(this.tokenKey);
  }

  setToken(token) {
    localStorage.setItem(this.tokenKey, token);
  }

  getRefreshToken() {
    return localStorage.getItem(this.refreshTokenKey);
  }

  setRefreshToken(refreshToken) {
    localStorage.setItem(this.refreshTokenKey, refreshToken);
  }

  getUser() {
    const userData = localStorage.getItem(this.userKey);
    return userData ? JSON.parse(userData) : null;
  }

  setUser(user) {
    localStorage.setItem(this.userKey, JSON.stringify(user));
  }

  getTenant() {
    const tenantData = localStorage.getItem(this.tenantKey);
    return tenantData ? JSON.parse(tenantData) : null;
  }

  setTenant(tenant) {
    localStorage.setItem(this.tenantKey, JSON.stringify(tenant));
  }

  // Clear all authentication data
  clearAuthData() {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.refreshTokenKey);
    localStorage.removeItem(this.userKey);
    localStorage.removeItem(this.tenantKey);
    localStorage.removeItem('tokenExpiration');
  }

  // Auto-refresh token setup
  setupTokenRefresh() {
    // Check token every 5 minutes
    setInterval(async () => {
      if (this.isAuthenticated()) {
        const expirationTime = localStorage.getItem('tokenExpiration');
        if (expirationTime) {
          const timeUntilExpiry = parseInt(expirationTime) - Date.now();
          // Refresh if token expires in less than 5 minutes
          if (timeUntilExpiry < 5 * 60 * 1000) {
            try {
              await this.refreshToken();
              console.log('Token refreshed successfully');
            } catch (error) {
              console.error('Token refresh failed:', error);
              this.clearAuthData();
              // Redirect to login page
              window.location.href = '/login';
            }
          }
        }
      }
    }, 5 * 60 * 1000);
  }
}

// Create singleton instance
const authService = new AuthService();

// Setup automatic token refresh
authService.setupTokenRefresh();

export default authService;
