// User Service for fetching user details
import apiService from './apiService';

class UserService {
  // Get user details by ID
  async getUserDetails(userId, tenantId, token) {
    try {
      console.log('🔍 Fetching user details for ID:', userId);
      
      const response = await fetch(`/api/user/${userId}`, {
        method: 'GET',
        headers: {
          'tenantId': tenantId,
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const userData = await response.json();
      console.log('✅ User details fetched successfully:', userData);
      
      return {
        success: true,
        data: userData
      };
    } catch (error) {
      console.error('❌ Failed to fetch user details:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Get user profile with full name construction
  async getUserProfile(userId, tenantId, token) {
    try {
      const response = await this.getUserDetails(userId, tenantId, token);
      
      if (!response.success) {
        return response;
      }

      const userData = response.data;
      
      // Construct full name from available fields
      const fullName = this.constructFullName(
        userData.userFirstName,
        userData.userMiddleName,
        userData.userLastName
      );

      return {
        success: true,
        data: {
          ...userData,
          fullName,
          displayName: fullName,
          initials: this.getInitials(fullName)
        }
      };
    } catch (error) {
      console.error('❌ Failed to get user profile:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Construct full name from name parts
  constructFullName(firstName, middleName, lastName) {
    const nameParts = [firstName, middleName, lastName].filter(part => part && part.trim());
    return nameParts.join(' ').trim();
  }

  // Get user initials for avatar
  getInitials(fullName) {
    return fullName
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }
}

// Create singleton instance
const userService = new UserService();

export default userService;
