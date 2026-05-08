import React, { useState, useRef } from 'react';
import { User, Mail, Phone, MapPin, Calendar, Award, Edit, Save, X, CheckCircle, Camera } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

// Personnel information interface
interface PersonnelInfo {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  barangay: string;
  zone: string;
  employeeId: string;
  position: string;
  department: string;
  hireDate: string;
  photo?: string; // Base64 encoded image or URL
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  skills: string[];
  certifications: string[];
  status: 'Active' | 'On Leave' | 'Inactive';
  tasksCompleted: number;
  performanceRating: number;
}

export function PersonnelInfo() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<PersonnelInfo | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Mock personnel data - in a real app, this would come from an API
  const personnelData: PersonnelInfo = {
    id: 'P-001',
    name: user?.name || 'James Valdez',
    email: user?.email || 'james.valdez@barangay.ph',
    phone: '+63 912 345 6789',
    address: '123 Personnel Street, Barangay Center',
    barangay: 'Barangay San Jose',
    zone: 'Bacong & Barangay I (Poblacion)',
    employeeId: 'EMP-2023-001',
    position: 'Waste Collection Personnel',
    department: 'Environmental Services',
    hireDate: '2023-01-15',
    photo: undefined, // Will be set when user uploads
    emergencyContact: {
      name: 'Maria Valdez',
      relationship: 'Wife',
      phone: '+63 917 123 4567'
    },
    skills: ['Waste Collection', 'Vehicle Operation', 'Safety Procedures', 'Customer Service'],
    certifications: ['Waste Management Certification', 'Heavy Equipment License', 'First Aid Training'],
    status: 'Active',
    tasksCompleted: 245,
    performanceRating: 4.8
  };

  const handleEdit = () => {
    setEditData({ ...personnelData });
    setIsEditing(true);
  };

  const handleSave = () => {
    if (editData) {
      // In a real app, this would save to the API
      console.log('Saving personnel data:', editData);
      // For demo purposes, we'll just update the local state
      setIsEditing(false);
      setEditData(null);
      // Show success message
      alert('Personnel information updated successfully!');
    }
  };

  const handleCancel = () => {
    setEditData(null);
    setIsEditing(false);
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file.');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB.');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const base64 = e.target?.result as string;
        if (editData) {
          setEditData({ ...editData, photo: base64 });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePhotoClick = () => {
    if (isEditing) {
      fileInputRef.current?.click();
    }
  };

  const handleInputChange = (field: string, value: string) => {
    if (editData) {
      if (field.includes('.')) {
        const [parent, child] = field.split('.');
        setEditData({
          ...editData,
          [parent]: {
            ...(editData[parent as keyof PersonnelInfo] as object),
            [child]: value
          }
        });
      } else {
        setEditData({
          ...editData,
          [field]: value
        });
      }
    }
  };

  const displayData = editData || personnelData;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200';
      case 'On Leave': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200';
      case 'Inactive': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Personnel Information</h1>
          <p className="text-gray-600 dark:text-gray-400">View and manage your personnel profile</p>
        </div>
        {!isEditing ? (
          <button
            onClick={handleEdit}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
          >
            <Edit className="w-4 h-4" />
            Edit Profile
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md transition-colors"
            >
              <X className="w-4 h-4" />
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition-colors"
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </div>
        )}
      </div>

      {/* Profile Overview Card */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-100 dark:border-gray-700">
        <div className="flex items-start gap-6">
          <div className="relative">
            <div
              className={`w-24 h-24 rounded-full flex items-center justify-center text-white text-2xl font-bold cursor-pointer transition-all duration-200 ${
                displayData.photo ? 'bg-cover bg-center' : 'bg-[#065F46]'
              }`}
              style={displayData.photo ? { backgroundImage: `url(${displayData.photo})` } : {}}
              onClick={handlePhotoClick}
            >
              {!displayData.photo && displayData.name.charAt(0)}
            </div>
            {isEditing && (
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center border-2 border-white dark:border-gray-800 cursor-pointer hover:bg-blue-700 transition-colors">
                <Camera className="w-4 h-4 text-white" />
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{displayData.name}</h2>
              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(displayData.status)}`}>
                {displayData.status}
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-1">{displayData.position}</p>
            <p className="text-sm text-gray-500 dark:text-gray-500">{displayData.department}</p>
            <div className="flex items-center gap-4 mt-3 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-1">
                <Award className="w-4 h-4" />
                <span>{displayData.performanceRating}/5.0 Rating</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle className="w-4 h-4" />
                <span>{displayData.tasksCompleted} Tasks Completed</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personal Information */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
            <User className="w-5 h-5" />
            Personal Information
          </h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-gray-400 mt-0.5" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    value={displayData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="mt-1 w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-gray-900 dark:text-gray-100">{displayData.email}</p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-gray-400 mt-0.5" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Phone</label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={displayData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="mt-1 w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-gray-900 dark:text-gray-100">{displayData.phone}</p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Address</label>
                {isEditing ? (
                  <textarea
                    value={displayData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    className="mt-1 w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={2}
                  />
                ) : (
                  <p className="text-gray-900 dark:text-gray-100">{displayData.address}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Employment Information */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
            <Award className="w-5 h-5" />
            Employment Information
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Employee ID</label>
              <p className="text-gray-900 dark:text-gray-100 font-mono">{displayData.employeeId}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Position</label>
              <p className="text-gray-900 dark:text-gray-100">{displayData.position}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Department</label>
              <p className="text-gray-900 dark:text-gray-100">{displayData.department}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Assigned Zone</label>
              <p className="text-gray-900 dark:text-gray-100">{displayData.zone}</p>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Hire Date</label>
                <p className="text-gray-900 dark:text-gray-100">{new Date(displayData.hireDate).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skills and Certifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Skills</h3>
          <div className="flex flex-wrap gap-2">
            {displayData.skills.map((skill, index) => (
              <span
                key={index}
                className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Certifications</h3>
          <div className="space-y-2">
            {displayData.certifications.map((cert, index) => (
              <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-700 rounded-md">
                <Award className="w-4 h-4 text-green-600" />
                <span className="text-sm text-gray-900 dark:text-gray-100">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Emergency Contact */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Emergency Contact</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
            {isEditing ? (
              <input
                type="text"
                value={displayData.emergencyContact.name}
                onChange={(e) => handleInputChange('emergencyContact.name', e.target.value)}
                className="mt-1 w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ) : (
              <p className="text-gray-900 dark:text-gray-100">{displayData.emergencyContact.name}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Relationship</label>
            {isEditing ? (
              <input
                type="text"
                value={displayData.emergencyContact.relationship}
                onChange={(e) => handleInputChange('emergencyContact.relationship', e.target.value)}
                className="mt-1 w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ) : (
              <p className="text-gray-900 dark:text-gray-100">{displayData.emergencyContact.relationship}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Phone</label>
            {isEditing ? (
              <input
                type="tel"
                value={displayData.emergencyContact.phone}
                onChange={(e) => handleInputChange('emergencyContact.phone', e.target.value)}
                className="mt-1 w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ) : (
              <p className="text-gray-900 dark:text-gray-100">{displayData.emergencyContact.phone}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}