import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { Building2, User, Phone, Mail, CheckCircle, AlertCircle, ArrowLeft, Sparkles, Shield, Globe, Users } from 'lucide-react';

const TenantCreation = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const { theme } = useTheme();

  const [formData, setFormData] = useState({
    companyName: '',
    tenantId: '',
    companySpoc: '',
    spocNumber: '',
    spocEmail: '',
    createdBy: ''
  });

  const [isCheckingAvailability, setIsCheckingAvailability] = useState(false);
  const [availabilityResult, setAvailabilityResult] = useState(null);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear previous availability result when form changes
    if (availabilityResult) {
      setAvailabilityResult(null);
    }
  };

  const handleCheckAvailability = async () => {
    // Validate required fields
    if (!formData.tenantId.trim()) {
      setError('Tenant ID is required');
      return;
    }

    if (!formData.companyName.trim()) {
      setError('Company name is required');
      return;
    }

    setError('');
    setIsCheckingAvailability(true);

    try {
      // Simulate API call - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock availability check - randomly return available/unavailable
      const isAvailable = Math.random() > 0.3; // 70% chance of being available
      
      setAvailabilityResult({
        available: isAvailable,
        message: isAvailable 
          ? 'Tenant ID is available!' 
          : 'Tenant ID is already taken. Please choose a different one.'
      });
      
      console.log('🔍 Availability check for tenant ID:', formData.tenantId);
      console.log('✅ Result:', isAvailable ? 'Available' : 'Not Available');
      
    } catch (error) {
      console.error('❌ Availability check failed:', error);
      setAvailabilityResult({
        available: false,
        message: 'Failed to check availability. Please try again.'
      });
    } finally {
      setIsCheckingAvailability(false);
    }
  };

  const handleBackToLogin = () => {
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
                <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg">
                  <Building2 className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {t('tenant.creation.title', 'Tenant Creation')}
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {t('tenant.creation.subtitle', 'Create your organization workspace')}
                  </p>
                </div>
              </div>
            </div>
            <button
              onClick={handleBackToLogin}
              className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white/50 dark:bg-gray-700/50 rounded-lg hover:bg-white dark:hover:bg-gray-600 transition-all duration-200 shadow-sm hover:shadow-md border border-gray-200 dark:border-gray-600"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{t('common.backToLogin', 'Back to Login')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Side - MarLn Cube Image & Features */}
          <div className="lg:col-span-1 space-y-6">
            {/* Large MarLn Cube Image */}
            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20 dark:border-gray-700/20 text-center">
              <div className="mb-6">
                <img 
                  src="https://lms-frontend-resources.s3.ap-south-1.amazonaws.com/marln_cube.png" 
                  alt="MarLn Cube - Advanced Learning Platform" 
                  className="w-full max-w-xs mx-auto rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {t('tenant.creation.welcome', 'Welcome to MarLn')}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                {t('tenant.creation.description', 'Your advanced learning management system with AI-powered insights')}
              </p>
            </div>

            {/* Key Features */}
            <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 dark:from-blue-500/20 dark:to-purple-500/20 rounded-2xl p-6 border border-blue-200/50 dark:border-blue-700/50">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {t('tenant.creation.features', 'Key Features')}
                </h4>
              </div>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Shield className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Secure Multi-tenant Architecture</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Globe className="h-4 w-4 text-blue-500" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Global Accessibility</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="h-4 w-4 text-purple-500" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Role-based Access Control</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Building2 className="h-4 w-4 text-indigo-500" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Customizable Workspace</span>
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="bg-gradient-to-br from-green-500/10 to-blue-500/10 dark:from-green-500/20 dark:to-blue-500/20 rounded-2xl p-6 border border-green-200/50 dark:border-green-700/50">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                {t('tenant.creation.benefits', 'Why Choose MarLn?')}
              </h4>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Advanced AI-powered learning analytics</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Multi-language support with RTL</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Scalable cloud infrastructure</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>24/7 technical support</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="lg:col-span-2">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20 dark:border-gray-700/20 overflow-hidden">
              {/* Form Header */}
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-white/20 rounded-lg">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold">
                      {t('tenant.creation.formTitle', 'Create New Tenant')}
                    </h2>
                    <p className="text-blue-100 text-sm">
                      {t('tenant.creation.formSubtitle', 'Fill in the details to create your organization workspace')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Form */}
              <form className="p-6 space-y-6">
                {/* Company Name */}
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <Building2 className="h-4 w-4 text-blue-500" />
                    <span>{t('tenant.creation.companyName', 'Company Name')} *</span>
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200"
                    placeholder={t('tenant.creation.companyNamePlaceholder', 'Enter company name')}
                    required
                  />
                </div>

                {/* Tenant ID */}
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <Shield className="h-4 w-4 text-purple-500" />
                    <span>{t('tenant.creation.tenantId', 'Tenant ID')} *</span>
                  </label>
                  <input
                    type="text"
                    name="tenantId"
                    value={formData.tenantId}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:outline-none bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200"
                    placeholder={t('tenant.creation.tenantIdPlaceholder', 'Enter unique tenant ID')}
                    required
                  />
                </div>

                {/* Company SPOC */}
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <User className="h-4 w-4 text-green-500" />
                    <span>{t('tenant.creation.companySpoc', 'Company SPOC')} *</span>
                  </label>
                  <input
                    type="text"
                    name="companySpoc"
                    value={formData.companySpoc}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 focus:outline-none bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200"
                    placeholder={t('tenant.creation.companySpocPlaceholder', 'Enter SPOC name')}
                    required
                  />
                </div>

                {/* SPOC Number */}
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <Phone className="h-4 w-4 text-indigo-500" />
                    <span>{t('tenant.creation.spocNumber', 'SPOC Number')} *</span>
                  </label>
                  <input
                    type="tel"
                    name="spocNumber"
                    value={formData.spocNumber}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200"
                    placeholder={t('tenant.creation.spocNumberPlaceholder', 'Enter SPOC phone number')}
                    required
                  />
                </div>

                {/* SPOC Email */}
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <Mail className="h-4 w-4 text-red-500" />
                    <span>{t('tenant.creation.spocEmail', 'SPOC Email')} *</span>
                  </label>
                  <input
                    type="email"
                    name="spocEmail"
                    value={formData.spocEmail}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 focus:outline-none bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200"
                    placeholder={t('tenant.creation.spocEmailPlaceholder', 'Enter SPOC email')}
                    required
                  />
                </div>

                {/* Created By */}
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <Users className="h-4 w-4 text-orange-500" />
                    <span>{t('tenant.creation.createdBy', 'Created By')} *</span>
                  </label>
                  <input
                    type="email"
                    name="createdBy"
                    value={formData.createdBy}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200"
                    placeholder={t('tenant.creation.createdByPlaceholder', 'Enter creator email')}
                    required
                  />
                </div>

                {/* Error Message */}
                {error && (
                  <div className="flex items-center space-x-3 p-4 bg-red-50/80 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl backdrop-blur-sm">
                    <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
                    <span className="text-red-700 dark:text-red-300 text-sm">{error}</span>
                  </div>
                )}

                {/* Availability Result */}
                {availabilityResult && (
                  <div className={`flex items-center space-x-3 p-4 border rounded-xl backdrop-blur-sm ${
                    availabilityResult.available
                      ? 'bg-green-50/80 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                      : 'bg-red-50/80 dark:bg-red-900/20 border-red-200 dark:border-red-800'
                  }`}>
                    {availabilityResult.available ? (
                      <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
                    )}
                    <span className={`text-sm ${
                      availabilityResult.available
                        ? 'text-green-700 dark:text-green-300'
                        : 'text-red-700 dark:text-red-300'
                    }`}>
                      {availabilityResult.message}
                    </span>
                  </div>
                )}

                {/* Check Availability Button */}
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={handleCheckAvailability}
                    disabled={isCheckingAvailability || !formData.tenantId.trim() || !formData.companyName.trim()}
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-400 text-white py-4 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl disabled:shadow-none transform hover:scale-[1.02] disabled:scale-100"
                  >
                    {isCheckingAvailability ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>{t('tenant.creation.checking', 'Checking Availability...')}</span>
                      </>
                    ) : (
                      <>
                        <Shield className="h-5 w-5" />
                        <span>{t('tenant.creation.checkAvailability', 'Check Availability')}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TenantCreation;
