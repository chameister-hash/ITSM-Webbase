import React from 'react';
import { useTranslation } from 'react-i18next';

const AdminConsole: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-gray-900">{t('admin')}</h1>
        <p className="mt-2 text-gray-600">System configuration and management</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-heading font-semibold text-gray-900 mb-2">Users</h3>
          <p className="text-sm text-gray-600 mb-4">Manage user accounts and roles</p>
          <button className="btn-primary">Manage Users</button>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-heading font-semibold text-gray-900 mb-2">Services</h3>
          <p className="text-sm text-gray-600 mb-4">Configure service catalog</p>
          <button className="btn-primary">Manage Services</button>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-heading font-semibold text-gray-900 mb-2">Freeze Windows</h3>
          <p className="text-sm text-gray-600 mb-4">Define change freeze periods</p>
          <button className="btn-primary">Manage Freezes</button>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-heading font-semibold text-gray-900 mb-2">Data Sources</h3>
          <p className="text-sm text-gray-600 mb-4">Configure API connectors</p>
          <button className="btn-primary">Configure Sources</button>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-heading font-semibold text-gray-900 mb-2">Audit Logs</h3>
          <p className="text-sm text-gray-600 mb-4">View system audit trail</p>
          <button className="btn-primary">View Logs</button>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-heading font-semibold text-gray-900 mb-2">System Stats</h3>
          <p className="text-sm text-gray-600 mb-4">Monitor system health</p>
          <button className="btn-primary">View Stats</button>
        </div>
      </div>
    </div>
  );
};

export default AdminConsole;
