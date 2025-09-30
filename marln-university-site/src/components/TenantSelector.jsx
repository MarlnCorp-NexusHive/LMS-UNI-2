import React, { useState, useEffect } from 'react';
import { useTenant } from '../context/TenantContext';
import { useTranslation } from 'react-i18next';

const TenantSelector = ({ onTenantSelect, className = '' }) => {
  const { t } = useTranslation();
  const { currentTenant, switchTenant, isLoading, error } = useTenant();
  const [isOpen, setIsOpen] = useState(false);
  const [availableTenants, setAvailableTenants] = useState([]);

  // Mock available tenants - replace with actual API call
  useEffect(() => {
    const mockTenants = [
      {
        id: 'university-1',
        name: 'King Saud University',
        domain: 'ksu.marln.com',
        logo: '/logos/ksu-logo.png',
        description: 'Leading research university in Saudi Arabia'
      },
      {
        id: 'university-2',
        name: 'King Abdulaziz University',
        domain: 'kau.marln.com',
        logo: '/logos/kau-logo.png',
        description: 'Premier educational institution in Jeddah'
      },
      {
        id: 'university-3',
        name: 'King Fahd University',
        domain: 'kfu.marln.com',
        logo: '/logos/kfu-logo.png',
        description: 'Petroleum and minerals university'
      },
      {
        id: 'default',
        name: 'MarLn University',
        domain: 'marln.com',
        logo: '/logos/marln-logo.png',
        description: 'Default university instance'
      }
    ];
    setAvailableTenants(mockTenants);
  }, []);

  const handleTenantSelect = async (tenantId) => {
    try {
      await switchTenant(tenantId);
      setIsOpen(false);
      if (onTenantSelect) {
        onTenantSelect(tenantId);
      }
    } catch (error) {
      console.error('Failed to switch tenant:', error);
    }
  };

  if (isLoading) {
    return (
      <div className={`flex items-center space-x-2 ${className}`}>
        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
        <span className="text-sm text-gray-600">{t('tenant.loading', 'Loading...')}</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`text-red-600 text-sm ${className}`}>
        {t('tenant.error', 'Error loading tenants')}
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      >
        {currentTenant && (
          <>
            <img
              src={currentTenant.logo || '/logos/default-logo.png'}
              alt={currentTenant.name}
              className="w-6 h-6 rounded-full object-cover"
              onError={(e) => {
                e.target.src = '/logos/default-logo.png';
              }}
            />
            <span className="text-sm font-medium text-gray-700">
              {currentTenant.name}
            </span>
          </>
        )}
        <svg
          className={`w-4 h-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
          <div className="p-3 border-b border-gray-200">
            <h3 className="text-sm font-medium text-gray-900">
              {t('tenant.selectTenant', 'Select University')}
            </h3>
          </div>
          <div className="max-h-64 overflow-y-auto">
            {availableTenants.map((tenant) => (
              <button
                key={tenant.id}
                onClick={() => handleTenantSelect(tenant.id)}
                className={`w-full text-left px-3 py-3 hover:bg-gray-50 transition-colors ${
                  currentTenant?.id === tenant.id ? 'bg-blue-50 border-r-2 border-blue-500' : ''
                }`}
              >
                <div className="flex items-center space-x-3">
                  <img
                    src={tenant.logo || '/logos/default-logo.png'}
                    alt={tenant.name}
                    className="w-8 h-8 rounded-full object-cover"
                    onError={(e) => {
                      e.target.src = '/logos/default-logo.png';
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {tenant.name}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {tenant.description}
                    </p>
                    <p className="text-xs text-gray-400 truncate">
                      {tenant.domain}
                    </p>
                  </div>
                  {currentTenant?.id === tenant.id && (
                    <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
              </button>
            ))}
          </div>
          <div className="p-3 border-t border-gray-200 bg-gray-50">
            <p className="text-xs text-gray-500">
              {t('tenant.switchNote', 'Switching will reload the application with the selected university\'s data.')}
            </p>
          </div>
        </div>
      )}

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default TenantSelector;
