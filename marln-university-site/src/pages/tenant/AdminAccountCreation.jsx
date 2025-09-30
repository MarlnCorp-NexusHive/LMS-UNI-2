import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { User, Mail, Key, Building2, GraduationCap, ArrowLeft, CheckCircle, AlertCircle, UserPlus, Shield, BookOpen, Hash } from 'lucide-react';

const AdminAccountCreation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const { theme } = useTheme();

  // Get tenant data from navigation state
  const tenantData = location.state?.tenantData || null;

  const [formData, setFormData] = useState({
    registeredTenantId: '',
    userRollNo: '',
    email: '',
    userFirstName: '',
    userMiddleName: '',
    userLastName: '',
    userType: 'ADMIN',
    passwordHash: '',
    departmentId: '',
    courseId: ''
  });

  // Hard-coded values as requested
  const createdBy = 'system_admin';
  const updatedBy = 'system_admin';

  const [roles, setRoles] = useState([]);
  const [selectedRole, setSelectedRole] = useState('');
  const [isLoadingRoles, setIsLoadingRoles] = useState(false);

  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (error) setError('');
    if (success) setSuccess(false);
  };

  const handleRoleChange = (e) => {
    setSelectedRole(e.target.value);
  };

  // Fetch roles and permissions
  const fetchRoles = async () => {
    if (!formData.registeredTenantId.trim()) {
      setError('Please enter Registered Tenant ID first');
      return;
    }

    setIsLoadingRoles(true);
    setError('');

    try {
      console.log('🔍 Fetching roles for tenant:', formData.registeredTenantId);
      
      const response = await fetch('/rbac/roles', {
        method: 'GET',
        headers: {
          'tenantId': formData.registeredTenantId,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const rolesData = await response.json();
      console.log('✅ Roles fetched:', rolesData);
      
      setRoles(rolesData);
      
      // Auto-select Admin role if available
      const adminRole = rolesData.find(role => role.roleName === 'Admin');
      if (adminRole) {
        setSelectedRole(adminRole.roleId);
        console.log('✅ Auto-selected Admin role:', adminRole.roleId);
      }

    } catch (error) {
      console.error('❌ Failed to fetch roles:', error);
      setError(`Failed to fetch roles: ${error.message}`);
    } finally {
      setIsLoadingRoles(false);
    }
  };

  const handleCreateAccount = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.registeredTenantId.trim()) {
      setError('Registered Tenant ID is required');
      return;
    }
    if (!formData.userRollNo.trim()) {
      setError('User Roll No/Employee ID is required');
      return;
    }
    if (!formData.email.trim()) {
      setError('Email is required');
      return;
    }
    if (!formData.userFirstName.trim()) {
      setError('First Name is required');
      return;
    }
    if (!formData.userLastName.trim()) {
      setError('Last Name is required');
      return;
    }
    if (!formData.passwordHash.trim()) {
      setError('Password is required');
      return;
    }
    if (!formData.departmentId.trim()) {
      setError('Department ID is required');
      return;
    }
    if (!selectedRole.trim()) {
      setError('Please select a role');
      return;
    }

    setError('');
    setIsCreating(true);

    try {
      console.log('🚀 Creating admin account with data:', formData);
      console.log('🔍 Selected role:', selectedRole);
      
      // Get selected role details
      const selectedRoleData = roles.find(role => role.roleId === selectedRole);
      if (!selectedRoleData) {
        throw new Error('Selected role not found');
      }

      // Prepare API payload
      const apiPayload = {
        userRollNo: formData.userRollNo,
        userRole: selectedRole,
        email: formData.email,
        userFirstName: formData.userFirstName,
        userMiddleName: formData.userMiddleName || null,
        userLastName: formData.userLastName,
        userType: formData.userType,
        createdBy: createdBy, // Hard-coded
        updatedBy: updatedBy, // Hard-coded
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true,
        isDeleted: false,
        lastActive: new Date().toISOString(),
        passwordHash: formData.passwordHash,
        departmentId: formData.departmentId,
        courseId: formData.courseId || null,
        userPermissions: selectedRoleData.permissions.map(p => p.permissionId)
      };

      console.log('📤 API Payload:', apiPayload);

      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'userId': 'Debasish', // Hard-coded as requested
          'tenantId': formData.registeredTenantId,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(apiPayload)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log('✅ Admin account creation response:', result);
      
      setSuccess(true);
      console.log('✅ Admin account created successfully');
      
    } catch (error) {
      console.error('❌ Admin account creation failed:', error);
      setError(`Failed to create admin account: ${error.message}`);
    } finally {
      setIsCreating(false);
    }
  };

  const handleBackToTenant = () => {
    navigate('/tenant');
  };

  const handleGoToLogin = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg border-b border-gray-200/50 dark:border-gray-700/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg">
                  <UserPlus className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                    {t('admin.account.title', 'Admin Account Creation')}
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {t('admin.account.subtitle', 'Create the first admin account for your tenant')}
                  </p>
                </div>
              </div>
            </div>
            <button
              onClick={handleBackToTenant}
              className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white/50 dark:bg-gray-700/50 rounded-lg hover:bg-white dark:hover:bg-gray-600 transition-all duration-200 shadow-sm hover:shadow-md border border-gray-200 dark:border-gray-600"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{t('common.backToTenant', 'Back to Tenant Creation')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Side - Info & Tenant Details */}
          <div className="lg:col-span-1 space-y-6">
            {/* Tenant Success */}
            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20 dark:border-gray-700/20">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {t('admin.account.tenantSuccess', 'Tenant Created Successfully!')}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {t('admin.account.tenantSuccessDesc', 'Your tenant space is ready. Now create the first admin account.')}
                </p>
              </div>
              
              {tenantData && (
                <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 dark:from-blue-500/20 dark:to-purple-500/20 rounded-xl p-4 border border-blue-200/50 dark:border-blue-700/50">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                    {t('admin.account.tenantInfo', 'Tenant Information')}
                  </h4>
                  <div className="space-y-2 text-xs text-gray-700 dark:text-gray-300">
                    <div className="flex justify-between">
                      <span>Company:</span>
                      <span className="font-medium">{tenantData.tenant?.companyName || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tenant ID:</span>
                      <span className="font-medium">{tenantData.tenant?.tenantId || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>SPOC:</span>
                      <span className="font-medium">{tenantData.tenant?.companySpoc || 'N/A'}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Key Features */}
            <div className="bg-gradient-to-br from-green-500/10 to-blue-500/10 dark:from-green-500/20 dark:to-blue-500/20 rounded-2xl p-6 border border-green-200/50 dark:border-green-700/50">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg">
                  <Shield className="h-5 w-5 text-white" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {t('admin.account.features', 'Admin Account Features')}
                </h4>
              </div>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <User className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Full System Access</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Building2 className="h-4 w-4 text-blue-500" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Tenant Management</span>
                </div>
                <div className="flex items-center space-x-3">
                  <GraduationCap className="h-4 w-4 text-purple-500" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">User & Course Management</span>
                </div>
                <div className="flex items-center space-x-3">
                  <BookOpen className="h-4 w-4 text-indigo-500" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">System Configuration</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="lg:col-span-2">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20 dark:border-gray-700/20 overflow-hidden">
              {/* Form Header */}
              <div className="bg-gradient-to-r from-green-600 to-blue-600 p-6 text-white">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-white/20 rounded-lg">
                    <UserPlus className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold">
                      {t('admin.account.formTitle', 'Create Admin Account')}
                    </h2>
                    <p className="text-green-100 text-sm">
                      {t('admin.account.formSubtitle', 'Set up the first administrator for your tenant')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleCreateAccount} className="p-6 space-y-6">
                {/* Registered Tenant ID */}
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <Building2 className="h-4 w-4 text-purple-500" />
                    <span>{t('admin.account.registeredTenantId', 'Registered Tenant ID')} *</span>
                  </label>
                  <input
                    type="text"
                    name="registeredTenantId"
                    value={formData.registeredTenantId}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:outline-none bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200"
                    placeholder={t('admin.account.registeredTenantIdPlaceholder', 'Enter registered tenant ID')}
                    required
                  />
                </div>

                {/* User Roll No/Employee ID */}
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <Hash className="h-4 w-4 text-blue-500" />
                    <span>{t('admin.account.userRollNo', 'User Roll No/Employee ID')} *</span>
                  </label>
                  <input
                    type="text"
                    name="userRollNo"
                    value={formData.userRollNo}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200"
                    placeholder={t('admin.account.userRollNoPlaceholder', 'Enter roll number or employee ID')}
                    required
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <Mail className="h-4 w-4 text-red-500" />
                    <span>{t('admin.account.email', 'Email')} *</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 focus:outline-none bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200"
                    placeholder={t('admin.account.emailPlaceholder', 'Enter email address')}
                    required
                  />
                </div>

                {/* First Name */}
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <User className="h-4 w-4 text-green-500" />
                    <span>{t('admin.account.userFirstName', 'First Name')} *</span>
                  </label>
                  <input
                    type="text"
                    name="userFirstName"
                    value={formData.userFirstName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 focus:outline-none bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200"
                    placeholder={t('admin.account.userFirstNamePlaceholder', 'Enter first name')}
                    required
                  />
                </div>

                {/* Middle Name */}
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <User className="h-4 w-4 text-indigo-500" />
                    <span>{t('admin.account.userMiddleName', 'Middle Name')}</span>
                  </label>
                  <input
                    type="text"
                    name="userMiddleName"
                    value={formData.userMiddleName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200"
                    placeholder={t('admin.account.userMiddleNamePlaceholder', 'Enter middle name (optional)')}
                  />
                </div>

                {/* Last Name */}
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <User className="h-4 w-4 text-purple-500" />
                    <span>{t('admin.account.userLastName', 'Last Name')} *</span>
                  </label>
                  <input
                    type="text"
                    name="userLastName"
                    value={formData.userLastName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:outline-none bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200"
                    placeholder={t('admin.account.userLastNamePlaceholder', 'Enter last name')}
                    required
                  />
                </div>

                {/* User Type */}
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <Shield className="h-4 w-4 text-orange-500" />
                    <span>{t('admin.account.userType', 'User Type')} *</span>
                  </label>
                  <select
                    name="userType"
                    value={formData.userType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white transition-all duration-200"
                    required
                  >
                    <option value="ADMIN">ADMIN</option>
                    <option value="INSTRUCTOR">INSTRUCTOR</option>
                    <option value="STUDENT">STUDENT</option>
                  </select>
                </div>

                {/* Load Roles Button */}
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={fetchRoles}
                    disabled={isLoadingRoles || !formData.registeredTenantId.trim()}
                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-400 text-white py-3 px-4 rounded-xl font-medium transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl disabled:shadow-none transform hover:scale-[1.02] disabled:scale-100"
                  >
                    {isLoadingRoles ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Loading Roles...</span>
                      </>
                    ) : (
                      <>
                        <Shield className="h-4 w-4" />
                        <span>Load Available Roles</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Role Selection */}
                {roles.length > 0 && (
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                      <Shield className="h-4 w-4 text-green-500" />
                      <span>{t('admin.account.role', 'Select Role')} *</span>
                    </label>
                    <select
                      value={selectedRole}
                      onChange={handleRoleChange}
                      className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 focus:outline-none bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white transition-all duration-200"
                      required
                    >
                      <option value="">Select a role</option>
                      {roles.map((role) => (
                        <option key={role.roleId} value={role.roleId}>
                          {role.roleName} ({role.permissions.length} permissions)
                        </option>
                      ))}
                    </select>
                    {selectedRole && (
                      <div className="text-xs text-gray-600 dark:text-gray-400">
                        Selected role permissions: {roles.find(r => r.roleId === selectedRole)?.permissions.map(p => p.permissionName).join(', ')}
                      </div>
                    )}
                  </div>
                )}

                {/* Password */}
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <Key className="h-4 w-4 text-yellow-500" />
                    <span>{t('admin.account.password', 'Password')} *</span>
                  </label>
                  <input
                    type="password"
                    name="passwordHash"
                    value={formData.passwordHash}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 focus:outline-none bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200"
                    placeholder={t('admin.account.passwordPlaceholder', 'Enter password')}
                    required
                  />
                </div>

                {/* Department ID */}
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <Building2 className="h-4 w-4 text-blue-500" />
                    <span>{t('admin.account.departmentId', 'Department ID')} *</span>
                  </label>
                  <input
                    type="text"
                    name="departmentId"
                    value={formData.departmentId}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200"
                    placeholder={t('admin.account.departmentIdPlaceholder', 'Enter department ID')}
                    required
                  />
                </div>

                {/* Course ID */}
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <BookOpen className="h-4 w-4 text-green-500" />
                    <span>{t('admin.account.courseId', 'Course ID/Other ID')}</span>
                  </label>
                  <input
                    type="text"
                    name="courseId"
                    value={formData.courseId}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 focus:outline-none bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200"
                    placeholder={t('admin.account.courseIdPlaceholder', 'Enter course ID or other ID')}
                  />
                </div>

                {/* Error Message */}
                {error && (
                  <div className="flex items-center space-x-3 p-4 bg-red-50/80 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl backdrop-blur-sm">
                    <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
                    <span className="text-red-700 dark:text-red-300 text-sm">{error}</span>
                  </div>
                )}

                {/* Success Message */}
                {success && (
                  <div className="flex items-center space-x-3 p-4 bg-green-50/80 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl backdrop-blur-sm">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="text-green-700 dark:text-green-300 text-sm font-medium">
                        Admin account created successfully!
                      </div>
                      <div className="text-green-600 dark:text-green-400 text-xs mt-1">
                        You can now log in with the created credentials.
                      </div>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    disabled={isCreating || !formData.registeredTenantId.trim() || !formData.userRollNo.trim() || !formData.email.trim() || !formData.userFirstName.trim() || !formData.userLastName.trim() || !formData.passwordHash.trim() || !formData.departmentId.trim() || !selectedRole.trim()}
                    className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-400 text-white py-4 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl disabled:shadow-none transform hover:scale-[1.02] disabled:scale-100"
                  >
                    {isCreating ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Creating Account...</span>
                      </>
                    ) : (
                      <>
                        <UserPlus className="h-5 w-5" />
                        <span>Create Admin Account</span>
                      </>
                    )}
                  </button>
                  
                  {success && (
                    <button
                      type="button"
                      onClick={handleGoToLogin}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-4 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                    >
                      <GraduationCap className="h-5 w-5" />
                      <span>Go to Login</span>
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAccountCreation;
