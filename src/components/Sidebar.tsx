import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  AlertTriangle,
  Scale,
  Recycle,
  HardHat,
  Bell,
  FileText,
  Menu,
  X,
  LogOut,
  Truck,
  Home,
  CheckCircle,
  FileCheck } from
'lucide-react';
import { useAuth } from '../contexts/AuthContext';
interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
}
export function Sidebar({ isOpen, toggleSidebar }: SidebarProps) {
  const { user, logout } = useAuth();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const allNavItems = [
  {
    path: '/',
    icon: LayoutDashboard,
    label: 'Dashboard',
    roles: ['Super Admin', 'Personnel']
  },
  {
    path: '/user-management',
    icon: Users,
    label: 'User Management',
    roles: ['Super Admin', 'Admin']
  },
  {
    path: '/',
    icon: Home,
    label: 'Household Info',
    roles: ['Resident']
  },
  {
    path: '/households',
    icon: Users,
    label: 'Households',
    roles: ['Super Admin', 'Personnel']
  },
  {
    path: '/collection',
    icon: CalendarDays,
    label: 'Collection Schedule',
    roles: ['Super Admin', 'Personnel', 'Resident']
  },
  {
    path: '/waste-collection',
    icon: Truck,
    label: 'Waste Collection',
    roles: ['Personnel']
  },
  {
    path: '/assigned-tasks',
    icon: CheckCircle,
    label: 'Assigned Tasks',
    roles: ['Personnel']
  },
  {
    path: '/personnel-info',
    icon: HardHat,
    label: 'Personnel Information',
    roles: ['Personnel']
  },
  {
    path: '/dumping',
    icon: AlertTriangle,
    label: 'Illegal Dumping',
    roles: ['Super Admin', 'Personnel', 'Resident']
  },
  {
    path: '/violations',
    icon: Scale,
    label: 'Violations',
    roles: ['Super Admin', 'Admin']
  },
  {
    path: '/segregation',
    icon: Recycle,
    label: 'Segregation',
    roles: ['Super Admin', 'Personnel']
  },
  {
    path: '/personnel',
    icon: HardHat,
    label: 'Personnel',
    roles: ['Super Admin', 'Admin']
  },
  {
    path: '/announcements',
    icon: Bell,
    label: 'Announcements',
    roles: ['Super Admin', 'Admin', 'Personnel', 'Resident']
  },
  {
    path: '/reports',
    icon: FileText,
    label: 'Reports',
    roles: ['Super Admin', 'Admin']
  },
  {
    path: '/audit-logs',
    icon: FileCheck,
    label: 'Audit Logs',
    roles: ['Super Admin', 'Admin']
  },
  {
    path: '/request',
    icon: Truck,
    label: 'Request Collection',
    roles: ['Resident']
  },
    {
    path: '/requests',
    icon: FileText,
    label: 'Manage Requests',
    roles: ['Super Admin', 'Admin']
  }];

  // Filter nav items based on user role
  const navItems = allNavItems.filter(
    (item) => user && item.roles.includes(user.role)
  );

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-50 transition-all duration-300 ease-in-out"
          onClick={toggleSidebar}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              toggleSidebar();
            }
          }}
          tabIndex={-1}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-[#065F46]/95 backdrop-blur-lg text-white z-[60] transition-transform duration-300 ease-in-out flex flex-col shadow-2xl border-r border-white/10 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside sidebar
      >
        
        <div className="p-6 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg border border-white/20">
              <Recycle className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">Trashtalk</span>
          </div>
          <button
            onClick={toggleSidebar}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleSidebar();
              }
            }}
            className="text-white/80 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/50 rounded"
            aria-label="Close sidebar"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="px-6 pb-4 text-xs font-semibold text-emerald-200/70 uppercase tracking-wider">
          Barangay Management
        </div>

        <nav className="flex-1 overflow-y-auto px-4 space-y-1">
          {navItems.map((item) =>
          <NavLink
            key={item.path}
            to={item.path}
            onClick={() => {
              if (window.innerWidth < 1024) toggleSidebar();
            }}
            className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${isActive ? 'bg-white/20 text-white font-medium shadow-lg backdrop-blur-sm' : 'text-emerald-100/80 hover:bg-white/10 hover:text-white hover:backdrop-blur-sm'}`
            }>
            
              <item.icon className="w-5 h-5" />
              {item.label}
            </NavLink>
          )}
        </nav>

        <div className="p-4 mt-auto border-t border-white/10">
          <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/10 backdrop-blur-sm mb-2 border border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-700 flex items-center justify-center font-bold text-sm border border-emerald-600">
                {user ? getInitials(user.name) : 'U'}
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-sm font-medium truncate w-32">
                  {user?.name}
                </span>
                <span className="text-xs text-emerald-200/70">
                  {user?.role}
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setShowLogoutModal(true)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200 backdrop-blur-sm border border-white/10">

            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-[10000] flex items-center justify-center p-4"
          onClick={() => setShowLogoutModal(false)}
        >
          <div
            className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 max-w-md w-full z-[10001]"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Confirm Logout
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Are you sure you really want to log out?
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  logout();
                  setShowLogoutModal(false);
                }}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>);
}