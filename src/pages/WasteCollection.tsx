import React, { useState } from 'react';
import {
  Truck,
  Search,
  Save,
  CheckCircle,
  AlertCircle,
  Home,
  Recycle,
  Package,
  AlertTriangle
} from 'lucide-react';
import { motion } from 'framer-motion';
import { households } from '../data/mockData';

interface WasteRecord {
  householdId: string;
  householdName: string;
  date: string;
  biodegradable: number;
  recyclable: number;
  residual: number;
  specialHazardous: number;
  notes?: string;
}

export function WasteCollection() {
  const [selectedHousehold, setSelectedHousehold] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [collectionData, setCollectionData] = useState({
    biodegradable: '',
    recyclable: '',
    residual: '',
    specialHazardous: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [error, setError] = useState('');

  // Mock collected records - in a real app, this would come from an API
  const [collectedRecords, setCollectedRecords] = useState<WasteRecord[]>([
    {
      householdId: 'HH-001',
      householdName: 'Juan Dela Cruz',
      date: '2026-05-02',
      biodegradable: 5.5,
      recyclable: 3.2,
      residual: 1.8,
      specialHazardous: 0,
      notes: 'Regular collection'
    },
    {
      householdId: 'HH-002',
      householdName: 'Maria Santos',
      date: '2026-05-02',
      biodegradable: 7.2,
      recyclable: 4.1,
      residual: 2.3,
      specialHazardous: 0.5,
      notes: 'Medical waste included'
    }
  ]);

  const filteredHouseholds = households.filter((hh) => {
    const matchesSearch =
      hh.head.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hh.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const selectedHouseholdData = households.find(hh => hh.id === selectedHousehold);

  const handleInputChange = (field: string, value: string) => {
    setCollectionData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotal = () => {
    const bio = parseFloat(collectionData.biodegradable) || 0;
    const rec = parseFloat(collectionData.recyclable) || 0;
    const res = parseFloat(collectionData.residual) || 0;
    const spec = parseFloat(collectionData.specialHazardous) || 0;
    return (bio + rec + res + spec).toFixed(1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedHousehold) {
      setError('Please select a household');
      return;
    }

    const bio = parseFloat(collectionData.biodegradable) || 0;
    const rec = parseFloat(collectionData.recyclable) || 0;
    const res = parseFloat(collectionData.residual) || 0;
    const spec = parseFloat(collectionData.specialHazardous) || 0;

    if (bio + rec + res + spec === 0) {
      setError('Please enter at least one waste amount');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      // Mock API call - in a real app, this would save to a database
      const newRecord: WasteRecord = {
        householdId: selectedHousehold,
        householdName: selectedHouseholdData?.head || 'Unknown',
        date: new Date().toISOString().split('T')[0],
        biodegradable: bio,
        recyclable: rec,
        residual: res,
        specialHazardous: spec,
        notes: collectionData.notes || undefined
      };

      setCollectedRecords(prev => [newRecord, ...prev]);
      setSubmitSuccess(true);

      // Reset form
      setCollectionData({
        biodegradable: '',
        recyclable: '',
        residual: '',
        specialHazardous: '',
        notes: ''
      });
      setSelectedHousehold('');

      // Reset success message after 3 seconds
      setTimeout(() => setSubmitSuccess(false), 3000);
    } catch (err) {
      setError('Failed to save collection record. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const wasteTypes = [
    {
      key: 'biodegradable',
      label: 'Biodegradable',
      icon: Recycle,
      color: 'bg-green-100 text-green-800 border-green-200',
      placeholder: 'e.g., 5.5 kg'
    },
    {
      key: 'recyclable',
      label: 'Recyclable',
      icon: Package,
      color: 'bg-blue-100 text-blue-800 border-blue-200',
      placeholder: 'e.g., 3.2 kg'
    },
    {
      key: 'residual',
      label: 'Residual',
      icon: Home,
      color: 'bg-orange-100 text-orange-800 border-orange-200',
      placeholder: 'e.g., 1.8 kg'
    },
    {
      key: 'specialHazardous',
      label: 'Special/Hazardous',
      icon: AlertTriangle,
      color: 'bg-red-100 text-red-800 border-red-200',
      placeholder: 'e.g., 0.5 kg'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Waste Collection Recording
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Record waste collection amounts for each household pickup
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Collection Form */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-[#065F46]/10 rounded-lg">
                  <Truck className="w-5 h-5 text-[#065F46]" />
                </div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Record Collection
                </h2>
              </div>

              {submitSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg flex items-center gap-3 text-green-600 dark:text-green-400"
                >
                  <CheckCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">
                    Collection record saved successfully!
                  </span>
                </motion.div>
              )}

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg flex items-center gap-3 text-red-600 dark:text-red-400"
                >
                  <AlertCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">{error}</span>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Household Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Select Household *
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
                    <input
                      type="text"
                      placeholder="Search household by ID or name..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46] mb-2"
                    />
                  </div>

                  <div className="max-h-48 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg">
                    {filteredHouseholds.length > 0 ? (
                      filteredHouseholds.map((hh) => (
                        <div
                          key={hh.id}
                          onClick={() => setSelectedHousehold(hh.id)}
                          className={`p-3 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                            selectedHousehold === hh.id ? 'bg-[#065F46]/10 border-l-4 border-[#065F46]' : ''
                          }`}
                        >
                          <div className="font-medium text-gray-900 dark:text-white">{hh.head}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {hh.id} • {hh.address} • {hh.members} members
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                        No households found
                      </div>
                    )}
                  </div>

                  {selectedHousehold && selectedHouseholdData && (
                    <div className="mt-3 p-3 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-lg">
                      <div className="text-sm font-medium text-blue-800 dark:text-blue-300">
                        Selected: {selectedHouseholdData.head}
                      </div>
                      <div className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                        {selectedHouseholdData.address}, {selectedHouseholdData.zone}
                      </div>
                    </div>
                  )}
                </div>

                {/* Waste Amounts */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Waste Collection Amounts (kg)
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {wasteTypes.map((type) => {
                      const IconComponent = type.icon;
                      return (
                        <div key={type.key} className="relative">
                          <div className="flex items-center gap-2 mb-2">
                            <div className={`p-1.5 rounded ${type.color}`}>
                              <IconComponent className="w-4 h-4" />
                            </div>
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                              {type.label}
                            </span>
                          </div>
                          <input
                            type="number"
                            step="0.1"
                            min="0"
                            value={collectionData[type.key as keyof typeof collectionData]}
                            onChange={(e) => handleInputChange(type.key, e.target.value)}
                            placeholder={type.placeholder}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46]"
                          />
                        </div>
                      );
                    })}
                  </div>

                  {/* Total Display */}
                  <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Total Weight:
                      </span>
                      <span className="text-lg font-bold text-[#065F46]">
                        {calculateTotal()} kg
                      </span>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Additional Notes
                  </label>
                  <textarea
                    value={collectionData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    placeholder="Any special observations or notes about the collection..."
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-[#065F46] hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#065F46] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      Save Collection Record
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Recent Collections */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Today's Collections
              </h3>

              {collectedRecords.length === 0 ? (
                <div className="text-center py-8">
                  <Truck className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    No collections recorded today
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {collectedRecords.slice(0, 5).map((record, index) => (
                    <div
                      key={index}
                      className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-100 dark:border-gray-600"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="text-sm font-semibold text-gray-900 dark:text-white">
                            {record.householdName}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {record.householdId}
                          </p>
                        </div>
                        <span className="text-xs text-gray-400 dark:text-gray-500">
                          {record.date}
                        </span>
                      </div>

                      <div className="space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">Biodegradable:</span>
                          <span className="font-medium text-green-600">{record.biodegradable}kg</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">Recyclable:</span>
                          <span className="font-medium text-blue-600">{record.recyclable}kg</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">Residual:</span>
                          <span className="font-medium text-orange-600">{record.residual}kg</span>
                        </div>
                        {record.specialHazardous > 0 && (
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">Special:</span>
                            <span className="font-medium text-red-600">{record.specialHazardous}kg</span>
                          </div>
                        )}
                        <div className="flex justify-between pt-1 border-t border-gray-200 dark:border-gray-600">
                          <span className="font-medium text-gray-700 dark:text-gray-300">Total:</span>
                          <span className="font-bold text-[#065F46]">
                            {(record.biodegradable + record.recyclable + record.residual + record.specialHazardous).toFixed(1)}kg
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}