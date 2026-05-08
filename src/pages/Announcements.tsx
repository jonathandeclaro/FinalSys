import React, { useState } from 'react';
import { Bell, Plus, Megaphone, Info, AlertTriangle } from 'lucide-react';
import { announcements as initialAnnouncements } from '../data/mockData';
import { useAuth } from '../contexts/AuthContext';

interface Announcement {
  id: number;
  title: string;
  date: string;
  type: 'Urgent' | 'Normal' | 'Info';
  content: string;
  category: string;
  targetZones: string[];
  effectiveDate: string;
  expirationDate?: string;
  priority: 'Low' | 'Medium' | 'High';
}

export function Announcements() {
  const { user } = useAuth();
  const canCreateAnnouncements = user?.role === 'Super Admin' || user?.role === 'Admin';
  const [announcements, setAnnouncements] = useState<Announcement[]>(initialAnnouncements);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    type: 'Normal' as 'Urgent' | 'Normal' | 'Info',
    category: 'General',
    targetZones: [] as string[],
    effectiveDate: new Date().toISOString().split('T')[0],
    expirationDate: '',
    priority: 'Medium' as 'Low' | 'Medium' | 'High'
  });

  const categories = [
    'General',
    'Waste Collection',
    'Segregation',
    'Violations & Enforcement',
    'Education & Awareness',
    'Eco-Earnings',
    'Maintenance & Updates'
  ];

  const barangays = ['Bacong', 'Barangay I (Poblacion)', 'Barangay II (Poblacion)', 'Barangay III (Poblacion)', 'Barangay IV (Poblacion)', 'Dibalo', 'Dibayabay', 'Dibut', 'Dikapinisan', 'Dimanayat', 'Diteki', 'Ditumabo', 'L. Pimentel', 'Nonong Senior', 'Real', 'San Isidro', 'San Jose', 'Zarah'];
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Urgent':
        return (
          <AlertTriangle className="w-5 h-5 text-red-500 dark:text-red-400" />);

      case 'Normal':
        return (
          <Megaphone className="w-5 h-5 text-blue-500 dark:text-blue-400" />);

      case 'Info':
        return (
          <Info className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />);

      default:
        return <Bell className="w-5 h-5 text-gray-500 dark:text-gray-400" />;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checkbox = e.target as HTMLInputElement;
      if (name === 'targetZones') {
        setFormData(prev => ({
          ...prev,
          targetZones: checkbox.checked
            ? [...prev.targetZones, value]
            : prev.targetZones.filter(zone => zone !== value)
        }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.content) {
      return;
    }

    const newAnnouncement: Announcement = {
      id: Math.max(...announcements.map(a => a.id)) + 1,
      title: formData.title,
      content: formData.content,
      type: formData.type,
      date: new Date().toISOString().split('T')[0],
      category: formData.category,
      targetZones: formData.targetZones,
      effectiveDate: formData.effectiveDate,
      expirationDate: formData.expirationDate || undefined,
      priority: formData.priority
    };

    setAnnouncements(prev => [newAnnouncement, ...prev]);

    // Reset form
    setFormData({
      title: '',
      content: '',
      type: 'Normal',
      category: 'General',
      targetZones: [],
      effectiveDate: new Date().toISOString().split('T')[0],
      expirationDate: '',
      priority: 'Medium'
    });
    setShowModal(false);
  };

  const handleCancel = () => {
    setShowModal(false);
    setFormData({
      title: '',
      content: '',
      type: 'Normal',
      category: 'General',
      targetZones: [],
      effectiveDate: new Date().toISOString().split('T')[0],
      expirationDate: '',
      priority: 'Medium'
    });
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Announcements
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {canCreateAnnouncements ? 'Broadcast messages and updates to barangay residents.' : 'View important announcements and updates from barangay officials.'}
          </p>
        </div>
        {canCreateAnnouncements && (
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center justify-center px-4 py-2 bg-[#065F46] text-white text-sm font-medium rounded-lg hover:bg-emerald-800 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Announcement
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {announcements.map((a) =>
        <div
          key={a.id}
          className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-6 hover:border-gray-300 dark:hover:border-gray-600 transition-colors duration-300">
          
            <div className="flex items-start gap-4">
              <div
              className={`p-3 rounded-lg ${a.type === 'Urgent' ? 'bg-red-50 dark:bg-red-900/20' : a.type === 'Normal' ? 'bg-blue-50 dark:bg-blue-900/20' : 'bg-emerald-50 dark:bg-emerald-900/20'}`}>
              
                {getTypeIcon(a.type)}
              </div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {a.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
                        {a.category}
                      </span>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        a.priority === 'High' ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300' :
                        a.priority === 'Medium' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300' :
                        'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
                      }`}>
                        {a.priority} Priority
                      </span>
                      {a.targetZones && a.targetZones.length > 0 && (
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          Barangays: {a.targetZones.join(', ')}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    {a.date}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-2">
                  {a.content}
                </p>
                {a.effectiveDate && (
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Effective: {a.effectiveDate}
                    {a.expirationDate && ` • Expires: ${a.expirationDate}`}
                  </p>
                )}
                {canCreateAnnouncements && (
                  <div className="mt-4 flex gap-3">
                    <button className="text-sm font-medium text-[#065F46] dark:text-emerald-400 hover:underline">
                      Edit
                    </button>
                    <button className="text-sm font-medium text-red-600 dark:text-red-400 hover:underline">
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* New Announcement Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
              Create New Announcement
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Category
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46]"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Type
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46]"
                  >
                    <option value="Normal">Normal</option>
                    <option value="Urgent">Urgent</option>
                    <option value="Info">Info</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Priority
                  </label>
                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46]"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Effective Date
                  </label>
                  <input
                    type="date"
                    name="effectiveDate"
                    value={formData.effectiveDate}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Target Zones
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {barangays.map(barangay => (
                    <label key={barangay} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        name="targetZones"
                        value={barangay}
                        checked={formData.targetZones.includes(barangay)}
                        onChange={handleInputChange}
                        className="rounded border-gray-300 dark:border-gray-600 text-[#065F46] focus:ring-[#065F46]"
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300">{barangay}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Content *
                </label>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  rows={5}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46]"
                  placeholder="Enter announcement details..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Expiration Date (Optional)
                </label>
                <input
                  type="date"
                  name="expirationDate"
                  value={formData.expirationDate}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46]"
                />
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
                  Create Announcement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>);

}