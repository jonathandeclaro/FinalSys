import React, { useState } from 'react';
import { Search, Eye, X, Edit } from 'lucide-react';
import { personnel, personnelStatuses, PersonnelStatus } from '../data/mockData';
import { useAuth } from '../contexts/AuthContext';
import { auditLogger } from '../services/AuditLogger';

interface PersonnelData {
  id: string;
  name: string;
  role: string;
  zone: string;
  status: PersonnelStatus;
  tasks: number;
  phone: string;
  email: string;
}

export function Personnel() {
  const { user } = useAuth();
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedPersonnel, setSelectedPersonnel] = useState<PersonnelData | null>(null);
  const [isEditingStatus, setIsEditingStatus] = useState(false);
  const [editingStatus, setEditingStatus] = useState<PersonnelStatus>('Active');

  const handleViewPersonnel = (personnelData: PersonnelData) => {
    setSelectedPersonnel(personnelData);
    setShowViewModal(true);
  };

  const handleEditStatus = (personnelData: PersonnelData) => {
    setSelectedPersonnel(personnelData);
    setEditingStatus(personnelData.status);
    setIsEditingStatus(true);
  };

  const handleSaveStatus = () => {
    if (selectedPersonnel && user) {
      const oldStatus = selectedPersonnel.status;
      const newStatus = editingStatus;

      // Audit log the status change
      auditLogger.log({
        actorId: user.email,
        actorEmail: user.email,
        actorRole: user.role,
        actionType: 'USER_STATUS_CHANGED',
        resourceType: 'PERSONNEL',
        resourceId: selectedPersonnel.id,
        resourceName: selectedPersonnel.name,
        ipAddress: '192.168.1.100', // Would be actual IP in production
        userAgent: navigator.userAgent,
        details: {
          description: `Personnel status changed from ${oldStatus} to ${newStatus} for ${selectedPersonnel.name}`,
          beforeState: { status: oldStatus },
          afterState: { status: newStatus },
          metadata: { personnelId: selectedPersonnel.id, personnelRole: selectedPersonnel.role }
        },
        severity: 'MEDIUM'
      });

      // In a real app, this would make an API call to update the status
      console.log('Updating status for', selectedPersonnel.id, 'to', editingStatus);
      // For now, we'll just log it. In production, update the state and persist to backend
    }
    setIsEditingStatus(false);
    setSelectedPersonnel(null);
  };

  const canEditPersonnel = user?.role === 'Super Admin' || user?.role === 'Admin';
  const canViewPersonnel = user?.role === 'Super Admin' || user?.role === 'Admin';
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Personnel Management
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Manage collectors, drivers, and barangay tanod assignments.
          </p>
        </div>

      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden transition-colors duration-300">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
            <input
              type="text"
              placeholder="Search personnel..."
              className="w-full pl-9 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46] outline-none transition-all" />
            
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-gray-50 dark:bg-gray-700/50 text-gray-600 dark:text-gray-300 font-medium border-b border-gray-200 dark:border-gray-700">
              <tr>
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Role</th>
                <th className="px-6 py-3">Assigned Zone</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Tasks Completed</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {personnel.map((p) =>
              <tr
                key={p.id}
                className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                    {p.id}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-300 font-medium">
                        {p.name.charAt(0)}
                      </div>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {p.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                    {p.role}
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                    {p.zone}
                  </td>
                   <td className="px-6 py-4">
                     <span
                     className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${
                       p.status === 'Active' ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/50' :
                       p.status === 'Inactive' ? 'bg-gray-50 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400 border-gray-200 dark:border-gray-800/50' :
                       p.status === 'On Leave' ? 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/50' :
                       p.status === 'Terminated' ? 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800/50' :
                       'bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-800/50'
                     }`}>
                       {p.status}
                     </span>
                   </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                    {p.tasks} this month
                  </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {canViewPersonnel && (
                          <button
                            onClick={() => handleViewPersonnel(p)}
                            className="inline-flex items-center px-2 py-1 text-xs font-medium text-white bg-[#065F46] hover:bg-emerald-800 rounded-md transition-colors"
                            title="View Personnel Details"
                          >
                            <Eye className="w-3 h-3 mr-1" />
                            View
                          </button>
                        )}
                        {canEditPersonnel && (
                          <button
                            onClick={() => handleEditStatus(p)}
                            className="inline-flex items-center px-2 py-1 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors"
                            title="Edit Status"
                          >
                            <Edit className="w-3 h-3 mr-1" />
                            Edit Status
                          </button>
                        )}
                      </div>
                    </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Personnel Details Modal */}
      {showViewModal && selectedPersonnel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md mx-4 border border-gray-200 dark:border-gray-700 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Personnel Details - {selectedPersonnel.id}
              </h3>
              <button
                onClick={() => setShowViewModal(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Header with Avatar and Basic Info */}
              <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <div className="w-16 h-16 rounded-full bg-[#065F46] flex items-center justify-center text-white text-xl font-bold">
                  {selectedPersonnel.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {selectedPersonnel.name}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {selectedPersonnel.role}
                  </p>
                </div>
              </div>

              {/* Detailed Information */}
              <div className="grid grid-cols-1 gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="block text-sm font-medium text-gray-500 dark:text-gray-400">Personnel ID</span>
                    <p className="text-sm text-gray-900 dark:text-white font-medium">{selectedPersonnel.id}</p>
                  </div>
                  <div>
                    <span className="block text-sm font-medium text-gray-500 dark:text-gray-400">Role</span>
                    <p className="text-sm text-gray-900 dark:text-white">{selectedPersonnel.role}</p>
                  </div>
                  <div>
                    <span className="block text-sm font-medium text-gray-500 dark:text-gray-400">Assigned Zone</span>
                    <p className="text-sm text-gray-900 dark:text-white">{selectedPersonnel.zone}</p>
                  </div>
                   <div>
                     <span className="block text-sm font-medium text-gray-500 dark:text-gray-400">Status</span>
                     <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                       selectedPersonnel.status === 'Active'
                         ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-400'
                         : selectedPersonnel.status === 'Inactive'
                         ? 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-400'
                         : selectedPersonnel.status === 'On Leave'
                         ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-400'
                         : selectedPersonnel.status === 'Terminated'
                         ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
                         : 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-400'
                     }`}>
                       {selectedPersonnel.status}
                     </span>
                   </div>
                  <div>
                    <span className="block text-sm font-medium text-gray-500 dark:text-gray-400">Phone Number</span>
                    <p className="text-sm text-gray-900 dark:text-white">{selectedPersonnel.phone}</p>
                  </div>
                  <div>
                    <span className="block text-sm font-medium text-gray-500 dark:text-gray-400">Email Address</span>
                    <p className="text-sm text-gray-900 dark:text-white">{selectedPersonnel.email}</p>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <h5 className="text-md font-semibold text-gray-900 dark:text-white mb-3">
                    Performance Metrics
                  </h5>
                  <div className="grid grid-cols-1 gap-3">
                    <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Tasks Completed (This Month)</span>
                      <span className="text-lg font-bold text-[#065F46]">{selectedPersonnel.tasks}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Efficiency Rating</span>
                      <span className="text-lg font-bold text-[#065F46]">
                        {selectedPersonnel.tasks > 40 ? 'Excellent' :
                         selectedPersonnel.tasks > 25 ? 'Good' :
                         selectedPersonnel.tasks > 15 ? 'Average' : 'Needs Improvement'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Zone Coverage</span>
                      <span className="text-lg font-bold text-[#065F46]">
                        {selectedPersonnel.zone.includes('&') || selectedPersonnel.zone === 'All Barangays' ? 'Multiple Barangays' : 'Single Barangay'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* System Integration Info */}
                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <h5 className="text-md font-semibold text-gray-900 dark:text-white mb-3">
                    System Integration
                  </h5>
                  <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <p>• Access to waste collection scheduling system</p>
                    <p>• Real-time GPS tracking for route optimization</p>
                    <p>• Digital reporting for collection activities</p>
                    <p>• Integration with violation reporting system</p>
                    <p>• Performance analytics and task management</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Status Modal */}
      {isEditingStatus && selectedPersonnel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md mx-4 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Edit Status - {selectedPersonnel.name}
              </h3>
              <button
                onClick={() => setIsEditingStatus(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-sm font-medium text-gray-500 dark:text-gray-400">Current Status</span>
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium mt-1 ${
                    selectedPersonnel.status === 'Active'
                      ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-400'
                      : selectedPersonnel.status === 'Inactive'
                      ? 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-400'
                      : selectedPersonnel.status === 'On Leave'
                      ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-400'
                      : selectedPersonnel.status === 'Terminated'
                      ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
                      : 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-400'
                  }`}>
                    {selectedPersonnel.status}
                  </span>
                </div>
                <div>
                  <span className="block text-sm font-medium text-gray-500 dark:text-gray-400">Personnel ID</span>
                  <p className="text-sm text-gray-900 dark:text-white font-medium">{selectedPersonnel.id}</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  New Status
                </label>
                <select
                  value={editingStatus}
                  onChange={(e) => setEditingStatus(e.target.value as PersonnelStatus)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46] outline-none transition-all"
                >
                  {personnelStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <button
                  onClick={() => setIsEditingStatus(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveStatus}
                  className="px-4 py-2 text-sm font-medium text-white bg-[#065F46] hover:bg-emerald-700 rounded-lg transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}