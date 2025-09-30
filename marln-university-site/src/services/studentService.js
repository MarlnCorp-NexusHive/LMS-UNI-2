// Student API Service for Multi-Tenant LMS
import apiService from './apiService';

class StudentService {
  constructor() {
    this.endpoint = 'students';
  }

  // Get all students with pagination and filters
  async getStudents(params = {}) {
    const {
      page = 1,
      limit = 20,
      search = '',
      program = '',
      year = '',
      status = '',
      sortBy = 'name',
      sortOrder = 'asc',
      ...filters
    } = params;

    return apiService.get(this.endpoint, {
      page,
      limit,
      search,
      program,
      year,
      status,
      sort_by: sortBy,
      sort_order: sortOrder,
      ...filters
    });
  }

  // Get student by ID
  async getStudent(studentId) {
    return apiService.get(`${this.endpoint}/${studentId}`);
  }

  // Create new student
  async createStudent(studentData) {
    return apiService.post(this.endpoint, studentData);
  }

  // Update student
  async updateStudent(studentId, studentData) {
    return apiService.put(`${this.endpoint}/${studentId}`, studentData);
  }

  // Partial update student
  async patchStudent(studentId, updates) {
    return apiService.patch(`${this.endpoint}/${studentId}`, updates);
  }

  // Delete student
  async deleteStudent(studentId) {
    return apiService.delete(`${this.endpoint}/${studentId}`);
  }

  // Bulk operations
  async bulkCreateStudents(studentsData) {
    return apiService.post(`${this.endpoint}/bulk`, { students: studentsData });
  }

  async bulkUpdateStudents(updates) {
    return apiService.put(`${this.endpoint}/bulk`, { updates });
  }

  async bulkDeleteStudents(studentIds) {
    return apiService.delete(`${this.endpoint}/bulk`, {
      body: { student_ids: studentIds }
    });
  }

  // Student enrollment
  async enrollStudent(studentId, courseId) {
    return apiService.post(`${this.endpoint}/${studentId}/enrollments`, {
      course_id: courseId
    });
  }

  async unenrollStudent(studentId, courseId) {
    return apiService.delete(`${this.endpoint}/${studentId}/enrollments/${courseId}`);
  }

  async getStudentEnrollments(studentId) {
    return apiService.get(`${this.endpoint}/${studentId}/enrollments`);
  }

  // Student progress and analytics
  async getStudentProgress(studentId, courseId = null) {
    const params = courseId ? { course_id: courseId } : {};
    return apiService.get(`${this.endpoint}/${studentId}/progress`, params);
  }

  async getStudentAnalytics(studentId, period = '30d') {
    return apiService.get(`${this.endpoint}/${studentId}/analytics`, {
      period
    });
  }

  async getStudentAttendance(studentId, courseId = null, dateRange = null) {
    const params = {
      ...(courseId && { course_id: courseId }),
      ...(dateRange && { start_date: dateRange.start, end_date: dateRange.end })
    };
    return apiService.get(`${this.endpoint}/${studentId}/attendance`, params);
  }

  // Student assignments and grades
  async getStudentAssignments(studentId, status = null) {
    const params = status ? { status } : {};
    return apiService.get(`${this.endpoint}/${studentId}/assignments`, params);
  }

  async getStudentGrades(studentId, courseId = null) {
    const params = courseId ? { course_id: courseId } : {};
    return apiService.get(`${this.endpoint}/${studentId}/grades`, params);
  }

  // Student messages and notifications
  async getStudentMessages(studentId, unreadOnly = false) {
    const params = unreadOnly ? { unread_only: true } : {};
    return apiService.get(`${this.endpoint}/${studentId}/messages`, params);
  }

  async markMessageAsRead(studentId, messageId) {
    return apiService.patch(`${this.endpoint}/${studentId}/messages/${messageId}`, {
      read: true
    });
  }

  async getStudentNotifications(studentId) {
    return apiService.get(`${this.endpoint}/${studentId}/notifications`);
  }

  // Student profile and settings
  async updateStudentProfile(studentId, profileData) {
    return apiService.put(`${this.endpoint}/${studentId}/profile`, profileData);
  }

  async updateStudentSettings(studentId, settings) {
    return apiService.put(`${this.endpoint}/${studentId}/settings`, settings);
  }

  async changeStudentPassword(studentId, passwordData) {
    return apiService.post(`${this.endpoint}/${studentId}/change-password`, passwordData);
  }

  // Student documents and files
  async uploadStudentDocument(studentId, file, documentType) {
    return apiService.uploadFile(
      `${this.endpoint}/${studentId}/documents`,
      file,
      { document_type: documentType }
    );
  }

  async getStudentDocuments(studentId) {
    return apiService.get(`${this.endpoint}/${studentId}/documents`);
  }

  async deleteStudentDocument(studentId, documentId) {
    return apiService.delete(`${this.endpoint}/${studentId}/documents/${documentId}`);
  }

  // Student AI insights (integrated with existing AI service)
  async getStudentAIInsights(studentId, insightType = 'performance') {
    return apiService.get(`${this.endpoint}/${studentId}/ai-insights`, {
      insight_type: insightType
    });
  }

  // Student search and filtering
  async searchStudents(query, filters = {}) {
    return apiService.get(`${this.endpoint}/search`, {
      q: query,
      ...filters
    });
  }

  async getStudentsByProgram(programId) {
    return apiService.get(`${this.endpoint}/by-program/${programId}`);
  }

  async getStudentsByYear(year) {
    return apiService.get(`${this.endpoint}/by-year/${year}`);
  }

  // Export and reporting
  async exportStudents(format = 'csv', filters = {}) {
    return apiService.get(`${this.endpoint}/export`, {
      format,
      ...filters
    });
  }

  async getStudentReport(studentId, reportType, params = {}) {
    return apiService.get(`${this.endpoint}/${studentId}/reports/${reportType}`, params);
  }

  // Statistics and analytics
  async getStudentStatistics(filters = {}) {
    return apiService.get(`${this.endpoint}/statistics`, filters);
  }

  async getStudentDemographics() {
    return apiService.get(`${this.endpoint}/demographics`);
  }

  // Validation and verification
  async validateStudentEmail(email) {
    return apiService.get(`${this.endpoint}/validate-email`, { email });
  }

  async validateStudentId(studentId) {
    return apiService.get(`${this.endpoint}/validate-id`, { student_id: studentId });
  }

  // Cache management
  clearStudentCache(studentId = null) {
    if (studentId) {
      apiService.clearCache(`students/${studentId}`);
    } else {
      apiService.clearCache('students');
    }
  }
}

// Create singleton instance
const studentService = new StudentService();

export default studentService;
