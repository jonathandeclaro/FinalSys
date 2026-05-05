import React, { useState } from 'react';
import {
  CheckCircle,
  XCircle,
  Clock,
  MapPin,
  Calendar,
  Package,
  User,
  Users,
  FileText,
  AlertTriangle
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useRequests, RequestStatus } from '../contexts/RequestContext';
import { useAuth } from '../contexts/AuthContext';
import { AssignPersonnelModal } from '../components/AssignPersonnelModal';
import { personnel } from '../data/mockData';
import { NotificationService } from '../services/NotificationService';

export function Requests() {
  const { requests, updateRequestStatus } = useRequests();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'completed' | 'all'>('pending');

  const handleTabChange = (tabId: 'pending' | 'approved' | 'completed' | 'all') => {
    setActiveTab(tabId);
  };
  const [declineReason, setDeclineReason] = useState('');
  const [selectedRequest, setSelectedRequest] = useState<string | null>(null);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [requestToAssign, setRequestToAssign] = useState<string | null>(null);

  const tabs = [
    { id: 'pending', label: 'Pending', count: requests.filter(req => req.status === 'pending').length, color: 'text-yellow-600' },
    { id: 'approved', label: 'Approved', count: requests.filter(req => req.status === 'approved').length, color: 'text-green-600' },
    { id: 'completed', label: 'Completed', count: requests.filter(req => req.status === 'completed').length, color: 'text-blue-600' },
    { id: 'all', label: 'All', count: requests.length, color: 'text-gray-600' }
  ];

  const getFilteredRequests = () => {
    switch (activeTab) {
      case 'pending':
        return requests.filter(req => req.status === 'pending');
      case 'approved':
        return requests.filter(req => req.status === 'approved');
      case 'completed':
        return requests.filter(req => req.status === 'completed');
      default:
        return requests;
    }
  };

  const handleApproveClick = (requestId: string) => {
    setRequestToAssign(requestId);
    setShowAssignModal(true);
  };

  const handlePersonnelAssignment = async (selectedPersonnel: string[]) => {
    if (requestToAssign && user) {
      // Find the request to get details for notifications
      const request = requests.find(r => r.id === requestToAssign);
      if (request) {
        // Update request status to approved with assigned personnel
        updateRequestStatus(requestToAssign, 'approved', user.name, undefined, selectedPersonnel);

        // Send notifications to selected personnel
        try {
          const notificationResults = await NotificationService.notifyPersonnelAssignment(selectedPersonnel, request);
          console.log('Personnel assignment notification results:', notificationResults);
        } catch (error) {
          console.error('Failed to send personnel notifications:', error);
        }
      }
    }
    setRequestToAssign(null);
    setShowAssignModal(false);
  };

  const handleStatusUpdate = async (requestId: string, status: RequestStatus, reason?: string) => {
    if (user) {
      updateRequestStatus(requestId, status, user.name, reason);

      // Send completion notification to resident
      if (status === 'completed') {
        const request = requests.find(r => r.id === requestId);
        if (request) {
          try {
            const notificationResults = await NotificationService.notifyResidentCompletion(request);
            console.log('Completion notification results:', notificationResults);
          } catch (error) {
            console.error('Failed to send completion notifications:', error);
          }
        }
      }
    }
    setSelectedRequest(null);
    setDeclineReason('');
  };





  const getStatusIcon = (status: RequestStatus) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'declined':
        return <XCircle className="w-4 h-4 text-red-600" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-blue-600" />;
      default:
        return <Clock className="w-4 h-4 text-yellow-600" />;
    }
  };

  const getStatusColor = (status: RequestStatus) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 border-green-200 dark:border-green-800';
      case 'declined':
        return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 border-red-200 dark:border-red-800';
      case 'completed':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-800';
      default:
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Waste Collection Requests
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Manage and review waste collection requests from residents
        </p>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <div className="flex">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`flex-1 px-6 py-4 text-center border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-[#065F46] text-[#065F46] dark:text-emerald-400'
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
                type="button"
              >
                <div className="flex items-center justify-center gap-2">
                  <span className="text-sm font-medium">{tab.label}</span>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 ${tab.color}`}>
                    {tab.count}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Requests List */}
        <div className="p-6">
          {getFilteredRequests().length === 0 ? (
            <div className="text-center py-12">
              <Package className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                No {activeTab} requests
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {activeTab === 'pending'
                  ? 'All requests have been reviewed.'
                  : activeTab === 'approved'
                  ? 'No approved requests yet.'
                  : activeTab === 'completed'
                  ? 'No completed collections yet.'
                  : 'No requests found.'
                }
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {getFilteredRequests().map((request) => (
                <motion.div
                  key={request.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-100 dark:border-gray-600 p-4"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-full ${getStatusColor(request.status)}`}>
                        {getStatusIcon(request.status)}
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                          {request.userName}
                        </h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {request.userEmail}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(request.status)}`}>
                        {request.status}
                      </span>
                      <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                        {new Date(request.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-900 dark:text-white font-medium">Address</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{request.address}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Package className="w-4 h-4 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-900 dark:text-white font-medium">Waste Details</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {request.wasteType} • {request.quantity}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Calendar className="w-4 h-4 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-900 dark:text-white font-medium">Scheduled Date</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {new Date(request.scheduledDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                     {request.approvedBy && (
                       <div className="flex items-start gap-2">
                         <User className="w-4 h-4 text-gray-400 mt-0.5" />
                         <div>
                           <p className="text-sm text-gray-900 dark:text-white font-medium">
                             {request.status === 'approved' ? 'Approved by' : 'Handled by'}
                           </p>
                           <p className="text-xs text-gray-500 dark:text-gray-400">{request.approvedBy}</p>
                         </div>
                        </div>
                      )}

                      {request.assignedPersonnel && request.assignedPersonnel.length > 0 && (
                        <div className="flex items-start gap-2">
                          <Users className="w-4 h-4 text-gray-400 mt-0.5" />
                          <div>
                            <p className="text-sm text-gray-900 dark:text-white font-medium">Assigned Personnel</p>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {request.assignedPersonnel.map((personnelId) => {
                                const person = personnel.find(p => p.id === personnelId);
                                return person ? (
                                  <span
                                    key={personnelId}
                                    className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300"
                                  >
                                    {person.name}
                                  </span>
                                ) : null;
                              })}
                            </div>
                          </div>
                        </div>
                      )}

                   </div>

                  {request.additionalNotes && (
                    <div className="flex items-start gap-2 mb-4">
                      <FileText className="w-4 h-4 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-900 dark:text-white font-medium">Additional Notes</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{request.additionalNotes}</p>
                      </div>
                    </div>
                  )}

                  {request.declinedReason && (
                    <div className="flex items-start gap-2 mb-4 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                      <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5" />
                      <div>
                        <p className="text-sm text-red-600 dark:text-red-400 font-medium">Decline Reason</p>
                        <p className="text-xs text-red-500 dark:text-red-300">{request.declinedReason}</p>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons for Pending Requests */}
                  {request.status === 'pending' && (
                    <div className="flex gap-2 pt-4 border-t border-gray-200 dark:border-gray-600">
                      <button
                        onClick={() => handleApproveClick(request.id)}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Approve
                      </button>

                      {selectedRequest === request.id ? (
                        <div className="flex-1 flex gap-2">
                          <input
                            type="text"
                            value={declineReason}
                            onChange={(e) => setDeclineReason(e.target.value)}
                            placeholder="Reason for decline..."
                            className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                          />
                          <button
                            onClick={() => handleStatusUpdate(request.id, 'declined', declineReason)}
                            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setSelectedRequest(null)}
                            className="px-3 py-2 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-lg transition-colors"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setSelectedRequest(request.id)}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors"
                        >
                          <XCircle className="w-4 h-4" />
                          Decline
                        </button>
                      )}
                    </div>
                  )}

                  {/* Mark as Completed for Approved Requests */}
                  {request.status === 'approved' && (
                    <div className="pt-4 border-t border-gray-200 dark:border-gray-600">
                      <button
                        onClick={() => handleStatusUpdate(request.id, 'completed')}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Mark as Completed
                      </button>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Assign Personnel Modal */}
        <AssignPersonnelModal
          isOpen={showAssignModal}
          onClose={() => setShowAssignModal(false)}
          onAssign={handlePersonnelAssignment}
        />
      </div>
    </div>
  );
}