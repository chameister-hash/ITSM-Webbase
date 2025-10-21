import React, { useState } from 'react';
import { useQuery } from 'react-query';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { changesAPI, exportAPI } from '../services/api';

const ChangeList: React.FC = () => {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<any>({});
  const [searchQuery, setSearchQuery] = useState('');

  const { data, isLoading } = useQuery(
    ['changes', page, filters],
    () => changesAPI.getAll({ page, limit: 20, ...filters }).then((res) => res.data),
    { keepPreviousData: true }
  );

  const handleExport = async () => {
    try {
      const response = await exportAPI.exportChanges(filters);
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'changes-export.xlsx');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Export failed:', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-gray-900">{t('changes')}</h1>
          <p className="mt-2 text-gray-600">Manage and track all change requests</p>
        </div>
        <button
          onClick={handleExport}
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
        >
          {t('export')} Excel
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="flex items-center space-x-4">
          <input
            type="text"
            placeholder={t('search')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          <button className="btn-secondary">{t('filters')}</button>
        </div>
      </div>

      {/* Changes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {!isLoading && data?.data?.map((change: any) => (
          <Link
            key={change.id}
            to={`/changes/${change.id}`}
            className="bg-white p-6 rounded-lg shadow card-hover"
          >
            <div className="flex items-start justify-between mb-3">
              <span className="font-mono text-sm font-medium text-primary-600">{change.crqId}</span>
              <span className={`px-2 py-1 text-xs font-medium rounded border risk-${change.riskLevel.toLowerCase().replace(' ', '-')}`}>
                {change.riskLevel}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
              {change.titleEn}
            </h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p><span className="font-medium">{t('service')}:</span> {change.service}</p>
              <p><span className="font-medium">{t('status')}:</span> {change.status}</p>
              <p><span className="font-medium">{t('owner')}:</span> {change.owner}</p>
              <p className="text-xs">
                {new Date(change.planStart).toLocaleString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Pagination */}
      {data && (
        <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="btn-secondary disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-sm text-gray-700">
            Page {page} of {Math.ceil(data.total / 20)}
          </span>
          <button
            onClick={() => setPage(p => p + 1)}
            disabled={page * 20 >= data.total}
            className="btn-secondary disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default ChangeList;
