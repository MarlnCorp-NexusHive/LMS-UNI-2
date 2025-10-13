// Data Migration Service for transitioning from static data to API
// This service helps migrate existing static data to API calls

import studentService from './studentService';
import courseService from './courseService';
import instructorService from './instructorService';
import apiService from './apiService';

class DataMigrationService {
  constructor() {
    this.migrationStatus = {
      students: false,
      courses: false,
      instructors: false,
      programs: false
    };
  }

  // Check if API is available
  async checkApiAvailability() {
    try {
      const response = await apiService.healthCheck();
      return response;
    } catch (error) {
      console.warn('API not available, falling back to static data:', error);
      return false;
    }
  }

  // Migrate students data
  async migrateStudents(staticStudents) {
    try {
      const apiAvailable = await this.checkApiAvailability();
      if (!apiAvailable) {
        console.log('Using static students data');
        return staticStudents;
      }

      // Try to fetch from API first
      const response = await studentService.getStudents({ limit: 1000 });
      if (response.success && response.data.length > 0) {
        console.log('Using API students data');
        this.migrationStatus.students = true;
        return response.data;
      }

      // If API returns empty, use static data
      console.log('API returned empty students, using static data');
      return staticStudents;
    } catch (error) {
      console.warn('Failed to fetch students from API, using static data:', error);
      return staticStudents;
    }
  }

  // Migrate courses data
  async migrateCourses(staticCourses) {
    try {
      const apiAvailable = await this.checkApiAvailability();
      if (!apiAvailable) {
        console.log('Using static courses data');
        return staticCourses;
      }

      const response = await courseService.getCourses({ limit: 1000 });
      if (response.success && response.data.length > 0) {
        console.log('Using API courses data');
        this.migrationStatus.courses = true;
        return response.data;
      }

      console.log('API returned empty courses, using static data');
      return staticCourses;
    } catch (error) {
      console.warn('Failed to fetch courses from API, using static data:', error);
      return staticCourses;
    }
  }

  // Migrate instructors data
  async migrateInstructors(staticInstructors) {
    try {
      const apiAvailable = await this.checkApiAvailability();
      if (!apiAvailable) {
        console.log('Using static instructors data');
        return staticInstructors;
      }

      const response = await instructorService.getInstructors({ limit: 1000 });
      if (response.success && response.data.length > 0) {
        console.log('Using API instructors data');
        this.migrationStatus.instructors = true;
        return response.data;
      }

      console.log('API returned empty instructors, using static data');
      return staticInstructors;
    } catch (error) {
      console.warn('Failed to fetch instructors from API, using static data:', error);
      return staticInstructors;
    }
  }

  // Get migration status
  getMigrationStatus() {
    return this.migrationStatus;
  }

  // Check if any data is using API
  isUsingApi() {
    return Object.values(this.migrationStatus).some(status => status === true);
  }

  // Get data source info
  getDataSourceInfo() {
    return {
      students: this.migrationStatus.students ? 'API' : 'Static',
      courses: this.migrationStatus.courses ? 'API' : 'Static',
      instructors: this.migrationStatus.instructors ? 'API' : 'Static',
      programs: this.migrationStatus.programs ? 'API' : 'Static'
    };
  }

  // Force refresh from API
  async forceRefreshFromApi() {
    try {
      const apiAvailable = await this.checkApiAvailability();
      if (!apiAvailable) {
        throw new Error('API not available');
      }

      // Clear caches
      studentService.clearStudentCache();
      courseService.clearCourseCache();
      instructorService.clearInstructorCache();

      // Reset migration status
      this.migrationStatus = {
        students: false,
        courses: false,
        instructors: false,
        programs: false
      };

      return true;
    } catch (error) {
      console.error('Failed to force refresh from API:', error);
      return false;
    }
  }
}

// Create singleton instance
const dataMigrationService = new DataMigrationService();

export default dataMigrationService;
