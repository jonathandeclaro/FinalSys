import React from 'react';
import {
  Scale,
  Search,
  Filter,
  Plus,
  AlertOctagon,
  CheckCircle2 } from
'lucide-react';
import { violations } from '../data/mockData';
export function Violations() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Violations & Penalties
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Manage citations, fines, and track repeat offenders.
          </p>
        </div>
        <button className="inline-flex items-center justify-center px-4 py-2 bg-[#065F46] text-white text-sm font-medium rounded-lg hover:bg-emerald-800 transition-colors shadow-sm">
          <Plus className="w-4 h-4 mr-2" />
          Issue Citation
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden transition-colors duration-300">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/50 dark:bg-gray-800/50">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
            <input
              type="text"
              placeholder="Search violator name..."
              className="w-full pl-9 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46] outline-none transition-all" />
            
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Filter className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            <select className="border border-gray-300 dark:border-gray-600 rounded-lg text-sm py-2 pl-3 pr-8 focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46] outline-none appearance-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
              <option>All Statuses</option>
              <option>Unpaid</option>
              <option>Paid</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-gray-50 dark:bg-gray-700/50 text-gray-600 dark:text-gray-300 font-medium border-b border-gray-200 dark:border-gray-700">
              <tr>
                <th className="px-6 py-3">Citation ID</th>
                <th className="px-6 py-3">Violator Name</th>
                <th className="px-6 py-3">Violation Type</th>
                <th className="px-6 py-3">Date Issued</th>
                <th className="px-6 py-3">Fine Amount</th>
                <th className="px-6 py-3">Payment Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {violations.map((v) =>
              <tr
                key={v.id}
                className={`hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${v.repeat ? 'bg-red-50/30 dark:bg-red-900/10' : ''}`}>
                
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                    {v.id}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900 dark:text-white">
                        {v.violator}
                      </span>
                      {v.repeat &&
                    <span
                      title="Repeat Offender"
                      className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400">
                      
                          <AlertOctagon className="w-3 h-3" />
                        </span>
                    }
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                    {v.type}
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                    {v.date}
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                    ₱{v.fine.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    {v.status === 'Paid' ?
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50">
                        <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Paid
                      </span> :

                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400 border border-red-200 dark:border-red-800/50">
                        <AlertOctagon className="w-3.5 h-3.5 mr-1" /> Unpaid
                      </span>
                  }
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-[#065F46] dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 font-medium text-sm hover:underline">
                      View
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>);

}