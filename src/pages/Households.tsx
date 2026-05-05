import React, { useState } from 'react';
import {
  Search,
  Filter,
  MoreVertical,
  CheckCircle2,
  AlertCircle,
  XCircle } from
'lucide-react';
import { households } from '../data/mockData';
export function Households() {
  const [searchTerm, setSearchTerm] = useState('');
  const [zoneFilter, setZoneFilter] = useState('All');
  const filteredHouseholds = households.filter((hh) => {
    const matchesSearch =
    hh.head.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hh.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesZone = zoneFilter === 'All' || hh.zone === zoneFilter;
    return matchesSearch && matchesZone;
  });
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Compliant':
        return (
          <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 mr-1.5" />);

      case 'Warning':
        return (
          <AlertCircle className="w-4 h-4 text-amber-500 dark:text-amber-400 mr-1.5" />);

      case 'Violator':
        return (
          <XCircle className="w-4 h-4 text-red-500 dark:text-red-400 mr-1.5" />);

      default:
        return null;
    }
  };
  const getStatusClass = (status: string) => {
    switch (status) {
      case 'Compliant':
        return 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
      case 'Warning':
        return 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800';
      case 'Violator':
        return 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800';
      default:
        return 'bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700';
    }
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Household Registry
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Manage barangay residents and track segregation compliance.
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden transition-colors duration-300">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/50 dark:bg-gray-800/50">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
            <input
              type="text"
              placeholder="Search ID or Head Name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46] outline-none transition-all" />
            
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Filter className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            <select
              value={zoneFilter}
              onChange={(e) => setZoneFilter(e.target.value)}
              className="border border-gray-300 dark:border-gray-600 rounded-lg text-sm py-2 pl-3 pr-8 focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46] outline-none appearance-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
              
              <option value="All">All Zones</option>
              <option value="Zone 1">Zone 1</option>
              <option value="Zone 2">Zone 2</option>
              <option value="Zone 3">Zone 3</option>
              <option value="Zone 4">Zone 4</option>
              <option value="Zone 5">Zone 5</option>
              <option value="Zone 6">Zone 6</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-gray-50 dark:bg-gray-700/50 text-gray-600 dark:text-gray-300 font-medium border-b border-gray-200 dark:border-gray-700">
              <tr>
                <th className="px-6 py-3">Household ID</th>
                <th className="px-6 py-3">Head of Family</th>
                <th className="px-6 py-3">Address & Zone</th>
                <th className="px-6 py-3">Members</th>
                <th className="px-6 py-3">Contact</th>
                <th className="px-6 py-3">Compliance Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredHouseholds.length > 0 ?
              filteredHouseholds.map((hh) =>
              <tr
                key={hh.id}
                className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                      {hh.id}
                    </td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                      {hh.head}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-gray-900 dark:text-white">
                        {hh.address}
                      </div>
                      <div className="text-gray-500 dark:text-gray-400 text-xs mt-0.5">
                        {hh.zone}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                      {hh.members}
                    </td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                      {hh.contact}
                    </td>
                    <td className="px-6 py-4">
                      <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusClass(hh.status)}`}>
                    
                        {getStatusIcon(hh.status)}
                        {hh.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
              ) :

              <tr>
                  <td
                  colSpan={7}
                  className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                  
                    <div className="flex flex-col items-center justify-center">
                      <Search className="w-8 h-8 text-gray-300 dark:text-gray-600 mb-3" />
                      <p className="text-base font-medium text-gray-900 dark:text-white">
                        No households found
                      </p>
                      <p className="text-sm mt-1">
                        Try adjusting your search or filter criteria.
                      </p>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        {/* Pagination (Mock) */}
        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between bg-gray-50/50 dark:bg-gray-800/50">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Showing{' '}
            <span className="font-medium text-gray-900 dark:text-white">1</span>{' '}
            to{' '}
            <span className="font-medium text-gray-900 dark:text-white">
              {filteredHouseholds.length}
            </span>{' '}
            of{' '}
            <span className="font-medium text-gray-900 dark:text-white">
              {households.length}
            </span>{' '}
            results
          </span>
          <div className="flex gap-1">
            <button
              className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md text-sm font-medium text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 disabled:opacity-50"
              disabled>
              
              Previous
            </button>
            <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>);

}