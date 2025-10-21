import React from 'react';
import { useQuery } from 'react-query';
import { useTranslation } from 'react-i18next';
import { changesAPI } from '../services/api';

const ChangeCalendar: React.FC = () => {
  const { t } = useTranslation();

  const { data: changes } = useQuery('all-changes', () =>
    changesAPI.getAll({ limit: 100 }).then((res) => res.data)
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-gray-900">{t('calendar')}</h1>
        <p className="mt-2 text-gray-600">Change schedule and freeze windows</p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <div className="text-center py-12">
          <p className="text-gray-600">Calendar view (Week/Month grid with change markers)</p>
          <p className="text-sm text-gray-500 mt-2">
            Shows changes color-coded by risk level, freeze periods highlighted
          </p>
        </div>

        {/* Simplified upcoming changes list */}
        <div className="mt-8">
          <h3 className="text-lg font-heading font-semibold mb-4">Upcoming Changes</h3>
          <div className="space-y-2">
            {changes?.data?.slice(0, 10).map((change: any) => (
              <div key={change.id} className="flex items-center justify-between p-3 border border-gray-200 rounded hover:bg-gray-50">
                <div className="flex-1">
                  <span className="font-mono text-sm">{change.crqId}</span>
                  <span className="ml-3">{change.titleEn}</span>
                </div>
                <div className="text-sm text-gray-600">
                  {new Date(change.planStart).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChangeCalendar;
