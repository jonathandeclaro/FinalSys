import React, { useState } from 'react';
import {
  Users,
  Plus,
  Edit2,
  Trash2,
  MapPin,
  Phone,
  Calendar,
  Mail,
  User as UserIcon,
  Home,
  Camera,
  Upload
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';

interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  contact?: string;
  dateAdded: string;
  photo?: string;
}

interface HouseholdDetails {
  address: string;
  zone: string;
  contact: string;
  email: string;
  registrationDate: string;
}

export function HouseholdInfo() {
  const { user } = useAuth();

  // Mock family data - in a real app, this would come from an API based on the logged-in user
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([
    {
      id: '1',
      name: user?.name || 'Juan Dela Cruz',
      relationship: 'Head of Family',
      age: 45,
      gender: 'Male',
      contact: '0917-123-4567',
      dateAdded: '2023-01-15'
    },
    {
      id: '2',
      name: 'Maria Dela Cruz',
      relationship: 'Spouse',
      age: 42,
      gender: 'Female',
      contact: '0918-987-6543',
      dateAdded: '2023-01-15'
    },
    {
      id: '3',
      name: 'Pedro Dela Cruz Jr.',
      relationship: 'Son',
      age: 18,
      gender: 'Male',
      contact: '0919-111-2222',
      dateAdded: '2023-02-01'
    },
    {
      id: '4',
      name: 'Ana Dela Cruz',
      relationship: 'Daughter',
      age: 15,
      gender: 'Female',
      dateAdded: '2023-02-01'
    }
  ]);

  // Household details state
  const [householdDetails, setHouseholdDetails] = useState<HouseholdDetails>({
    address: 'Sitio Kawayan, Barangay Sample',
    zone: 'Bacong',
    contact: '0917-123-4567',
    email: user?.email || 'juan@trashtalk.ph',
    registrationDate: 'January 15, 2023'
  });

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditHouseholdModal, setShowEditHouseholdModal] = useState(false);
  const [editingMember, setEditingMember] = useState<FamilyMember | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    relationship: '',
    age: '',
    gender: 'Male' as 'Male' | 'Female' | 'Other',
    contact: '',
    photo: null as File | null,
    photoPreview: ''
  });
  const [householdFormData, setHouseholdFormData] = useState<HouseholdDetails>(householdDetails);

  const relationships = [
    'Head of Family',
    'Spouse',
    'Son',
    'Daughter',
    'Father',
    'Mother',
    'Brother',
    'Sister',
    'Grandfather',
    'Grandmother',
    'Uncle',
    'Aunt',
    'Nephew',
    'Niece',
    'Other'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData(prev => ({
          ...prev,
          photo: file,
          photoPreview: e.target?.result as string
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.relationship || !formData.age) {
      return;
    }

    const memberData = {
      name: formData.name,
      relationship: formData.relationship,
      age: parseInt(formData.age),
      gender: formData.gender,
      contact: formData.contact || undefined,
      dateAdded: new Date().toISOString().split('T')[0],
      photo: formData.photoPreview || undefined
    };

    if (editingMember) {
      // Update existing member
      setFamilyMembers(prev =>
        prev.map(member =>
          member.id === editingMember.id
            ? { ...member, ...memberData }
            : member
        )
      );
    } else {
      // Add new member
      const newMember: FamilyMember = {
        id: Date.now().toString(),
        ...memberData
      };
      setFamilyMembers(prev => [...prev, newMember]);
    }

    // Reset form
    setFormData({
      name: '',
      relationship: '',
      age: '',
      gender: 'Male',
      contact: '',
      photo: null,
      photoPreview: ''
    });
    setShowAddModal(false);
    setEditingMember(null);
  };

  const handleEdit = (member: FamilyMember) => {
    setEditingMember(member);
    setFormData({
      name: member.name,
      relationship: member.relationship,
      age: member.age.toString(),
      gender: member.gender,
      contact: member.contact || '',
      photo: null,
      photoPreview: member.photo || ''
    });
    setShowAddModal(true);
  };

  const handleDelete = (memberId: string) => {
    if (confirm('Are you sure you want to remove this family member?')) {
      setFamilyMembers(prev => prev.filter(member => member.id !== memberId));
    }
  };

  const handleCancel = () => {
    setShowAddModal(false);
    setEditingMember(null);
    setFormData({
      name: '',
      relationship: '',
      age: '',
      gender: 'Male',
      contact: '',
      photo: null,
      photoPreview: ''
    });
  };

  const handleHouseholdInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setHouseholdFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleHouseholdSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!householdFormData.address || !householdFormData.zone || !householdFormData.contact || !householdFormData.email) {
      return;
    }

    setHouseholdDetails(householdFormData);
    setShowEditHouseholdModal(false);
  };

  const handleHouseholdCancel = () => {
    setShowEditHouseholdModal(false);
    setHouseholdFormData(householdDetails);
  };

  const householdStats = {
    totalMembers: familyMembers.length,
    adults: familyMembers.filter(m => m.age >= 18).length,
    children: familyMembers.filter(m => m.age < 18).length,
    males: familyMembers.filter(m => m.gender === 'Male').length,
    females: familyMembers.filter(m => m.gender === 'Female').length
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Household Information
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Manage your family members and household details
        </p>
      </div>

      {/* Household Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Members</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{householdStats.totalMembers}</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <UserIcon className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Adults</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{householdStats.adults}</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <UserIcon className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Children</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{householdStats.children}</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
              <Home className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Household ID</p>
              <p className="text-lg font-bold text-gray-900 dark:text-white">HH-001</p>
            </div>
          </div>
        </div>
      </div>

      {/* Household Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Family Members List */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#065F46]/10 rounded-lg">
                    <Users className="w-5 h-5 text-[#065F46]" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Family Members
                  </h2>
                </div>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="inline-flex items-center px-4 py-2 bg-[#065F46] text-white text-sm font-medium rounded-lg hover:bg-emerald-800 transition-colors"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Member
                </button>
              </div>

              <div className="space-y-4">
                {familyMembers.map((member) => (
                  <motion.div
                    key={member.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-100 dark:border-gray-600"
                  >
                     <div className="flex items-center gap-4">
                       {member.photo ? (
                         <img
                           src={member.photo}
                           alt={`${member.name} profile`}
                           className="w-12 h-12 rounded-full object-cover border-2 border-gray-300 dark:border-gray-600"
                         />
                       ) : (
                         <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white ${
                           member.gender === 'Male' ? 'bg-blue-500' :
                           member.gender === 'Female' ? 'bg-pink-500' : 'bg-purple-500'
                         }`}>
                           {member.name.charAt(0).toUpperCase()}
                         </div>
                       )}
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {member.name}
                        </h3>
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
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(member)}
                        className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                        title="Edit member"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      {member.relationship !== 'Head of Family' && (
                        <button
                          onClick={() => handleDelete(member.id)}
                          className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                          title="Remove member"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Household Information */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#065F46]/10 rounded-lg">
                    <Home className="w-5 h-5 text-[#065F46]" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Household Details
                  </h2>
                </div>
                <button
                  onClick={() => {
                    setHouseholdFormData(householdDetails);
                    setShowEditHouseholdModal(true);
                  }}
                  className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                  title="Edit household details"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4">
                 <div className="flex items-start gap-3">
                   <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                   <div>
                     <p className="text-sm font-medium text-gray-900 dark:text-white">House No/street</p>
                     <p className="text-sm text-gray-500 dark:text-gray-400">
                       {householdDetails.address}
                     </p>
                   </div>
                 </div>

                <div className="flex items-start gap-3">
                  <UserIcon className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Zone</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{householdDetails.zone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Contact</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{householdDetails.contact}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Registration Date</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{householdDetails.registrationDate}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Email</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {householdDetails.email}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Compliance Status</span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 border border-green-200 dark:border-green-800">
                    Compliant
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add/Edit Member Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              {editingMember ? 'Edit Family Member' : 'Add Family Member'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Relationship *
                </label>
                <select
                  name="relationship"
                  value={formData.relationship}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46]"
                  required
                >
                  <option value="">Select relationship</option>
                  {relationships.map(rel => (
                    <option key={rel} value={rel}>{rel}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Age *
                  </label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    min="1"
                    max="120"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Gender
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46]"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

               <div>
                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                   Contact Number
                 </label>
                 <input
                   type="tel"
                   name="contact"
                   value={formData.contact}
                   onChange={handleInputChange}
                   placeholder="0917-123-4567"
                   className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46]"
                 />
               </div>

               <div>
                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                   Profile Photo
                 </label>
                 <div className="space-y-3">
                   {/* Photo Preview */}
                   {formData.photoPreview && (
                     <div className="flex justify-center">
                       <div className="relative">
                         <img
                           src={formData.photoPreview}
                           alt="Profile preview"
                           className="w-24 h-24 rounded-full object-cover border-2 border-gray-300 dark:border-gray-600"
                         />
                         <button
                           type="button"
                           onClick={() => setFormData(prev => ({ ...prev, photo: null, photoPreview: '' }))}
                           className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600 transition-colors"
                         >
                           ×
                         </button>
                       </div>
                     </div>
                   )}

                   {/* File Upload */}
                   <div className="relative">
                     <input
                       type="file"
                       accept="image/*"
                       onChange={handlePhotoChange}
                       className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                       id="photo-upload"
                     />
                     <label
                       htmlFor="photo-upload"
                       className="flex items-center justify-center w-full px-4 py-3 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors cursor-pointer"
                     >
                       <div className="flex items-center gap-3">
                         {formData.photoPreview ? (
                           <Camera className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                         ) : (
                           <Upload className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                         )}
                         <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                           {formData.photoPreview ? 'Change Photo' : 'Upload Photo'}
                         </span>
                       </div>
                     </label>
                   </div>
                   <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                     Supported formats: JPG, PNG, GIF. Max size: 5MB
                   </p>
                 </div>
               </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-[#065F46] text-white rounded-lg hover:bg-emerald-800 transition-colors"
                >
                  {editingMember ? 'Update' : 'Add'} Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Household Details Modal */}
      {showEditHouseholdModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Edit Household Details
            </h3>

            <form onSubmit={handleHouseholdSubmit} className="space-y-4">
              <div>
                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                   House No/street
                 </label>
                <input
                  type="text"
                  name="address"
                  value={householdFormData.address}
                  onChange={handleHouseholdInputChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Zone *
                </label>
                <input
                  type="text"
                  name="zone"
                  value={householdFormData.zone}
                  onChange={handleHouseholdInputChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Contact Number *
                </label>
                <input
                  type="tel"
                  name="contact"
                  value={householdFormData.contact}
                  onChange={handleHouseholdInputChange}
                  placeholder="0917-123-4567"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={householdFormData.email}
                  onChange={handleHouseholdInputChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46]"
                  required
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={handleHouseholdCancel}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-[#065F46] text-white rounded-lg hover:bg-emerald-800 transition-colors"
                >
                  Update Details
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}