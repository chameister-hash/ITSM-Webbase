import React from 'react';
import { useQuery } from 'react-query';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { changesAPI, kpisAPI } from '../services/api';

const Dashboard: React.FC = () => {
  const { t } = useTranslation();

  const { data: kpis, isLoading: kpisLoading } = useQuery('current-kpis', () =>
    kpisAPI.getCurrent().then((res) => res.data)
  );

  const { data: changeOfDay, isLoading: changeLoading } = useQuery('change-of-day', () =>
    changesAPI.getChangeOfTheDay().then((res) => res.data)
  );

  const { data: recentChanges, isLoading: changesLoading } = useQuery('recent-changes', () =>
    changesAPI.getAll({ limit: 5 }).then((res) => res.data)
  );

  const kpiCards = [
    { label: t('successRate'), value: `${kpis?.successRate || 0}%`, color: 'bg-green-500' },
    { label: t('failedPercent'), value: `${kpis?.failedPct || 0}%`, color: 'bg-red-500' },
    { label: t('backoutPercent'), value: `${kpis?.backoutPct || 0}%`, color: 'bg-yellow-500' },
    { label: t('emergencyPercent'), value: `${kpis?.emergencyPct || 0}%`, color: 'bg-orange-500' },
    { label: t('changesCausingIncidents'), value: kpis?.changesCausingIncidents || 0, color: 'bg-purple-500' },
    { label: t('unplannedDowntime'), value: `${kpis?.unplannedDowntime || 0} min`, color: 'bg-blue-500' },
    { label: t('cabPending'), value: kpis?.cabPending || 0, color: 'bg-indigo-500' },
    { label: t('freezeCompliance'), value: kpis?.freezeCompliance || 0, color: 'bg-pink-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-heading font-bold text-gray-900">{t('dashboard')}</h1>
        <p className="mt-2 text-gray-600">Overview of change management metrics and activities</p>
      </div>

      {/* Change of the Day */}
      {!changeLoading && changeOfDay && (
        <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-heading font-semibold mb-2">{t('changeOfTheDay')}</h2>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-lg font-medium">{changeOfDay.crqId}</p>
              <p className="mt-1 opacity-90">{changeOfDay.titleEn}</p>
              <div className="mt-3 flex items-center space-x-4 text-sm">
                <span className="bg-white/20 px-2 py-1 rounded">{changeOfDay.service}</span>
                <span className="bg-white/20 px-2 py-1 rounded">{changeOfDay.riskLevel} Risk</span>
                <span>{changeOfDay.owner}</span>
              </div>
            </div>
            <Link
              to={`/changes/${changeOfDay.id}`}
              className="bg-white text-primary-600 px-4 py-2 rounded-lg hover:bg-primary-50 transition-colors"
            >
              View Details
            </Link>
          </div>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((kpi, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow card-hover">
            <div className={`inline-block p-3 rounded-lg ${kpi.color} bg-opacity-10 mb-3`}>
              <div className={`w-2 h-2 rounded-full ${kpi.color}`}></div>
            </div>
            <h3 className="text-sm text-gray-600 mb-1">{kpi.label}</h3>
            <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Changes */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-heading font-semibold text-gray-900">Recent Changes</h2>
            <Link to="/changes" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View All →
            </Link>
          </div>
        </div>
        <div className="divide-y divide-gray-200">
          {!changesLoading && recentChanges?.data?.map((change: any) => (
            <Link
              key={change.id}
              to={`/changes/${change.id}`}
              className="p-6 block hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="font-mono text-sm font-medium text-gray-900">{change.crqId}</span>
                    <span className={`px-2 py-1 text-xs font-medium rounded border risk-${change.riskLevel.toLowerCase().replace(' ', '-')}`}>
                      {change.riskLevel}
                    </span>
                    <span className="text-xs text-gray-500">{change.status}</span>
                  </div>
                  <p className="text-gray-900 mb-1">{change.titleEn}</p>
                  <p className="text-sm text-gray-600">{change.service} • {change.owner}</p>
                </div>
                <div className="text-right text-sm text-gray-600">
                  <p>{new Date(change.planStart).toLocaleDateString()}</p>
                  <p>{new Date(change.planStart).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
