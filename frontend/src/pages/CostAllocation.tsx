import React from 'react';
import { useQuery } from 'react-query';
import { useTranslation } from 'react-i18next';
import { costAPI } from '../services/api';

const CostAllocation: React.FC = () => {
  const { t } = useTranslation();
  const sites = ['CWT', 'BBT', 'SNT', 'RAMA3'];

  const summaries = sites.map(site =>
    useQuery(['cost-summary', site], () => costAPI.getSummary(site).then((res) => res.data))
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-gray-900">{t('cost')}</h1>
        <p className="mt-2 text-gray-600">Service cost allocation by site (must sum to 100%)</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sites.map((site, index) => {
          const { data } = summaries[index];

          return (
            <div key={site} className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-heading font-semibold text-gray-900">{site}</h2>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-gray-900">{data?.total || 0}%</p>
                    {data?.gap !== undefined && data.gap !== 0 && (
                      <p className={`text-sm ${data.gap > 0 ? 'text-yellow-600' : 'text-red-600'}`}>
                        Gap: {data.gap}%
                      </p>
                    )}
                    {data?.isValid && (
                      <p className="text-sm text-green-600">✓ Valid</p>
                    )}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-sm text-gray-600 border-b">
                      <th className="pb-2">Service</th>
                      <th className="pb-2 text-right">Allocation %</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {data?.allocations?.map((alloc: any) => (
                      <tr key={alloc.id} className="text-sm">
                        <td className="py-2">{alloc.service}</td>
                        <td className="py-2 text-right font-medium">{alloc.percentInt}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CostAllocation;
