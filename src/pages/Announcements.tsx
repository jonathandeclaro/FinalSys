import React from 'react';
import { Bell, Plus, Megaphone, Info, AlertTriangle } from 'lucide-react';
import { announcements } from '../data/mockData';
export function Announcements() {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Urgent':
        return (
          <AlertTriangle className="w-5 h-5 text-red-500 dark:text-red-400" />);

      case 'Normal':
        return (
          <Megaphone className="w-5 h-5 text-blue-500 dark:text-blue-400" />);

      case 'Info':
        return (
          <Info className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />);

      default:
        return <Bell className="w-5 h-5 text-gray-500 dark:text-gray-400" />;
    }
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Announcements
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Broadcast messages and updates to barangay residents.
          </p>
        </div>
        <button className="inline-flex items-center justify-center px-4 py-2 bg-[#065F46] text-white text-sm font-medium rounded-lg hover:bg-emerald-800 transition-colors shadow-sm">
          <Plus className="w-4 h-4 mr-2" />
          New Announcement
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {announcements.map((a) =>
        <div
          key={a.id}
          className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-6 hover:border-gray-300 dark:hover:border-gray-600 transition-colors duration-300">
          
            <div className="flex items-start gap-4">
              <div
              className={`p-3 rounded-lg ${a.type === 'Urgent' ? 'bg-red-50 dark:bg-red-900/20' : a.type === 'Normal' ? 'bg-blue-50 dark:bg-blue-900/20' : 'bg-emerald-50 dark:bg-emerald-900/20'}`}>
              
                {getTypeIcon(a.type)}
              </div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {a.title}
                  </h3>
                  <span className="text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    {a.date}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {a.content}
                </p>
                <div className="mt-4 flex gap-3">
                  <button className="text-sm font-medium text-[#065F46] dark:text-emerald-400 hover:underline">
                    Edit
                  </button>
                  <button className="text-sm font-medium text-red-600 dark:text-red-400 hover:underline">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>);

}