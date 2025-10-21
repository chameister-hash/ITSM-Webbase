import React from 'react';
import { useQuery } from 'react-query';
import { useTranslation } from 'react-i18next';
import { kpisAPI, exportAPI } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const KpisAnalytics: React.FC = () => {
  const { t } = useTranslation();

  const { data: kpis } = useQuery('current-kpis', () =>
    kpisAPI.getCurrent().then((res) => res.data)
  );

  const { data: breakdown } = useQuery('kpi-breakdown-service', () =>
    kpisAPI.getBreakdown('service').then((res) => res.data)
  );

  const handleExportKpis = async () => {
    try {
      const response = await exportAPI.exportKpis();
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'kpis-export.xlsx');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Export failed:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-gray-900">{t('kpis')}</h1>
          <p className="mt-2 text-gray-600">Analytics and performance metrics</p>
        </div>
        <button
          onClick={handleExportKpis}
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
        >
          Export KPIs
        </button>
      </div>

      {/* Current KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600 mb-1">Total Changes (MTD)</h3>
          <p className="text-3xl font-bold text-gray-900">{kpis?.totalChanges || 0}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600 mb-1">Success Rate</h3>
          <p className="text-3xl font-bold text-green-600">{kpis?.successRate || 0}%</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600 mb-1">Failed %</h3>
          <p className="text-3xl font-bold text-red-600">{kpis?.failedPct || 0}%</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600 mb-1">Backout %</h3>
          <p className="text-3xl font-bold text-yellow-600">{kpis?.backoutPct || 0}%</p>
        </div>
      </div>

      {/* Success Rate by Service */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-heading font-semibold text-gray-900 mb-6">
          Success Rate by Service
        </h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={breakdown || []}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="successRate" fill="#10b981" name="Success Rate %" />
            <Bar dataKey="total" fill="#3b82f6" name="Total Changes" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default KpisAnalytics;
