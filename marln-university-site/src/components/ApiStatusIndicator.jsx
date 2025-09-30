import React, { useState, useEffect } from 'react';
import { useApiStatus } from '../hooks/useApiData';
import { useTranslation } from 'react-i18next';

const ApiStatusIndicator = ({ className = '' }) => {
  const { t } = useTranslation();
  const { available, loading, error, refresh } = useApiStatus();
  const [showDetails, setShowDetails] = useState(false);

  const getStatusColor = () => {
    if (loading) return 'text-yellow-500';
    if (error) return 'text-red-500';
    if (available) return 'text-green-500';
    return 'text-gray-500';
  };

  const getStatusIcon = () => {
    if (loading) {
      return (
        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      );
    }
    
    if (error) {
      return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
      );
    }
    
    if (available) {
      return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
      );
    }
    
    return (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
      </svg>
    );
  };

  const getStatusText = () => {
    if (loading) return t('api.status.checking', 'Checking...');
    if (error) return t('api.status.error', 'API Error');
    if (available) return t('api.status.connected', 'API Connected');
    return t('api.status.offline', 'Offline Mode');
  };

  const getStatusDescription = () => {
    if (loading) return t('api.status.checkingDesc', 'Checking API connection...');
    if (error) return t('api.status.errorDesc', 'Unable to connect to API. Using offline mode.');
    if (available) return t('api.status.connectedDesc', 'Connected to API. Data is synced.');
    return t('api.status.offlineDesc', 'Working in offline mode with cached data.');
  };

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setShowDetails(!showDetails)}
        className={`flex items-center space-x-2 px-2 py-1 rounded-md hover:bg-gray-100 transition-colors ${getStatusColor()}`}
        title={getStatusDescription()}
      >
        {getStatusIcon()}
        <span className="text-xs font-medium hidden sm:inline">
          {getStatusText()}
        </span>
      </button>

      {showDetails && (
        <div className="absolute top-full right-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-gray-900">
                {t('api.status.title', 'API Status')}
              </h3>
              <button
                onClick={refresh}
                className="text-xs text-blue-600 hover:text-blue-800"
                disabled={loading}
              >
                {loading ? t('api.status.refreshing', 'Refreshing...') : t('api.status.refresh', 'Refresh')}
              </button>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                {getStatusIcon()}
                <span className="text-sm font-medium">{getStatusText()}</span>
              </div>
              
              <p className="text-xs text-gray-600">
                {getStatusDescription()}
              </p>
              
              {error && (
                <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-xs text-red-700">
                  {error}
                </div>
              )}
              
              <div className="mt-3 pt-2 border-t border-gray-200">
                <div className="flex justify-between text-xs text-gray-500">
                  <span>{t('api.status.lastCheck', 'Last check:')}</span>
                  <span>{new Date().toLocaleTimeString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Backdrop */}
      {showDetails && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowDetails(false)}
        />
      )}
    </div>
  );
};

export default ApiStatusIndicator;
