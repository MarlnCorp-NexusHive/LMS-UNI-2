import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTenant } from '../context/TenantContext';
import { useTranslation } from 'react-i18next';

const LoginDemo = () => {
  const { t } = useTranslation();
  const { user, role } = useAuth();
  const { currentTenant } = useTenant();
  const [showDemo, setShowDemo] = useState(false);

  const staticUsers = [
    { email: 'admin@uni.com', password: 'admin123', role: 'admin' },
    { email: 'instructor@uni.com', password: 'instructor123', role: 'instructor' },
    { email: 'student@uni.com', password: 'student123', role: 'student' }
  ];

  if (!showDemo) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={() => setShowDemo(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-lg text-sm font-medium"
        >
          🔐 Login Demo
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {t('auth.demo.title', 'Login Demo')}
          </h3>
          <button
            onClick={() => setShowDemo(false)}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4">
          {/* Current Status */}
          <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">
              {t('auth.demo.currentStatus', 'Current Status')}
            </h4>
            <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
              <p><strong>{t('auth.demo.role', 'Role')}:</strong> {role || t('auth.demo.notLoggedIn', 'Not logged in')}</p>
              <p><strong>{t('auth.demo.tenant', 'Tenant')}:</strong> {currentTenant?.name || t('auth.demo.noTenant', 'No tenant')}</p>
              <p><strong>{t('auth.demo.user', 'User')}:</strong> {user?.name || user?.email || t('auth.demo.noUser', 'No user data')}</p>
            </div>
          </div>

          {/* Static Users */}
          <div>
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">
              {t('auth.demo.staticUsers', 'Static Users (for testing)')}
            </h4>
            <div className="space-y-2">
              {staticUsers.map((user, index) => (
                <div key={index} className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded text-sm">
                  <p><strong>{t('auth.demo.email', 'Email')}:</strong> {user.email}</p>
                  <p><strong>{t('auth.demo.password', 'Password')}:</strong> {user.password}</p>
                  <p><strong>{t('auth.demo.role', 'Role')}:</strong> {user.role}</p>
                </div>
              ))}
            </div>
          </div>

          {/* API Mode Info */}
          <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <h4 className="font-medium text-green-900 dark:text-green-300 mb-2">
              {t('auth.demo.apiMode', 'API Mode')}
            </h4>
            <p className="text-sm text-green-700 dark:text-green-400">
              {t('auth.demo.apiModeDesc', 'When API mode is enabled, the system will attempt to authenticate against your backend API. If the API is unavailable, it will fall back to static authentication.')}
            </p>
          </div>

          {/* Instructions */}
          <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
            <h4 className="font-medium text-yellow-900 dark:text-yellow-300 mb-2">
              {t('auth.demo.instructions', 'How to Test')}
            </h4>
            <ol className="text-sm text-yellow-700 dark:text-yellow-400 space-y-1 list-decimal list-inside">
              <li>{t('auth.demo.step1', 'Go to the login page')}</li>
              <li>{t('auth.demo.step2', 'Use any of the static user credentials above')}</li>
              <li>{t('auth.demo.step3', 'Toggle "Use API Authentication" to test API mode')}</li>
              <li>{t('auth.demo.step4', 'Check the tenant selector in the sidebar')}</li>
            </ol>
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <button
            onClick={() => setShowDemo(false)}
            className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded text-sm"
          >
            {t('common.close', 'Close')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginDemo;
