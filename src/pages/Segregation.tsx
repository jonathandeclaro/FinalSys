import React from 'react';
import { Recycle, TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { complianceByZone } from '../data/mockData';
export function Segregation() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Segregation Monitoring
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Track compliance with the "No Segregation, No Collection" policy.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Overall Compliance */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-6 text-center transition-colors duration-300">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">
              Overall Barangay Compliance
            </h3>
            <div className="relative inline-flex items-center justify-center">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="transparent"
                  className="text-gray-100 dark:text-gray-700" />
                
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="transparent"
                  strokeDasharray="351.86"
                  strokeDashoffset={351.86 - 351.86 * 87.5 / 100}
                  className="text-[#065F46] dark:text-emerald-500" />
                
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-gray-900 dark:text-white">
                  87.5%
                </span>
              </div>
            </div>
            <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium mt-4 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 mr-1" /> +4.5% from last month
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-5 transition-colors duration-300">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
              Recent Inspections
            </h3>
            <div className="space-y-4">
              {[1, 2, 3].map((i) =>
              <div key={i} className="flex items-start gap-3">
                  <div className="mt-0.5">
                    {i === 2 ?
                  <AlertTriangle className="w-4 h-4 text-amber-500 dark:text-amber-400" /> :

                  <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
                  }
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      Purok {i}, Zone {i}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Inspected by Tanod Cruz • Today
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Zone Breakdown */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden h-full transition-colors duration-300">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <h2 className="font-semibold text-gray-900 dark:text-white">
                Compliance by Zone
              </h2>
            </div>
            <div className="p-6 space-y-6">
              {complianceByZone.map((zone) =>
              <div key={zone.name}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {zone.name}
                    </span>
                    <span
                    className={`text-sm font-bold ${zone.rate < 80 ? 'text-red-600 dark:text-red-400' : zone.rate < 90 ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                    
                      {zone.rate}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2.5">
                    <div
                    className={`h-2.5 rounded-full ${zone.rate < 80 ? 'bg-red-500' : zone.rate < 90 ? 'bg-amber-500' : 'bg-[#065F46] dark:bg-emerald-500'}`}
                    style={{
                      width: `${zone.rate}%`
                    }}>
                  </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>);

}