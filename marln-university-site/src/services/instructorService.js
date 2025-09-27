// Instructor API Service for Multi-Tenant LMS
import apiService from './apiService';

class InstructorService {
  constructor() {
    this.endpoint = 'instructors';
  }

  // Get all instructors with pagination and filters
  async getInstructors(params = {}) {
    const {
      page = 1,
      limit = 20,
      search = '',
      department = '',
      status = '',
      sortBy = 'name',
      sortOrder = 'asc',
      ...filters
    } = params;

    return apiService.get(this.endpoint, {
      page,
      limit,
      search,
      department,
      status,
      sort_by: sortBy,
      sort_order: sortOrder,
      ...filters
    });
  }

  // Get instructor by ID
  async getInstructor(instructorId) {
    return apiService.get(`${this.endpoint}/${instructorId}`);
  }

  // Create new instructor
  async createInstructor(instructorData) {
    return apiService.post(this.endpoint, instructorData);
  }

  // Update instructor
  async updateInstructor(instructorId, instructorData) {
    return apiService.put(`${this.endpoint}/${instructorId}`, instructorData);
  }

  // Partial update instructor
  async patchInstructor(instructorId, updates) {
    return apiService.patch(`${this.endpoint}/${instructorId}`, updates);
  }

  // Delete instructor
  async deleteInstructor(instructorId) {
    return apiService.delete(`${this.endpoint}/${instructorId}`);
  }

  // Instructor courses
  async getInstructorCourses(instructorId) {
    return apiService.get(`${this.endpoint}/${instructorId}/courses`);
  }

  async assignCourseToInstructor(instructorId, courseId, role = 'instructor') {
    return apiService.post(`${this.endpoint}/${instructorId}/courses`, {
      course_id: courseId,
      role
    });
  }

  async removeCourseFromInstructor(instructorId, courseId) {
    return apiService.delete(`${this.endpoint}/${instructorId}/courses/${courseId}`);
  }

  // Instructor students
  async getInstructorStudents(instructorId, courseId = null) {
    const params = courseId ? { course_id: courseId } : {};
    return apiService.get(`${this.endpoint}/${instructorId}/students`, params);
  }

  async getInstructorStudentDetails(instructorId, studentId) {
    return apiService.get(`${this.endpoint}/${instructorId}/students/${studentId}`);
  }

  // Instructor assignments
  async getInstructorAssignments(instructorId, courseId = null) {
    const params = courseId ? { course_id: courseId } : {};
    return apiService.get(`${this.endpoint}/${instructorId}/assignments`, params);
  }

  async createAssignment(instructorId, assignmentData) {
    return apiService.post(`${this.endpoint}/${instructorId}/assignments`, assignmentData);
  }

  async updateAssignment(instructorId, assignmentId, assignmentData) {
    return apiService.put(`${this.endpoint}/${instructorId}/assignments/${assignmentId}`, assignmentData);
  }

  async deleteAssignment(instructorId, assignmentId) {
    return apiService.delete(`${this.endpoint}/${instructorId}/assignments/${assignmentId}`);
  }

  // Assignment submissions and grading
  async getAssignmentSubmissions(instructorId, assignmentId) {
    return apiService.get(`${this.endpoint}/${instructorId}/assignments/${assignmentId}/submissions`);
  }

  async gradeAssignmentSubmission(instructorId, assignmentId, submissionId, gradeData) {
    return apiService.put(
      `${this.endpoint}/${instructorId}/assignments/${assignmentId}/submissions/${submissionId}`,
      gradeData
    );
  }

  async bulkGradeSubmissions(instructorId, assignmentId, gradesData) {
    return apiService.put(
      `${this.endpoint}/${instructorId}/assignments/${assignmentId}/submissions/bulk`,
      { grades: gradesData }
    );
  }

  // Instructor grades and gradebook
  async getInstructorGradebook(instructorId, courseId = null) {
    const params = courseId ? { course_id: courseId } : {};
    return apiService.get(`${this.endpoint}/${instructorId}/gradebook`, params);
  }

  async updateStudentGrade(instructorId, courseId, studentId, gradeData) {
    return apiService.put(
      `${this.endpoint}/${instructorId}/courses/${courseId}/students/${studentId}/grade`,
      gradeData
    );
  }

  async getGradeStatistics(instructorId, courseId = null) {
    const params = courseId ? { course_id: courseId } : {};
    return apiService.get(`${this.endpoint}/${instructorId}/grade-statistics`, params);
  }

  // Instructor schedule
  async getInstructorSchedule(instructorId, dateRange = null) {
    const params = dateRange ? {
      start_date: dateRange.start,
      end_date: dateRange.end
    } : {};
    return apiService.get(`${this.endpoint}/${instructorId}/schedule`, params);
  }

  async updateInstructorSchedule(instructorId, scheduleData) {
    return apiService.put(`${this.endpoint}/${instructorId}/schedule`, scheduleData);
  }

  // Instructor materials
  async getInstructorMaterials(instructorId, courseId = null) {
    const params = courseId ? { course_id: courseId } : {};
    return apiService.get(`${this.endpoint}/${instructorId}/materials`, params);
  }

  async uploadInstructorMaterial(instructorId, file, materialData) {
    return apiService.uploadFile(
      `${this.endpoint}/${instructorId}/materials`,
      file,
      materialData
    );
  }

  async deleteInstructorMaterial(instructorId, materialId) {
    return apiService.delete(`${this.endpoint}/${instructorId}/materials/${materialId}`);
  }

  // Instructor messages and communication
  async getInstructorMessages(instructorId, unreadOnly = false) {
    const params = unreadOnly ? { unread_only: true } : {};
    return apiService.get(`${this.endpoint}/${instructorId}/messages`, params);
  }

  async sendMessageToStudent(instructorId, studentId, messageData) {
    return apiService.post(`${this.endpoint}/${instructorId}/messages`, {
      student_id: studentId,
      ...messageData
    });
  }

  async sendMessageToClass(instructorId, courseId, messageData) {
    return apiService.post(`${this.endpoint}/${instructorId}/messages`, {
      course_id: courseId,
      ...messageData
    });
  }

  async markMessageAsRead(instructorId, messageId) {
    return apiService.patch(`${this.endpoint}/${instructorId}/messages/${messageId}`, {
      read: true
    });
  }

  // Instructor notifications
  async getInstructorNotifications(instructorId) {
    return apiService.get(`${this.endpoint}/${instructorId}/notifications`);
  }

  async markNotificationAsRead(instructorId, notificationId) {
    return apiService.patch(`${this.endpoint}/${instructorId}/notifications/${notificationId}`, {
      read: true
    });
  }

  // Instructor analytics and insights
  async getInstructorAnalytics(instructorId, period = '30d') {
    return apiService.get(`${this.endpoint}/${instructorId}/analytics`, {
      period
    });
  }

  async getInstructorPerformanceMetrics(instructorId) {
    return apiService.get(`${this.endpoint}/${instructorId}/performance-metrics`);
  }

  async getInstructorStudentInsights(instructorId, courseId = null) {
    const params = courseId ? { course_id: courseId } : {};
    return apiService.get(`${this.endpoint}/${instructorId}/student-insights`, params);
  }

  // Instructor AI features
  async getInstructorAIInsights(instructorId, insightType = 'performance') {
    return apiService.get(`${this.endpoint}/${instructorId}/ai-insights`, {
      insight_type: insightType
    });
  }

  async generateAssignmentFeedback(instructorId, assignmentId, studentId) {
    return apiService.post(`${this.endpoint}/${instructorId}/ai-feedback`, {
      assignment_id: assignmentId,
      student_id: studentId
    });
  }

  async generateCourseInsights(instructorId, courseId) {
    return apiService.post(`${this.endpoint}/${instructorId}/ai-course-insights`, {
      course_id: courseId
    });
  }

  // Instructor profile and settings
  async updateInstructorProfile(instructorId, profileData) {
    return apiService.put(`${this.endpoint}/${instructorId}/profile`, profileData);
  }

  async updateInstructorSettings(instructorId, settings) {
    return apiService.put(`${this.endpoint}/${instructorId}/settings`, settings);
  }

  async changeInstructorPassword(instructorId, passwordData) {
    return apiService.post(`${this.endpoint}/${instructorId}/change-password`, passwordData);
  }

  // Instructor documents
  async getInstructorDocuments(instructorId) {
    return apiService.get(`${this.endpoint}/${instructorId}/documents`);
  }

  async uploadInstructorDocument(instructorId, file, documentType) {
    return apiService.uploadFile(
      `${this.endpoint}/${instructorId}/documents`,
      file,
      { document_type: documentType }
    );
  }

  async deleteInstructorDocument(instructorId, documentId) {
    return apiService.delete(`${this.endpoint}/${instructorId}/documents/${documentId}`);
  }

  // Instructor search and filtering
  async searchInstructors(query, filters = {}) {
    return apiService.get(`${this.endpoint}/search`, {
      q: query,
      ...filters
    });
  }

  async getInstructorsByDepartment(departmentId) {
    return apiService.get(`${this.endpoint}/by-department/${departmentId}`);
  }

  // Instructor availability
  async getInstructorAvailability(instructorId, dateRange) {
    return apiService.get(`${this.endpoint}/${instructorId}/availability`, {
      start_date: dateRange.start,
      end_date: dateRange.end
    });
  }

  async updateInstructorAvailability(instructorId, availabilityData) {
    return apiService.put(`${this.endpoint}/${instructorId}/availability`, availabilityData);
  }

  // Instructor reports
  async getInstructorReport(instructorId, reportType, params = {}) {
    return apiService.get(`${this.endpoint}/${instructorId}/reports/${reportType}`, params);
  }

  async exportInstructorData(instructorId, format = 'csv') {
    return apiService.get(`${this.endpoint}/${instructorId}/export`, {
      format
    });
  }

  // Instructor statistics
  async getInstructorStatistics(filters = {}) {
    return apiService.get(`${this.endpoint}/statistics`, filters);
  }

  // Cache management
  clearInstructorCache(instructorId = null) {
    if (instructorId) {
      apiService.clearCache(`instructors/${instructorId}`);
    } else {
      apiService.clearCache('instructors');
    }
  }
}

// Create singleton instance
const instructorService = new InstructorService();

export default instructorService;
