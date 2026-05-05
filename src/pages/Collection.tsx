import React from 'react';
import {
  Calendar as CalendarIcon,
  MapPin,
  Truck,
  CheckCircle2,
  Clock,
  AlertCircle } from
'lucide-react';
import { schedules } from '../data/mockData';
export function Collection() {
  const today = 'Wednesday'; // Mock current day
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Collection Schedule
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Manage routes, assign collectors, and track daily waste collection.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Schedule Panel */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden transition-colors duration-300">
            <div className="bg-[#065F46] p-4 text-white">
              <h2 className="font-semibold flex items-center gap-2">
                <CalendarIcon className="w-5 h-5" />
                Today's Routes ({today})
              </h2>
            </div>
            <div className="p-4 space-y-4">
              <div className="p-4 rounded-lg border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20">
                <div className="flex justify-between items-start mb-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300">
                    Non-Biodegradable
                  </span>
                  <span className="text-xs font-medium text-blue-600 dark:text-blue-400 flex items-center">
                    <Clock className="w-3 h-3 mr-1" /> 06:00 AM - 11:00 AM
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  Zone 1 & 2
                </h3>
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-3">
                  <Truck className="w-4 h-4 mr-1.5 text-gray-400 dark:text-gray-500" />
                  Truck 1 (Driver: C. Dalisay)
                </div>
                <div className="flex gap-2 mt-3 pt-3 border-t border-blue-200/50 dark:border-blue-800/50">
                  <button className="flex-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-xs font-medium py-1.5 rounded hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    Report Issue
                  </button>
                  <button className="flex-1 bg-[#065F46] text-white text-xs font-medium py-1.5 rounded hover:bg-emerald-800 transition-colors flex items-center justify-center">
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Complete
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 opacity-75">
                <div className="flex justify-between items-start mb-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300">
                    Special Collection
                  </span>
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400 flex items-center">
                    <CheckCircle2 className="w-3 h-3 mr-1" /> Completed
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  Purok 4 MRF Transfer
                </h3>
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <Truck className="w-4 h-4 mr-1.5 text-gray-400 dark:text-gray-500" />
                  Tricycle 2 (Driver: R. Gomez)
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-5 transition-colors duration-300">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-500" />
              Missed Collections
            </h3>
            <div className="text-sm text-gray-600 dark:text-gray-400 text-center py-4">
              No missed collections reported for this week. Great job!
            </div>
          </div>
        </div>

        {/* Weekly Calendar View */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden h-full transition-colors duration-300">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
              <h2 className="font-semibold text-gray-900 dark:text-white">
                Weekly Master Schedule
              </h2>
              <button className="text-sm text-[#065F46] dark:text-emerald-400 font-medium hover:underline">
                Edit Schedule
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
              {schedules.map((schedule, idx) => {
                // Map the light mode colors to dark mode equivalents
                let darkColor = '';
                if (schedule.color.includes('green'))
                darkColor =
                'dark:bg-green-900/20 dark:text-green-400 dark:border-green-800/50';else
                if (schedule.color.includes('blue'))
                darkColor =
                'dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800/50';else
                if (schedule.color.includes('purple'))
                darkColor =
                'dark:bg-purple-900/20 dark:text-purple-400 dark:border-purple-800/50';else
                if (schedule.color.includes('orange'))
                darkColor =
                'dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800/50';else

                darkColor =
                'dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700';
                return (
                  <div
                    key={idx}
                    className={`p-4 rounded-lg border ${schedule.day === today ? 'ring-2 ring-[#065F46] dark:ring-emerald-500 shadow-md border-transparent' : 'border-gray-200 dark:border-gray-700'} relative overflow-hidden`}>
                    
                    {schedule.day === today &&
                    <div className="absolute top-0 right-0 bg-[#065F46] text-white text-[10px] font-bold px-2 py-0.5 rounded-bl-lg">
                        TODAY
                      </div>
                    }
                    <h3
                      className={`font-bold mb-2 ${schedule.day === today ? 'text-[#065F46] dark:text-emerald-400' : 'text-gray-900 dark:text-white'}`}>
                      
                      {schedule.day}
                    </h3>
                    <div className="space-y-2">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-gray-400 dark:text-gray-500 mt-0.5" />
                        <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                          {schedule.zone}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${schedule.color} ${darkColor}`}>
                          
                          {schedule.type}
                        </span>
                      </div>
                    </div>
                  </div>);

              })}
            </div>
          </div>
        </div>
      </div>
    </div>);

}