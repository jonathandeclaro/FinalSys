import React, { useState } from 'react';
import {
  Search,
  Filter,
  MoreVertical,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Eye,
  X,
  Users,
  MapPin,
  Phone,
  Calendar,
  Mail,
  Home,
  User as UserIcon } from
'lucide-react';
import { households } from '../data/mockData';

interface Household {
  id: string;
  head: string;
  address: string;
  zone: string;
  members: number;
  contact: string;
  status: string;
  date: string;
}

interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  contact?: string;
}

export function Households() {
  const [searchTerm, setSearchTerm] = useState('');
  const [zoneFilter, setZoneFilter] = useState('All');
  const [selectedHousehold, setSelectedHousehold] = useState<Household | null>(null);
  const [showHouseholdModal, setShowHouseholdModal] = useState(false);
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

  const handleViewHousehold = (household: Household) => {
    setSelectedHousehold(household);
    setShowHouseholdModal(true);
  };

  const closeModal = () => {
    setShowHouseholdModal(false);
    setSelectedHousehold(null);
  };

  // Generate mock family members based on household data
  const generateFamilyMembers = (household: Household): FamilyMember[] => {
    const members: FamilyMember[] = [
      {
        id: '1',
        name: household.head,
        relationship: 'Head of Family',
        age: Math.floor(Math.random() * 30) + 35, // 35-65
        gender: Math.random() > 0.5 ? 'Male' : 'Female',
        contact: household.contact
      }
    ];

    // Generate additional members
    const additionalMembers = household.members - 1;
    const relationships = ['Spouse', 'Son', 'Daughter', 'Father', 'Mother', 'Brother', 'Sister'];

    for (let i = 0; i < additionalMembers; i++) {
      const relationship = relationships[Math.floor(Math.random() * relationships.length)];
      const age = relationship.includes('Son') || relationship.includes('Daughter')
        ? Math.floor(Math.random() * 20) + 5 // 5-25
        : Math.floor(Math.random() * 40) + 25; // 25-65
      const gender = relationship.includes('Son') || relationship.includes('Brother')
        ? 'Male'
        : relationship.includes('Daughter') || relationship.includes('Sister')
        ? 'Female'
        : Math.random() > 0.5 ? 'Male' : 'Female';

      members.push({
        id: (i + 2).toString(),
        name: `${relationship === 'Spouse' ? (gender === 'Male' ? 'Mr.' : 'Mrs.') : ''} ${household.head.split(' ')[1]} ${relationship === 'Spouse' ? '' : (i + 1)}`,
        relationship,
        age,
        gender: gender as 'Male' | 'Female' | 'Other',
        contact: relationship === 'Spouse' ? `09${Math.floor(Math.random() * 90) + 10}-${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 900) + 100}` : undefined
      });
    }

    return members;
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Household 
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
               {filteredHouseholds.length > 0 ? (
                 filteredHouseholds.map((hh) => (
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
                        <button
                          onClick={() => handleViewHousehold(hh)}
                          className="inline-flex items-center px-3 py-1.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 rounded-lg text-sm font-medium hover:bg-[#065F46] hover:text-white hover:border-[#065F46] dark:hover:bg-[#065F46] dark:hover:border-[#065F46] transition-colors"
                          title="View household details"
                        >
                          <Eye className="w-4 h-4 mr-1.5" />
                          View
                        </button>
                      </td>
                   </tr>
                 ))
               ) : (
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
               )}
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

      {/* Household Details Modal */}
      {showHouseholdModal && selectedHousehold && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#065F46]/10 rounded-lg">
                    <Home className="w-6 h-6 text-[#065F46]" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                      Household Details
                    </h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {selectedHousehold.id} - {selectedHousehold.head}
                    </p>
                  </div>
                </div>
                <button
                  onClick={closeModal}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Household Overview Stats */}
                <div className="lg:col-span-1">
                  <div className="space-y-4">
                    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                          <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Members</p>
                          <p className="text-2xl font-bold text-gray-900 dark:text-white">{selectedHousehold.members}</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                          <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Status</p>
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusClass(selectedHousehold.status)}`}>
                            {getStatusIcon(selectedHousehold.status)}
                            {selectedHousehold.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Household Information */}
                <div className="lg:col-span-2">
                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Household Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-start gap-3">
                        <Home className="w-5 h-5 text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">Household ID</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{selectedHousehold.id}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <UserIcon className="w-5 h-5 text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">Head of Family</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{selectedHousehold.head}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">Address</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{selectedHousehold.address}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <UserIcon className="w-5 h-5 text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">Zone</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{selectedHousehold.zone}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Phone className="w-5 h-5 text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">Contact</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{selectedHousehold.contact}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">Registration Date</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{selectedHousehold.date}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Family Members Section */}
              <div className="mt-6">
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Family Members
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {generateFamilyMembers(selectedHousehold).map((member) => (
                      <div key={member.id} className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-600">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white ${
                          member.gender === 'Male' ? 'bg-blue-500' :
                          member.gender === 'Female' ? 'bg-pink-500' : 'bg-purple-500'
                        }`}>
                          {member.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 dark:text-white">
                            {member.name}
                          </h4>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {member.relationship} • {member.age} years old • {member.gender}
                          </p>
                          {member.contact && (
                            <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-1">
                              <Phone className="w-3 h-3" />
                              {member.contact}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>);
  }