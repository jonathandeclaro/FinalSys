import React, { useState, useEffect } from 'react';
import { Search, X, Users, Check, AlertTriangle } from 'lucide-react';
import { personnel } from '../data/mockData';

interface PersonnelMember {
  id: string;
  name: string;
  role: string;
  zone: string;
  status: string;
  tasks: number;
}

interface AssignPersonnelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAssign: (selectedPersonnel: string[]) => void;
}

export function AssignPersonnelModal({
  isOpen,
  onClose,
  onAssign
}: AssignPersonnelModalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPersonnel, setSelectedPersonnel] = useState<string[]>([]);
  const [filteredPersonnel, setFilteredPersonnel] = useState<PersonnelMember[]>(personnel);
  const [showConfirmation, setShowConfirmation] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSearchTerm('');
      setSelectedPersonnel([]);
      setFilteredPersonnel(personnel.filter(p => p.status === 'Active'));
      setShowConfirmation(false);
    }
  }, [isOpen]);

  useEffect(() => {
    const filtered = personnel.filter(p =>
      p.status === 'Active' &&
      (p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
       p.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
       p.zone.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    setFilteredPersonnel(filtered);
  }, [searchTerm]);

  const handlePersonnelToggle = (personnelId: string) => {
    setSelectedPersonnel(prev =>
      prev.includes(personnelId)
        ? prev.filter(id => id !== personnelId)
        : [...prev, personnelId]
    );
  };

  const handleAssign = () => {
    if (selectedPersonnel.length > 0) {
      setShowConfirmation(true);
    }
  };

  const handleConfirmAssign = () => {
    onAssign(selectedPersonnel);
    setShowConfirmation(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999] p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <Users className="w-6 h-6 text-[#065F46]" />
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Assign Personnel
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Select personnel to handle this collection request
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search personnel by name, role, or barangay..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46]"
            />
          </div>
        </div>

        {/* Personnel List */}
        <div className="flex-1 overflow-y-auto max-h-96">
          {filteredPersonnel.length === 0 ? (
            <div className="p-6 text-center text-gray-500 dark:text-gray-400">
              No active personnel found matching your search.
            </div>
          ) : (
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredPersonnel.map((person) => {
                const isSelected = selectedPersonnel.includes(person.id);
                return (
                  <div
                    key={person.id}
                    onClick={() => handlePersonnelToggle(person.id)}
                    className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer transition-colors ${
                      isSelected ? 'bg-[#065F46]/5 border-l-4 border-l-[#065F46]' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-medium ${
                          person.role === 'Collector' ? 'bg-blue-500' :
                          person.role === 'Tanod' ? 'bg-green-500' :
                          person.role === 'Tanod / Driver' ? 'bg-purple-500' : 'bg-gray-500'
                        }`}>
                          {person.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-white">
                            {person.name}
                          </h4>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {person.role} • {person.zone}
                          </p>
                          <p className="text-xs text-gray-400 dark:text-gray-500">
                            {person.tasks} tasks this month
                          </p>
                        </div>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        isSelected
                          ? 'bg-[#065F46] border-[#065F46]'
                          : 'border-gray-300 dark:border-gray-600'
                      }`}>
                        {isSelected && <Check className="w-4 h-4 text-white" />}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            {selectedPersonnel.length} personnel selected
          </div>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleAssign}
              disabled={selectedPersonnel.length === 0}
              className="px-4 py-2 bg-[#065F46] text-white rounded-lg hover:bg-emerald-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              Assign Personnel
            </button>
          </div>
        </div>

        {/* Confirmation Dialog */}
        {showConfirmation && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[10000] p-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full shadow-xl border border-gray-200 dark:border-gray-700">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Confirm Personnel Assignment
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Are you sure you want to assign these personnel?
                    </p>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                    Selected Personnel ({selectedPersonnel.length}):
                  </h4>
                  <div className="space-y-2 max-h-32 overflow-y-auto">
                    {selectedPersonnel.map((personnelId) => {
                      const person = personnel.find(p => p.id === personnelId);
                      return person ? (
                        <div key={personnelId} className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-medium ${
                            person.role === 'Collector' ? 'bg-blue-500' :
                            person.role === 'Tanod' ? 'bg-green-500' :
                            person.role === 'Tanod / Driver' ? 'bg-purple-500' : 'bg-gray-500'
                          }`}>
                            {person.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                              {person.name}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {person.role} • {person.zone}
                            </p>
                          </div>
                        </div>
                      ) : null;
                    })}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowConfirmation(false)}
                    className="flex-1 px-4 py-2 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmAssign}
                    className="flex-1 px-4 py-2 bg-[#065F46] text-white rounded-lg hover:bg-emerald-700 transition-colors"
                  >
                    Confirm Assignment
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}