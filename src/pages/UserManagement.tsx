import React, { useState, useEffect } from 'react';
import { Eye, Check, X, Filter } from 'lucide-react';
import { NotificationService } from '../services/NotificationService';
import { userService } from '../services/UserService';
import { auditLogger, getCurrentUserContext } from '../services/AuditLogger';
import { useAuth } from '../contexts/AuthContext';

// Define user types and interfaces
export type UserStatus = 'Pending' | 'Approved' | 'Rejected';
export type UserRole = 'Admin' | 'Personnel' | 'Resident';

interface User {
  id: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  suffix?: string;
  email: string;
  phone?: string;
  address?: string;
  barangay?: string;
  householdMembers?: number;
  residenceType?: string;
  status: UserStatus;
  role?: UserRole;
  createdAt: string;
  approvedAt?: string;
  approvedBy?: string;
}

interface AuditLogEntry {
  id: string;
  userId: string;
  action: 'approved' | 'rejected' | 'role_changed';
  oldStatus?: UserStatus;
  newStatus: UserStatus;
  oldRole?: UserRole;
  newRole?: UserRole;
  performedBy: string;
  timestamp: string;
  details?: string;
}

export function UserManagement() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<User[]>(userService.getUsers());
  const [filteredUsers, setFilteredUsers] = useState<User[]>(users);
  const [statusFilter, setStatusFilter] = useState<UserStatus | 'All'>('All');
  const [roleFilter, setRoleFilter] = useState<UserRole | 'All'>('All');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [assignedRole, setAssignedRole] = useState<UserRole>('Resident');
  const [auditLog, setAuditLog] = useState<AuditLogEntry[]>([]);

  const canAssignAdminRole = currentUser?.role === 'Super Admin';

  // Filter users based on status and role
  useEffect(() => {
    let filtered = users;
    if (statusFilter !== 'All') {
      filtered = filtered.filter(user => user.status === statusFilter);
    }
    if (roleFilter !== 'All') {
      filtered = filtered.filter(user => user.role === roleFilter);
    }
    setFilteredUsers(filtered);
  }, [users, statusFilter, roleFilter]);

  const addAuditEntry = (entry: Omit<AuditLogEntry, 'id' | 'timestamp'>) => {
    const auditEntry: AuditLogEntry = {
      ...entry,
      id: `audit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString()
    };
    setAuditLog(prev => [auditEntry, ...prev]);
  };

  const handleReview = (user: User) => {
    setSelectedUser(user);
    setAssignedRole(canAssignAdminRole ? 'Admin' : 'Resident'); // Default role based on permissions
    setShowReviewModal(true);
  };

  const handleApprove = async () => {
    if (!selectedUser) return;

    // Update user via service - in real app, this would be a transaction
    const updatedUser = userService.updateUser(selectedUser.id, {
      status: 'Approved',
      role: assignedRole,
      approvedAt: new Date().toISOString(),
      approvedBy: 'System Admin' // In real app, get from current user context
    });

    if (updatedUser) {
      setUsers(userService.getUsers());
    }

    // Add audit entry
    addAuditEntry({
      userId: selectedUser.id,
      action: 'approved',
      oldStatus: selectedUser.status,
      newStatus: 'Approved',
      newRole: assignedRole,
      performedBy: 'System Admin',
      details: `User approved with role: ${assignedRole}`
    });

    // Audit logging
    const userContext = getCurrentUserContext();
    if (userContext) {
      auditLogger.logUserAction(
        userContext.actorId,
        userContext.actorEmail,
        userContext.actorRole,
        'USER_APPROVED',
        'USER',
        selectedUser.id,
        selectedUser.firstName + ' ' + selectedUser.lastName,
        {
          description: `Approved user registration for ${selectedUser.firstName} ${selectedUser.lastName} (${selectedUser.email}) with role: ${assignedRole}`,
          beforeState: { status: selectedUser.status, role: selectedUser.role },
          afterState: { status: 'Approved', role: assignedRole },
          reason: 'User registration approval'
        }
      );
    }

    // Send notification
    try {
      await NotificationService.notifyUserApproval(updatedUser);
    } catch (error) {
      console.error('Failed to send approval notification:', error);
    }

    setShowReviewModal(false);
    setSelectedUser(null);
  };

  const handleReject = async () => {
    if (!selectedUser) return;

    const updatedUser = userService.updateUser(selectedUser.id, {
      status: 'Rejected'
    });

    if (updatedUser) {
      setUsers(userService.getUsers());
    }

    // Add audit entry
    addAuditEntry({
      userId: selectedUser.id,
      action: 'rejected',
      oldStatus: selectedUser.status,
      newStatus: 'Rejected',
      performedBy: 'System Admin',
      details: 'User registration rejected'
    });

    // Audit logging
    const userContext = getCurrentUserContext();
    if (userContext) {
      auditLogger.logUserAction(
        userContext.actorId,
        userContext.actorEmail,
        userContext.actorRole,
        'USER_REJECTED',
        'USER',
        selectedUser.id,
        selectedUser.firstName + ' ' + selectedUser.lastName,
        {
          description: `Rejected user registration for ${selectedUser.firstName} ${selectedUser.lastName} (${selectedUser.email})`,
          beforeState: { status: selectedUser.status },
          afterState: { status: 'Rejected' },
          reason: 'User registration rejection'
        }
      );
    }

    // Send notification
    try {
      await NotificationService.notifyUserRejection(updatedUser);
    } catch (error) {
      console.error('Failed to send rejection notification:', error);
    }

    setShowReviewModal(false);
    setSelectedUser(null);
  };

  const getStatusColor = (status: UserStatus) => {
    switch (status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200';
      case 'Approved': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200';
      case 'Rejected': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200';
    }
  };

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case 'Admin': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-200';
      case 'Personnel': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200';
      case 'Resident': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">User Management</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage user registrations and approvals</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 border border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-4 mb-4">
          <Filter className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          <span className="font-medium text-gray-900 dark:text-gray-100">Filters</span>
        </div>
        <div className="flex gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as UserStatus | 'All')}
              className="border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Role</label>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as UserRole | 'All')}
              className="border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="All">All Roles</option>
              <option value="Admin">Admin</option>
              <option value="Personnel">Personnel</option>
              <option value="Resident">Resident</option>
            </select>
          </div>
        </div>
      </div>

      {/* Pending Approvals Queue */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-100 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Pending Approvals</h2>
        <div className="space-y-4">
          {users.filter(u => u.status === 'Pending').map(user => (
            <div key={user.id} className="border border-yellow-200 dark:border-yellow-700 bg-yellow-50 dark:bg-yellow-900/10 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-gray-100">{user.firstName} {user.middleName} {user.lastName} {user.suffix}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{user.email}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-500">Registered: {new Date(user.createdAt).toLocaleDateString()}</p>
                </div>
                <button
                  onClick={() => handleReview(user)}
                  className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition-colors"
                >
                  <Eye className="w-4 h-4" />
                  Review
                </button>
              </div>
            </div>
          ))}
          {users.filter(u => u.status === 'Pending').length === 0 && (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">No pending approvals</p>
          )}
        </div>
      </div>

      {/* User Data Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden border border-gray-100 dark:border-gray-700">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">All Users</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Contact</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Location</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredUsers.map(user => (
                <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="font-medium text-gray-900 dark:text-gray-100">
                        {user.firstName} {user.middleName} {user.lastName} {user.suffix}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{user.email}</div>
                      <div className="text-xs text-gray-400 dark:text-gray-500">
                        Registered: {new Date(user.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {user.phone || 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {user.address}, {user.barangay}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(user.status)}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {user.role ? (
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRoleColor(user.role)}`}>
                        {user.role}
                      </span>
                    ) : (
                      <span className="text-gray-400 dark:text-gray-500">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    {user.status === 'Pending' && (
                      <button
                        onClick={() => handleReview(user)}
                        className="text-green-600 dark:text-green-400 hover:text-green-900 dark:hover:text-green-300 mr-4"
                      >
                        Review
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredUsers.length === 0 && (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            No users found matching the current filters
          </div>
        )}
      </div>

      {/* Audit Trail */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden border border-gray-100 dark:border-gray-700">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Audit Trail</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">Track all user management actions</p>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Timestamp</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Action</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Performed By</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Details</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {auditLog.map(entry => {
                const user = users.find(u => u.id === entry.userId);
                return (
                  <tr key={entry.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {new Date(entry.timestamp).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="font-medium text-gray-900 dark:text-gray-100">
                          {user ? `${user.firstName} ${user.lastName}` : 'Unknown User'}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">{user?.email}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        entry.action === 'approved' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200' :
                        entry.action === 'rejected' ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200' :
                        'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200'
                      }`}>
                        {entry.action.charAt(0).toUpperCase() + entry.action.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {entry.performedBy}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                      {entry.details}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {auditLog.length === 0 && (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            No audit entries yet
          </div>
        )}
      </div>

      {/* Review Modal */}
      {showReviewModal && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 dark:bg-opacity-70 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-100 dark:border-gray-700">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Review User Registration</h2>

              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-2">Personal Information</h3>
                  <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <p><strong className="text-gray-900 dark:text-gray-200">Name:</strong> {selectedUser.firstName} {selectedUser.middleName} {selectedUser.lastName} {selectedUser.suffix}</p>
                    <p><strong className="text-gray-900 dark:text-gray-200">Email:</strong> {selectedUser.email}</p>
                    <p><strong className="text-gray-900 dark:text-gray-200">Phone:</strong> {selectedUser.phone || 'Not provided'}</p>
                  </div>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-2">Household Information</h3>
                  <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <p><strong className="text-gray-900 dark:text-gray-200">Address:</strong> {selectedUser.address || 'Not provided'}</p>
                    <p><strong className="text-gray-900 dark:text-gray-200">Barangay:</strong> {selectedUser.barangay || 'Not provided'}</p>
                    <p><strong className="text-gray-900 dark:text-gray-200">Household Members:</strong> {selectedUser.householdMembers || 'Not provided'}</p>
                    <p><strong className="text-gray-900 dark:text-gray-200">Residence Type:</strong> {selectedUser.residenceType || 'Not provided'}</p>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-2">Assign Role</h3>
                {!canAssignAdminRole && (
                  <div className="mb-3 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-md">
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                      <strong>Note:</strong> As an Admin, you can only assign Personnel and Resident roles. Only Super Admin can assign Admin roles.
                    </p>
                  </div>
                )}
                <div className="space-y-2">
                  {canAssignAdminRole && (
                    <label className="flex items-center text-gray-700 dark:text-gray-300">
                      <input
                        type="radio"
                        value="Admin"
                        checked={assignedRole === 'Admin'}
                        onChange={(e) => setAssignedRole(e.target.value as UserRole)}
                        className="mr-2 text-green-600 focus:ring-green-500 dark:focus:ring-green-400"
                      />
                      <span className="text-sm">Admin - Administrative access with full system permissions</span>
                    </label>
                  )}
                  <label className="flex items-center text-gray-700 dark:text-gray-300">
                    <input
                      type="radio"
                      value="Personnel"
                      checked={assignedRole === 'Personnel'}
                      onChange={(e) => setAssignedRole(e.target.value as UserRole)}
                      className="mr-2 text-green-600 focus:ring-green-500 dark:focus:ring-green-400"
                    />
                    <span className="text-sm">Personnel - Access to waste collection, reports, and management features</span>
                  </label>
                  <label className="flex items-center text-gray-700 dark:text-gray-300">
                    <input
                      type="radio"
                      value="Resident"
                      checked={assignedRole === 'Resident'}
                      onChange={(e) => setAssignedRole(e.target.value as UserRole)}
                      className="mr-2 text-green-600 focus:ring-green-500 dark:focus:ring-green-400"
                    />
                    <span className="text-sm">Resident - Access to household info and request collection</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowReviewModal(false)}
                  className="px-4 py-2 text-gray-600 dark:text-gray-400 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleReject}
                  className="px-4 py-2 text-white bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-800 rounded-md flex items-center gap-2 transition-colors"
                >
                  <X className="w-4 h-4" />
                  Reject
                </button>
                <button
                  onClick={handleApprove}
                  className="px-4 py-2 text-white bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-800 rounded-md flex items-center gap-2 transition-colors"
                >
                  <Check className="w-4 h-4" />
                  Approve
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}