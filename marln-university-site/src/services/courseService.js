// Course API Service for Multi-Tenant LMS
import apiService from './apiService';

class CourseService {
  constructor() {
    this.endpoint = 'courses';
  }

  // Get all courses with pagination and filters
  async getCourses(params = {}) {
    const {
      page = 1,
      limit = 20,
      search = '',
      program = '',
      level = '',
      status = '',
      instructor = '',
      sortBy = 'name',
      sortOrder = 'asc',
      ...filters
    } = params;

    return apiService.get(this.endpoint, {
      page,
      limit,
      search,
      program,
      level,
      status,
      instructor,
      sort_by: sortBy,
      sort_order: sortOrder,
      ...filters
    });
  }

  // Get course by ID
  async getCourse(courseId) {
    return apiService.get(`${this.endpoint}/${courseId}`);
  }

  // Create new course
  async createCourse(courseData) {
    return apiService.post(this.endpoint, courseData);
  }

  // Update course
  async updateCourse(courseId, courseData) {
    return apiService.put(`${this.endpoint}/${courseId}`, courseData);
  }

  // Partial update course
  async patchCourse(courseId, updates) {
    return apiService.patch(`${this.endpoint}/${courseId}`, updates);
  }

  // Delete course
  async deleteCourse(courseId) {
    return apiService.delete(`${this.endpoint}/${courseId}`);
  }

  // Course content management
  async getCourseContent(courseId) {
    return apiService.get(`${this.endpoint}/${courseId}/content`);
  }

  async addCourseContent(courseId, contentData) {
    return apiService.post(`${this.endpoint}/${courseId}/content`, contentData);
  }

  async updateCourseContent(courseId, contentId, contentData) {
    return apiService.put(`${this.endpoint}/${courseId}/content/${contentId}`, contentData);
  }

  async deleteCourseContent(courseId, contentId) {
    return apiService.delete(`${this.endpoint}/${courseId}/content/${contentId}`);
  }

  // Course materials
  async getCourseMaterials(courseId) {
    return apiService.get(`${this.endpoint}/${courseId}/materials`);
  }

  async uploadCourseMaterial(courseId, file, materialType) {
    return apiService.uploadFile(
      `${this.endpoint}/${courseId}/materials`,
      file,
      { material_type: materialType }
    );
  }

  async deleteCourseMaterial(courseId, materialId) {
    return apiService.delete(`${this.endpoint}/${courseId}/materials/${materialId}`);
  }

  // Course assignments
  async getCourseAssignments(courseId) {
    return apiService.get(`${this.endpoint}/${courseId}/assignments`);
  }

  async createCourseAssignment(courseId, assignmentData) {
    return apiService.post(`${this.endpoint}/${courseId}/assignments`, assignmentData);
  }

  async updateCourseAssignment(courseId, assignmentId, assignmentData) {
    return apiService.put(`${this.endpoint}/${courseId}/assignments/${assignmentId}`, assignmentData);
  }

  async deleteCourseAssignment(courseId, assignmentId) {
    return apiService.delete(`${this.endpoint}/${courseId}/assignments/${assignmentId}`);
  }

  // Course enrollments
  async getCourseEnrollments(courseId) {
    return apiService.get(`${this.endpoint}/${courseId}/enrollments`);
  }

  async enrollStudentInCourse(courseId, studentId) {
    return apiService.post(`${this.endpoint}/${courseId}/enrollments`, {
      student_id: studentId
    });
  }

  async unenrollStudentFromCourse(courseId, studentId) {
    return apiService.delete(`${this.endpoint}/${courseId}/enrollments/${studentId}`);
  }

  async bulkEnrollStudents(courseId, studentIds) {
    return apiService.post(`${this.endpoint}/${courseId}/enrollments/bulk`, {
      student_ids: studentIds
    });
  }

  // Course instructors
  async getCourseInstructors(courseId) {
    return apiService.get(`${this.endpoint}/${courseId}/instructors`);
  }

  async assignInstructorToCourse(courseId, instructorId, role = 'instructor') {
    return apiService.post(`${this.endpoint}/${courseId}/instructors`, {
      instructor_id: instructorId,
      role
    });
  }

  async removeInstructorFromCourse(courseId, instructorId) {
    return apiService.delete(`${this.endpoint}/${courseId}/instructors/${instructorId}`);
  }

  // Course schedule
  async getCourseSchedule(courseId) {
    return apiService.get(`${this.endpoint}/${courseId}/schedule`);
  }

  async updateCourseSchedule(courseId, scheduleData) {
    return apiService.put(`${this.endpoint}/${courseId}/schedule`, scheduleData);
  }

  // Course analytics and progress
  async getCourseAnalytics(courseId, period = '30d') {
    return apiService.get(`${this.endpoint}/${courseId}/analytics`, {
      period
    });
  }

  async getCourseProgress(courseId) {
    return apiService.get(`${this.endpoint}/${courseId}/progress`);
  }

  async getCourseStatistics(courseId) {
    return apiService.get(`${this.endpoint}/${courseId}/statistics`);
  }

  // Course grades and assessment
  async getCourseGrades(courseId) {
    return apiService.get(`${this.endpoint}/${courseId}/grades`);
  }

  async updateStudentGrade(courseId, studentId, gradeData) {
    return apiService.put(`${this.endpoint}/${courseId}/grades/${studentId}`, gradeData);
  }

  async bulkUpdateGrades(courseId, gradesData) {
    return apiService.put(`${this.endpoint}/${courseId}/grades/bulk`, {
      grades: gradesData
    });
  }

  // Course announcements
  async getCourseAnnouncements(courseId) {
    return apiService.get(`${this.endpoint}/${courseId}/announcements`);
  }

  async createCourseAnnouncement(courseId, announcementData) {
    return apiService.post(`${this.endpoint}/${courseId}/announcements`, announcementData);
  }

  async updateCourseAnnouncement(courseId, announcementId, announcementData) {
    return apiService.put(`${this.endpoint}/${courseId}/announcements/${announcementId}`, announcementData);
  }

  async deleteCourseAnnouncement(courseId, announcementId) {
    return apiService.delete(`${this.endpoint}/${courseId}/announcements/${announcementId}`);
  }

  // Course discussions and forums
  async getCourseDiscussions(courseId) {
    return apiService.get(`${this.endpoint}/${courseId}/discussions`);
  }

  async createCourseDiscussion(courseId, discussionData) {
    return apiService.post(`${this.endpoint}/${courseId}/discussions`, discussionData);
  }

  async getCourseDiscussionPosts(courseId, discussionId) {
    return apiService.get(`${this.endpoint}/${courseId}/discussions/${discussionId}/posts`);
  }

  async createDiscussionPost(courseId, discussionId, postData) {
    return apiService.post(`${this.endpoint}/${courseId}/discussions/${discussionId}/posts`, postData);
  }

  // Course search and filtering
  async searchCourses(query, filters = {}) {
    return apiService.get(`${this.endpoint}/search`, {
      q: query,
      ...filters
    });
  }

  async getCoursesByProgram(programId) {
    return apiService.get(`${this.endpoint}/by-program/${programId}`);
  }

  async getCoursesByInstructor(instructorId) {
    return apiService.get(`${this.endpoint}/by-instructor/${instructorId}`);
  }

  // Course templates and cloning
  async getCourseTemplates() {
    return apiService.get(`${this.endpoint}/templates`);
  }

  async createCourseFromTemplate(courseId, templateId) {
    return apiService.post(`${this.endpoint}/${courseId}/from-template`, {
      template_id: templateId
    });
  }

  async cloneCourse(courseId, newCourseData) {
    return apiService.post(`${this.endpoint}/${courseId}/clone`, newCourseData);
  }

  // Course AI features
  async getCourseAIInsights(courseId, insightType = 'effectiveness') {
    return apiService.get(`${this.endpoint}/${courseId}/ai-insights`, {
      insight_type: insightType
    });
  }

  async generateCourseSummary(courseId) {
    return apiService.post(`${this.endpoint}/${courseId}/ai-summary`);
  }

  async generateCourseQuestions(courseId, count = 5) {
    return apiService.post(`${this.endpoint}/${courseId}/ai-questions`, {
      count
    });
  }

  // Course export and reporting
  async exportCourseData(courseId, format = 'csv') {
    return apiService.get(`${this.endpoint}/${courseId}/export`, {
      format
    });
  }

  async getCourseReport(courseId, reportType, params = {}) {
    return apiService.get(`${this.endpoint}/${courseId}/reports/${reportType}`, params);
  }

  // Course validation
  async validateCourseCode(code) {
    return apiService.get(`${this.endpoint}/validate-code`, { code });
  }

  // Cache management
  clearCourseCache(courseId = null) {
    if (courseId) {
      apiService.clearCache(`courses/${courseId}`);
    } else {
      apiService.clearCache('courses');
    }
  }
}

// Create singleton instance
const courseService = new CourseService();

export default courseService;
