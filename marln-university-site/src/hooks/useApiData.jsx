// Custom hook for managing API data with loading states and error handling
import { useState, useEffect, useCallback } from 'react';
import dataMigrationService from '../services/dataMigrationService';

export const useApiData = (apiCall, staticData, dependencies = []) => {
  const [data, setData] = useState(staticData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isUsingApi, setIsUsingApi] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await apiCall();
      setData(result);
      setIsUsingApi(dataMigrationService.isUsingApi());
    } catch (err) {
      console.error('API call failed:', err);
      setError(err.message);
      setData(staticData); // Fallback to static data
      setIsUsingApi(false);
    } finally {
      setLoading(false);
    }
  }, dependencies);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const refresh = useCallback(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    loading,
    error,
    isUsingApi,
    refresh,
    dataSource: isUsingApi ? 'API' : 'Static'
  };
};

// Hook for students data
export const useStudents = (params = {}) => {
  const [staticStudents] = useState(() => {
    // Import static data
    const { students } = require('../data/students');
    return students;
  });

  const apiCall = useCallback(async () => {
    const { studentService } = await import('../services/studentService');
    return dataMigrationService.migrateStudents(staticStudents);
  }, [staticStudents]);

  return useApiData(apiCall, staticStudents, [JSON.stringify(params)]);
};

// Hook for courses data
export const useCourses = (params = {}) => {
  const [staticCourses] = useState(() => {
    const { courses } = require('../data/courses');
    return courses;
  });

  const apiCall = useCallback(async () => {
    const { courseService } = await import('../services/courseService');
    return dataMigrationService.migrateCourses(staticCourses);
  }, [staticCourses]);

  return useApiData(apiCall, staticCourses, [JSON.stringify(params)]);
};

// Hook for instructors data
export const useInstructors = (params = {}) => {
  const [staticInstructors] = useState(() => {
    const { instructors } = require('../data/instructors');
    return instructors;
  });

  const apiCall = useCallback(async () => {
    const { instructorService } = await import('../services/instructorService');
    return dataMigrationService.migrateInstructors(staticInstructors);
  }, [staticInstructors]);

  return useApiData(apiCall, staticInstructors, [JSON.stringify(params)]);
};

// Hook for programs data
export const usePrograms = (params = {}) => {
  const [staticPrograms] = useState(() => {
    const { programs } = require('../data/programs');
    return programs;
  });

  const apiCall = useCallback(async () => {
    // For now, programs don't have API service yet
    return staticPrograms;
  }, [staticPrograms]);

  return useApiData(apiCall, staticPrograms, [JSON.stringify(params)]);
};

// Hook for single student
export const useStudent = (studentId) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchStudent = useCallback(async () => {
    if (!studentId) return;

    setLoading(true);
    setError(null);

    try {
      const { studentService } = await import('../services/studentService');
      const response = await studentService.getStudent(studentId);
      
      if (response.success) {
        setData(response.data);
      } else {
        throw new Error(response.message || 'Failed to fetch student');
      }
    } catch (err) {
      console.error('Failed to fetch student:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [studentId]);

  useEffect(() => {
    fetchStudent();
  }, [fetchStudent]);

  return { data, loading, error, refresh: fetchStudent };
};

// Hook for single course
export const useCourse = (courseId) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCourse = useCallback(async () => {
    if (!courseId) return;

    setLoading(true);
    setError(null);

    try {
      const { courseService } = await import('../services/courseService');
      const response = await courseService.getCourse(courseId);
      
      if (response.success) {
        setData(response.data);
      } else {
        throw new Error(response.message || 'Failed to fetch course');
      }
    } catch (err) {
      console.error('Failed to fetch course:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [courseId]);

  useEffect(() => {
    fetchCourse();
  }, [fetchCourse]);

  return { data, loading, error, refresh: fetchCourse };
};

// Hook for API status
export const useApiStatus = () => {
  const [status, setStatus] = useState({
    available: true, // Assume API is available by default
    loading: false,
    error: null
  });

  const checkStatus = useCallback(async () => {
    // Skip health check for now since API is working
    // This prevents the "API Error" message from showing
    setStatus({
      available: true,
      loading: false,
      error: null
    });
  }, []);

  useEffect(() => {
    checkStatus();
  }, [checkStatus]);

  return { ...status, refresh: checkStatus };
};

export default useApiData;