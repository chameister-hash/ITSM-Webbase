import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from 'react-query';
import { useTranslation } from 'react-i18next';
import { changesAPI } from '../services/api';

const ChangeDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();

  const { data: change, isLoading } = useQuery(
    ['change', id],
    () => changesAPI.getOne(id!).then((res) => res.data)
  );

  const { data: incidents } = useQuery(
    ['incidents', id],
    () => changesAPI.getLinkedIncidents(id!).then((res) => res.data)
  );

  if (isLoading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  if (!change) {
    return <div className="text-center py-12">Change not found</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-2xl font-heading font-bold text-gray-900 mb-2">
              {change.crqId}
            </h1>
            <div className="flex items-center space-x-3">
              <span className={`px-3 py-1 text-sm font-medium rounded border risk-${change.riskLevel.toLowerCase().replace(' ', '-')}`}>
                {change.riskLevel} Risk
              </span>
              <span className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded">
                {change.status}
              </span>
              <span className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded">
                {change.changeType}
              </span>
            </div>
          </div>
        </div>
        <h2 className="text-xl text-gray-900 mb-2">{change.titleEn}</h2>
        {change.titleTh && (
          <p className="text-lg text-gray-600">{change.titleTh}</p>
        )}
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Overview */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-heading font-semibold text-gray-900 mb-4">Overview</h3>
          <dl className="space-y-3">
            <div>
              <dt className="text-sm font-medium text-gray-600">Service</dt>
              <dd className="text-gray-900">{change.service}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-600">Site(s)</dt>
              <dd className="text-gray-900">{change.sites?.join(', ') || 'N/A'}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-600">Owner</dt>
              <dd className="text-gray-900">{change.owner}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-600">Team</dt>
              <dd className="text-gray-900">{change.team}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-600">Impact Class</dt>
              <dd className="text-gray-900">{change.impactClass}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-600">CAB Status</dt>
              <dd className="text-gray-900">{change.cabStatus}</dd>
            </div>
          </dl>
        </div>

        {/* Schedule */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-heading font-semibold text-gray-900 mb-4">Schedule</h3>
          <dl className="space-y-3">
            <div>
              <dt className="text-sm font-medium text-gray-600">Plan Start</dt>
              <dd className="text-gray-900">
                {new Date(change.planStart).toLocaleString('en-US', {
                  dateStyle: 'full',
                  timeStyle: 'short',
                })}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-600">Plan End</dt>
              <dd className="text-gray-900">
                {new Date(change.planEnd).toLocaleString('en-US', {
                  dateStyle: 'full',
                  timeStyle: 'short',
                })}
              </dd>
            </div>
            {change.hasFreezeConflict && (
              <div className="bg-yellow-50 border border-yellow-200 rounded p-3">
                <p className="text-sm text-yellow-800 font-medium">
                  ⚠️ Freeze Conflict Detected
                </p>
                {change.freezeException && (
                  <p className="text-xs text-yellow-700 mt-1">Exception approved</p>
                )}
              </div>
            )}
            {change.isPeakHour && (
              <div className="bg-orange-50 border border-orange-200 rounded p-3">
                <p className="text-sm text-orange-800 font-medium">
                  🕐 Peak Hour Change
                </p>
              </div>
            )}
          </dl>
        </div>

        {/* Objective */}
        <div className="bg-white p-6 rounded-lg shadow md:col-span-2">
          <h3 className="text-lg font-heading font-semibold text-gray-900 mb-4">Objective</h3>
          <p className="text-gray-700 whitespace-pre-wrap">{change.objective}</p>
        </div>

        {/* Rollback Plan */}
        <div className="bg-white p-6 rounded-lg shadow md:col-span-2">
          <h3 className="text-lg font-heading font-semibold text-gray-900 mb-4">Rollback Plan</h3>
          <p className="text-gray-700 whitespace-pre-wrap">{change.rollbackPlan}</p>
        </div>

        {/* Linked Incidents */}
        {incidents && incidents.length > 0 && (
          <div className="bg-white p-6 rounded-lg shadow md:col-span-2">
            <h3 className="text-lg font-heading font-semibold text-gray-900 mb-4">
              Linked Incidents ({incidents.length})
            </h3>
            <div className="space-y-3">
              {incidents.map((incident: any) => (
                <div key={incident.id} className="border border-gray-200 rounded p-4">
                  <div className="flex items-start justify-between mb-2">
                    <span className="font-mono text-sm font-medium">{incident.incidentId}</span>
                    <span className="px-2 py-1 text-xs bg-red-100 text-red-700 rounded">
                      {incident.severity}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700">{incident.summary}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    Duration: {incident.durationMin} minutes
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChangeDetail;
