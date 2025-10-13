# 🚀 **Multi-Tenant API Integration Guide**

## 📋 **Overview**

This guide explains how to integrate backend APIs with the MarLn University LMS, which now supports multi-tenancy and seamless API integration with fallback to static data.

---

## 🏗️ **Architecture Overview**

### **Multi-Tenant Structure**
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Tenant A      │    │   Tenant B      │    │   Tenant C      │
│   (KSU)         │    │   (KAU)         │    │   (KFU)         │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
                    ┌─────────────────┐
                    │  API Gateway    │
                    │  (Multi-Tenant) │
                    └─────────────────┘
                                 │
                    ┌─────────────────┐
                    │  Backend APIs   │
                    │  (Tenant-aware) │
                    └─────────────────┘
```

### **Frontend API Layer**
```
┌─────────────────────────────────────────────────────────────┐
│                    React Components                         │
├─────────────────────────────────────────────────────────────┤
│                    Custom Hooks                            │
│  (useStudents, useCourses, useInstructors)                 │
├─────────────────────────────────────────────────────────────┤
│                Data Migration Service                       │
│  (API ↔ Static Data Fallback)                              │
├─────────────────────────────────────────────────────────────┤
│                Entity Services                             │
│  (studentService, courseService, instructorService)        │
├─────────────────────────────────────────────────────────────┤
│                Central API Service                         │
│  (Multi-tenant, Caching, Retry Logic)                      │
├─────────────────────────────────────────────────────────────┤
│                Tenant Context                              │
│  (Tenant-aware Headers, URL Building)                      │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔧 **Setup Instructions**

### **1. Environment Configuration**

Create a `.env` file based on `env.example`:

```bash
# API Configuration
VITE_API_BASE_URL=https://api.marln.com
VITE_API_VERSION=v1
VITE_API_TIMEOUT=30000

# Multi-Tenant Configuration
VITE_DEFAULT_TENANT_ID=default
VITE_TENANT_SELECTION_ENABLED=true

# Feature Flags
VITE_ENABLE_API_MODE=true
VITE_ENABLE_OFFLINE_MODE=true
VITE_ENABLE_CACHING=true
```

### **2. Backend API Requirements**

Your backend APIs should support:

#### **Multi-Tenant Headers**
```http
X-Tenant-ID: university-1
X-API-Version: v1
Authorization: Bearer <token>
X-Client-Version: 1.0.0
X-Platform: web
```

#### **Standard Response Format**
```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 100,
      "pages": 5
    }
  },
  "status": 200
}
```

#### **Error Response Format**
```json
{
  "success": false,
  "message": "Error description",
  "code": "ERROR_CODE",
  "status": 400
}
```

---

## 📚 **API Endpoints Reference**

### **Authentication Endpoints**
```http
POST /auth/login
POST /auth/logout
POST /auth/refresh
POST /auth/register
POST /auth/change-password
POST /auth/reset-password
POST /auth/verify-email
GET  /auth/status
GET  /auth/tenants
POST /auth/switch-tenant
```

### **Students Endpoints**
```http
GET    /students                    # List students
GET    /students/{id}               # Get student
POST   /students                    # Create student
PUT    /students/{id}               # Update student
PATCH  /students/{id}               # Partial update
DELETE /students/{id}               # Delete student
POST   /students/bulk               # Bulk operations
GET    /students/{id}/enrollments   # Student enrollments
GET    /students/{id}/progress      # Student progress
GET    /students/{id}/grades        # Student grades
GET    /students/{id}/analytics     # Student analytics
```

### **Courses Endpoints**
```http
GET    /courses                     # List courses
GET    /courses/{id}                # Get course
POST   /courses                     # Create course
PUT    /courses/{id}                # Update course
DELETE /courses/{id}                # Delete course
GET    /courses/{id}/content        # Course content
GET    /courses/{id}/enrollments    # Course enrollments
GET    /courses/{id}/instructors    # Course instructors
GET    /courses/{id}/assignments    # Course assignments
GET    /courses/{id}/analytics      # Course analytics
```

### **Instructors Endpoints**
```http
GET    /instructors                 # List instructors
GET    /instructors/{id}            # Get instructor
POST   /instructors                 # Create instructor
PUT    /instructors/{id}            # Update instructor
DELETE /instructors/{id}            # Delete instructor
GET    /instructors/{id}/courses    # Instructor courses
GET    /instructors/{id}/students   # Instructor students
GET    /instructors/{id}/schedule   # Instructor schedule
GET    /instructors/{id}/analytics  # Instructor analytics
```

---

## 🎯 **Usage Examples**

### **1. Using Custom Hooks**

```jsx
import { useStudents, useCourses, useApiStatus } from '../hooks/useApiData';

function StudentsPage() {
  const { data: students, loading, error, refresh, isUsingApi } = useStudents({
    page: 1,
    limit: 20,
    search: 'john'
  });

  const { available: apiAvailable } = useApiStatus();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <div className="mb-4">
        <span className="text-sm text-gray-500">
          Data source: {isUsingApi ? 'API' : 'Static'} | 
          API Status: {apiAvailable ? 'Connected' : 'Offline'}
        </span>
        <button onClick={refresh} className="ml-2 px-3 py-1 bg-blue-500 text-white rounded">
          Refresh
        </button>
      </div>
      
      {students.map(student => (
        <div key={student.id}>{student.name}</div>
      ))}
    </div>
  );
}
```

### **2. Direct API Service Usage**

```jsx
import studentService from '../services/studentService';
import { useState, useEffect } from 'react';

function StudentDetails({ studentId }) {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchStudent = async () => {
      setLoading(true);
      try {
        const response = await studentService.getStudent(studentId);
        if (response.success) {
          setStudent(response.data);
        }
      } catch (error) {
        console.error('Failed to fetch student:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();
  }, [studentId]);

  if (loading) return <div>Loading...</div>;
  if (!student) return <div>Student not found</div>;

  return <div>{student.name}</div>;
}
```

### **3. Tenant Management**

```jsx
import { useTenant } from '../context/TenantContext';

function TenantInfo() {
  const { currentTenant, switchTenant, getTenantConfig } = useTenant();

  const handleSwitchTenant = async (tenantId) => {
    try {
      await switchTenant(tenantId);
      console.log('Switched to tenant:', tenantId);
    } catch (error) {
      console.error('Failed to switch tenant:', error);
    }
  };

  return (
    <div>
      <h2>Current Tenant: {currentTenant?.name}</h2>
      <button onClick={() => handleSwitchTenant('university-2')}>
        Switch to KAU
      </button>
    </div>
  );
}
```

---

## 🔄 **Data Migration Strategy**

### **Phase 1: Parallel Running**
- API and static data run in parallel
- Automatic fallback to static data if API fails
- Gradual migration of components to use API

### **Phase 2: API-First**
- All new features use API only
- Existing features gradually migrated
- Static data kept as backup

### **Phase 3: API-Only**
- Remove static data dependencies
- Full API integration
- Enhanced caching and offline support

---

## 🛠️ **Development Workflow**

### **1. Adding New API Endpoints**

1. **Add to Entity Service** (e.g., `studentService.js`):
```javascript
async getStudentReports(studentId, reportType) {
  return apiService.get(`${this.endpoint}/${studentId}/reports/${reportType}`);
}
```

2. **Add to Custom Hook** (e.g., `useApiData.js`):
```javascript
export const useStudentReports = (studentId, reportType) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  // ... implementation
};
```

3. **Use in Component**:
```jsx
const { data: reports, loading } = useStudentReports(studentId, 'performance');
```

### **2. Testing API Integration**

```javascript
// Test API availability
import apiService from '../services/apiService';

const testApi = async () => {
  try {
    const isHealthy = await apiService.healthCheck();
    console.log('API Status:', isHealthy ? 'Connected' : 'Offline');
  } catch (error) {
    console.error('API Test Failed:', error);
  }
};
```

---

## 🚨 **Error Handling**

### **Automatic Retry Logic**
- Failed requests are automatically retried up to 3 times
- Exponential backoff delay between retries
- Network errors trigger immediate retry

### **Fallback Strategy**
- API failures automatically fall back to static data
- User sees seamless experience regardless of API status
- Error notifications inform users of data source

### **Error Types**
```javascript
// Network errors
if (error.message.includes('Failed to fetch')) {
  // Show offline mode message
}

// Authentication errors
if (error.status === 401) {
  // Redirect to login
}

// Permission errors
if (error.status === 403) {
  // Show unauthorized message
}
```

---

## 📊 **Monitoring and Analytics**

### **API Performance Monitoring**
- Request/response times tracked
- Success/failure rates monitored
- Cache hit rates measured

### **Tenant Usage Analytics**
- Per-tenant API usage statistics
- Feature adoption rates
- User engagement metrics

---

## 🔒 **Security Considerations**

### **Multi-Tenant Security**
- Tenant isolation enforced at API level
- Cross-tenant data access prevented
- Tenant-specific authentication tokens

### **API Security**
- JWT tokens for authentication
- Rate limiting per tenant
- CORS configuration for web clients

---

## 🚀 **Deployment Checklist**

- [ ] Environment variables configured
- [ ] API endpoints tested
- [ ] Tenant configuration verified
- [ ] Fallback data available
- [ ] Error handling tested
- [ ] Performance monitoring enabled
- [ ] Security measures implemented

---

## 📞 **Support and Troubleshooting**

### **Common Issues**

1. **API Not Available**
   - Check `VITE_API_BASE_URL` configuration
   - Verify network connectivity
   - Check API server status

2. **Tenant Switching Issues**
   - Verify tenant ID exists
   - Check tenant permissions
   - Clear browser cache

3. **Data Not Loading**
   - Check API response format
   - Verify authentication tokens
   - Check console for errors

### **Debug Mode**
Enable debug mode in `.env`:
```bash
VITE_DEBUG_MODE=true
VITE_LOG_LEVEL=debug
```

This will show detailed API request/response logs in the browser console.

---

## 📈 **Future Enhancements**

- [ ] Real-time data synchronization
- [ ] Advanced caching strategies
- [ ] Offline-first architecture
- [ ] GraphQL API support
- [ ] WebSocket integration
- [ ] Advanced analytics dashboard

---

*This guide will be updated as new features are added and the API integration evolves.*
