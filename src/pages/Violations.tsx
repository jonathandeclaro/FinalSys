import React, { useState } from 'react';
import {
  Scale,
  Search,
  Filter,
  Plus,
  AlertOctagon,
  CheckCircle2,
  CreditCard,
  Upload,
  X,
  Eye } from
'lucide-react';
import { violations } from '../data/mockData';
import { useAuth } from '../contexts/AuthContext';

interface Violation {
  id: string;
  violator: string;
  address: string;
  type: string;
  date: string;
  fine: number;
  status: 'Paid' | 'Unpaid';
  repeat: boolean;
  proof: string | null;
}
export function Violations() {
  const { user } = useAuth();
  const [showCitationModal, setShowCitationModal] = useState(false);
  const [violationsList, setViolationsList] = useState<Violation[]>(violations);
  const [formData, setFormData] = useState({
    violator: '',
    address: '',
    type: 'Open Burning',
    fine: 0
  });

  const [dropdownState, setDropdownState] = useState({
    isOpen: false,
    searchTerm: '',
    highlightedIndex: -1,
    shouldOpenUpward: false
  });

  const barangayOptions = [
    'Bacong',
    'Barangay I (Poblacion)',
    'Barangay II (Poblacion)',
    'Barangay III (Poblacion)',
    'Barangay IV (Poblacion)',
    'Dibalo',
    'Dibayabay',
    'Dibut',
    'Dikapinisan',
    'Dimanayat',
    'Diteki',
    'Ditumabo',
    'L. Pimentel',
    'Nonong Senior',
    'Real',
    'San Isidro',
    'San Jose',
    'Zarah'
  ];

  const filteredBarangays = barangayOptions.filter(barangay =>
    barangay.toLowerCase().includes(dropdownState.searchTerm.toLowerCase())
  );

  const toggleDropdown = () => {
    if (!dropdownState.isOpen) {
      // Calculate if dropdown should open upward
      const modalElement = document.querySelector('[data-modal="citation"]');
      const selectElement = document.querySelector('[data-dropdown="trigger"]');
      if (modalElement && selectElement) {
        const modalRect = modalElement.getBoundingClientRect();
        const selectRect = selectElement.getBoundingClientRect();
        const dropdownHeight = 220; // max height
        const spaceBelow = modalRect.bottom - selectRect.bottom;
        const spaceAbove = selectRect.top - modalRect.top;
        const shouldOpenUpward = spaceBelow < dropdownHeight && spaceAbove > spaceBelow;
        setDropdownState(prev => ({ ...prev, isOpen: true, shouldOpenUpward, highlightedIndex: -1 }));
      }
    } else {
      setDropdownState({ isOpen: false, searchTerm: '', highlightedIndex: -1, shouldOpenUpward: false });
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchTerm = e.target.value;
    setDropdownState(prev => ({ ...prev, searchTerm, highlightedIndex: -1 }));
  };

  const selectBarangay = (barangay: string) => {
    setFormData({ ...formData, address: barangay });
    setDropdownState({ isOpen: false, searchTerm: '', highlightedIndex: -1, shouldOpenUpward: false });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!dropdownState.isOpen) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setDropdownState(prev => ({
          ...prev,
          highlightedIndex: prev.highlightedIndex < filteredBarangays.length - 1 ? prev.highlightedIndex + 1 : 0
        }));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setDropdownState(prev => ({
          ...prev,
          highlightedIndex: prev.highlightedIndex > 0 ? prev.highlightedIndex - 1 : filteredBarangays.length - 1
        }));
        break;
      case 'Enter':
        e.preventDefault();
        if (dropdownState.highlightedIndex >= 0 && filteredBarangays[dropdownState.highlightedIndex]) {
          selectBarangay(filteredBarangays[dropdownState.highlightedIndex]);
        }
        break;
      case 'Escape':
        e.preventDefault();
        setDropdownState({ isOpen: false, searchTerm: '', highlightedIndex: -1, shouldOpenUpward: false });
        break;
    }
  };

  const handleOutsideClick = React.useCallback((e: MouseEvent) => {
    if (dropdownState.isOpen) {
      const target = e.target as Element;
      if (!target.closest('[data-dropdown]')) {
        setDropdownState({ isOpen: false, searchTerm: '', highlightedIndex: -1, shouldOpenUpward: false });
      }
    }
  }, [dropdownState.isOpen]);

  React.useEffect(() => {
    if (dropdownState.isOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
      return () => document.removeEventListener('mousedown', handleOutsideClick);
    }
  }, [dropdownState.isOpen, handleOutsideClick]);

  const [searchQuery, setSearchQuery] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedViolationId, setSelectedViolationId] = useState<string | null>(null);
  const [paymentProof, setPaymentProof] = useState<File | null>(null);
  const [showProofModal, setShowProofModal] = useState(false);
  const [viewingViolation, setViewingViolation] = useState<Violation | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.violator.trim() || formData.fine <= 0) return;

    const newViolation = {
      id: `V-${String(violationsList.length + 1).padStart(3, '0')}`,
      violator: formData.violator.trim(),
      address: `${formData.address.trim()}, San Luis, Aurora`,
      type: formData.type,
      date: new Date().toISOString().split('T')[0],
      fine: formData.fine,
      status: 'Unpaid' as const,
      repeat: false
    };

    setViolationsList([...violationsList, newViolation]);
    setFormData({ violator: '', address: '', type: 'Open Burning', fine: 0 });
    setShowCitationModal(false);
  };

  const openPaymentModal = (id: string) => {
    setSelectedViolationId(id);
    setPaymentProof(null);
    setShowPaymentModal(true);
  };

  const handlePaymentConfirmation = () => {
    if (!selectedViolationId || !paymentProof) return;

    const reader = new FileReader();
    reader.onload = () => {
      const proofDataUrl = reader.result as string;
      setViolationsList(violationsList.map(v =>
        v.id === selectedViolationId
          ? {
              ...v,
              status: v.status === 'Paid' ? 'Unpaid' : 'Paid' as const,
              proof: v.status === 'Paid' ? null : proofDataUrl
            }
          : v
      ));

      setShowPaymentModal(false);
      setSelectedViolationId(null);
      setPaymentProof(null);
    };
    reader.readAsDataURL(paymentProof);
  };

  const handleViewProof = (violation: Violation) => {
    setViewingViolation(violation);
    setShowProofModal(true);
  };

  const canModifyPaymentStatus = user?.role === 'Super Admin' || user?.role === 'Admin';

  const filteredViolations = violationsList.filter(v =>
    v.violator.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Violations & Penalties
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Manage citations, fines, and track repeat offenders.
          </p>
        </div>
        <button
          onClick={() => setShowCitationModal(true)}
          className="inline-flex items-center justify-center px-4 py-2 bg-[#065F46] text-white text-sm font-medium rounded-lg hover:bg-emerald-800 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4 mr-2" />
          Issue Citation
        </button>
      </div>

      {/* System Information */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-6 transition-colors duration-300">
        <div className="flex items-start gap-4">
          <div className="p-2 bg-[#065F46]/10 dark:bg-emerald-900/20 rounded-lg">
            <Scale className="w-6 h-6 text-[#065F46] dark:text-emerald-400" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              About the Violation Management System
            </h2>
            <div className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
              <p>
                This system helps maintain environmental compliance by tracking waste management violations and ensuring proper enforcement of local ordinances.
              </p>
              <p>
                <strong>Key Features:</strong>
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Automated citation issuance with unique tracking IDs</li>
                <li>Real-time payment status monitoring</li>
                <li>Repeat offender tracking for escalated penalties</li>
                <li>Integration with collection schedules and compliance reports</li>
                <li>Support for multiple violation types with predefined fine amounts</li>
              </ul>
              <p>
                <strong>Common Violations:</strong> Open burning (₱500), Improper segregation (₱300), Littering (₱200), Illegal dumping (₱1,000).
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden transition-colors duration-300">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/50 dark:bg-gray-800/50">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
              <input
                type="text"
                placeholder="Search violator name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46] outline-none transition-all"
              />

            </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Filter className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            <select className="border border-gray-300 dark:border-gray-600 rounded-lg text-sm py-2 pl-3 pr-8 focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46] outline-none appearance-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
              <option>All Statuses</option>
              <option>Unpaid</option>
              <option>Paid</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-gray-50 dark:bg-gray-700/50 text-gray-600 dark:text-gray-300 font-medium border-b border-gray-200 dark:border-gray-700">
              <tr>
                <th className="px-6 py-3">Citation ID</th>
                <th className="px-6 py-3">Violator Name</th>
                <th className="px-6 py-3">Address</th>
                <th className="px-6 py-3">Violation Type</th>
                <th className="px-6 py-3">Date Issued</th>
                <th className="px-6 py-3">Fine Amount</th>
                <th className="px-6 py-3">Payment Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredViolations.map((v) =>
              <tr
                key={v.id}
                className={`hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${v.repeat ? 'bg-red-50/30 dark:bg-red-900/10' : ''}`}>
                
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                    {v.id}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900 dark:text-white">
                        {v.violator}
                      </span>
                      {v.repeat &&
                    <span
                      title="Repeat Offender"
                      className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400">

                        <AlertOctagon className="w-3 h-3" />
                      </span>
                    }
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                    {v.address}
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                    {v.type}
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                    {v.date}
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                    ₱{v.fine.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    {v.status === 'Paid' ?
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50">
                        <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Paid
                      </span> :

                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400 border border-red-200 dark:border-red-800/50">
                        <AlertOctagon className="w-3.5 h-3.5 mr-1" /> Unpaid
                      </span>
                  }
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button
                      onClick={() => handleViewProof(v)}
                      className="text-[#065F46] dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 font-medium text-sm hover:underline"
                    >
                      View
                    </button>
                    {canModifyPaymentStatus && (
                      <button
                        onClick={() => openPaymentModal(v.id)}
                        className="inline-flex items-center px-2 py-1 text-xs font-medium text-white bg-[#065F46] hover:bg-emerald-800 rounded-md transition-colors"
                        title={`Mark as ${v.status === 'Paid' ? 'Unpaid' : 'Paid'}`}
                      >
                        <CreditCard className="w-3 h-3 mr-1" />
                        {v.status === 'Paid' ? 'Unpay' : 'Pay'}
                      </button>
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Issue Citation Modal */}
      {showCitationModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center z-50 pt-20">
          <div data-modal="citation" className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md mx-4 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Issue Citation
              </h3>
              <button
                onClick={() => setShowCitationModal(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <AlertOctagon className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Violator Name
                </label>
                <input
                  type="text"
                  placeholder="Enter violator's full name"
                  value={formData.violator}
                  onChange={(e) => setFormData({ ...formData, violator: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46] outline-none"
                />
              </div>

              <div className="relative" data-dropdown>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Violator Address
                </label>
                <div
                  data-dropdown="trigger"
                  onClick={toggleDropdown}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46] outline-none cursor-pointer flex items-center justify-between"
                >
                  <span className={formData.address ? 'text-gray-900 dark:text-white' : 'text-gray-400 dark:text-gray-500'}>
                    {formData.address || 'Select Barangay'}
                  </span>
                  <svg
                    className={`w-4 h-4 text-gray-400 transition-transform ${dropdownState.isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>

                {dropdownState.isOpen && (
                  <div
                    className={`absolute left-0 right-0 z-50 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg ${
                      dropdownState.shouldOpenUpward ? 'bottom-full mb-1' : 'top-full mt-1'
                    }`}
                  >
                    <div className="p-2 border-b border-gray-200 dark:border-gray-700">
                      <input
                        type="text"
                        placeholder="Search barangays..."
                        value={dropdownState.searchTerm}
                        onChange={handleSearchChange}
                        onKeyDown={handleKeyDown}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46] outline-none"
                        autoFocus
                      />
                    </div>

                    <div className="max-h-60 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent">
                      {filteredBarangays.length > 0 ? (
                        filteredBarangays.map((barangay, index) => (
                          <div
                            key={barangay}
                            onClick={() => selectBarangay(barangay)}
                            className={`px-3 py-2 cursor-pointer transition-colors ${
                              index === dropdownState.highlightedIndex
                                ? 'bg-[#065F46]/10 dark:bg-emerald-900/20 text-[#065F46] dark:text-emerald-400'
                                : 'hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white'
                            }`}
                          >
                            {barangay}
                          </div>
                        ))
                      ) : (
                        <div className="px-3 py-4 text-center text-gray-500 dark:text-gray-400 text-sm">
                          No barangay found
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Violation Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46] outline-none"
                >
                  <option>Open Burning</option>
                  <option>Improper Segregation</option>
                  <option>Littering</option>
                  <option>Illegal Dumping</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Fine Amount (₱)
                </label>
                <input
                  type="number"
                  placeholder="Enter fine amount"
                  value={formData.fine || ''}
                  onChange={(e) => setFormData({ ...formData, fine: parseInt(e.target.value) || 0 })}
                  min="1"
                  required
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46] outline-none"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCitationModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-[#065F46] text-white rounded-lg hover:bg-emerald-800 transition-colors"
                >
                  Issue Citation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Payment Confirmation Modal */}
      {showPaymentModal && selectedViolationId && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md mx-4 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Payment Confirmation
              </h3>
              <button
                onClick={() => setShowPaymentModal(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Upload proof of payment to {violationsList.find(v => v.id === selectedViolationId)?.status === 'Paid' ? 'mark as unpaid' : 'mark as paid'}.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Payment Proof Image
                </label>
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4 text-center">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setPaymentProof(e.target.files?.[0] || null)}
                    className="hidden"
                    id="payment-proof"
                  />
                  <label
                    htmlFor="payment-proof"
                    className="cursor-pointer flex flex-col items-center"
                  >
                    <Upload className="w-8 h-8 text-gray-400 dark:text-gray-500 mb-2" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {paymentProof ? paymentProof.name : 'Click to upload image'}
                    </span>
                  </label>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowPaymentModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePaymentConfirmation}
                  disabled={!paymentProof}
                  className="flex-1 px-4 py-2 bg-[#065F46] text-white rounded-lg hover:bg-emerald-800 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                >
                  Confirm {violationsList.find(v => v.id === selectedViolationId)?.status === 'Paid' ? 'Unpayment' : 'Payment'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Proof View Modal */}
      {showProofModal && viewingViolation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-2xl mx-4 border border-gray-200 dark:border-gray-700 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Violation Details - {viewingViolation.id}
              </h3>
              <button
                onClick={() => setShowProofModal(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">Violator:</span>
                  <p className="text-gray-900 dark:text-white">{viewingViolation.violator}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">Address:</span>
                  <p className="text-gray-900 dark:text-white">{viewingViolation.address}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">Violation Type:</span>
                  <p className="text-gray-900 dark:text-white">{viewingViolation.type}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">Date:</span>
                  <p className="text-gray-900 dark:text-white">{viewingViolation.date}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">Fine Amount:</span>
                  <p className="text-gray-900 dark:text-white">₱{viewingViolation.fine.toLocaleString()}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">Status:</span>
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                    viewingViolation.status === 'Paid'
                      ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-400'
                      : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
                  }`}>
                    {viewingViolation.status === 'Paid' ? <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> : <AlertOctagon className="w-3.5 h-3.5 mr-1" />}
                    {viewingViolation.status}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">Repeat Offender:</span>
                  <p className="text-gray-900 dark:text-white">{viewingViolation.repeat ? 'Yes' : 'No'}</p>
                </div>
              </div>

              {viewingViolation.proof ? (
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Payment Proof:</h4>
                  <div className="border border-gray-200 dark:border-gray-600 rounded-lg overflow-hidden">
                    <img
                      src={viewingViolation.proof}
                      alt="Payment proof"
                      className="w-full h-auto max-h-96 object-contain"
                    />
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  <Eye className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No payment proof available</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>);

}