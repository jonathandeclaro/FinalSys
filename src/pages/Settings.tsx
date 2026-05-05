import React from 'react';
import { Settings as SettingsIcon, Save } from 'lucide-react';
export function Settings() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            System Settings
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Configure barangay profile and system parameters.
          </p>
        </div>
        <button className="inline-flex items-center justify-center px-4 py-2 bg-[#065F46] text-white text-sm font-medium rounded-lg hover:bg-emerald-800 transition-colors shadow-sm">
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden transition-colors duration-300">
        <div className="flex border-b border-gray-200 dark:border-gray-700 overflow-x-auto">
          <button className="px-6 py-3 text-sm font-medium text-[#065F46] dark:text-emerald-400 border-b-2 border-[#065F46] dark:border-emerald-400 bg-emerald-50/30 dark:bg-emerald-900/20 whitespace-nowrap">
            Barangay Profile
          </button>
          <button className="px-6 py-3 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50 whitespace-nowrap">
            Zones & Sitios
          </button>
          <button className="px-6 py-3 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50 whitespace-nowrap">
            Penalties
          </button>
        </div>

        <div className="p-6 space-y-6 max-w-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Barangay Name
              </label>
              <input
                type="text"
                defaultValue="San Jose"
                className="w-full border border-gray-300 dark:border-gray-600 rounded-lg text-sm py-2 px-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46] outline-none transition-colors" />
              
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Municipality/City
              </label>
              <input
                type="text"
                defaultValue="Antipolo City"
                className="w-full border border-gray-300 dark:border-gray-600 rounded-lg text-sm py-2 px-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46] outline-none transition-colors" />
              
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Province
              </label>
              <input
                type="text"
                defaultValue="Rizal"
                className="w-full border border-gray-300 dark:border-gray-600 rounded-lg text-sm py-2 px-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46] outline-none transition-colors" />
              
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Contact Number
              </label>
              <input
                type="text"
                defaultValue="0917-000-0000"
                className="w-full border border-gray-300 dark:border-gray-600 rounded-lg text-sm py-2 px-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46] outline-none transition-colors" />
              
            </div>
          </div>

          <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
            <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-4">
              System Preferences
            </h3>
            <div className="space-y-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 text-[#065F46] rounded border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-[#065F46]" />
                
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Enable SMS Notifications for Collection Schedules
                </span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 text-[#065F46] rounded border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-[#065F46]" />
                
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Allow Anonymous Illegal Dumping Reports
                </span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>);

}