import React, { useState } from 'react';
import {
  AlertTriangle,
  MapPin,
  Clock,
  CheckCircle2,
  Image as ImageIcon,
  Filter,
  Plus,
  X,
  Map } from
'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import { LatLngTuple, Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { dumpingReports as initialDumpingReports } from '../data/mockData';

// Fix for default markers in Leaflet
delete (Icon.Default.prototype as any)._getIconUrl;
Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Function to create waste type specific marker icons
const createWasteIcon = (color: string) => {
  const icon = new Icon({
    iconUrl: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="16" cy="16" r="14" fill="${color}" stroke="white" stroke-width="3"/>
        <path d="M16 8v8m0 0v8m0-8h8m-8 0H8" stroke="white" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `),
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
  });
  // Store the color for legend access
  (icon as any).wasteColor = color;
  return icon;
};

// Waste type specific icons
const wasteIcons = {
  'Biodegradable': createWasteIcon('#10B981'), // Green
  'Recyclable': createWasteIcon('#3B82F6'), // Blue
  'Residual': createWasteIcon('#F59E0B'), // Orange
  'Special/Hazardous': createWasteIcon('#EF4444'), // Red
};

// Function to map old waste types to standard types for icon display
const mapWasteTypeToIcon = (type: string): string => {
  switch (type) {
    case 'Biodegradable':
      return 'Biodegradable';
    case 'Recyclable':
      return 'Recyclable';
    case 'Residual':
      return 'Residual';
    case 'Hazardous/Medical':
    case 'Special/Hazardous':
      return 'Special/Hazardous';
    case 'Mixed Waste':
      return 'Biodegradable'; // Default to biodegradable for mixed
    case 'Construction Debris':
      return 'Residual'; // Construction debris is typically residual
    default:
      return 'Biodegradable';
  }
};

// Component to handle map clicks for location selection
function LocationSelector({ onLocationSelect, selectedLocation, wasteType }: {
  onLocationSelect: (position: LatLngTuple) => void;
  selectedLocation: LatLngTuple | null;
  wasteType: string;
}) {
  useMapEvents({
    click: (e) => {
      onLocationSelect([e.latlng.lat, e.latlng.lng]);
    },
  });
  return selectedLocation ? (
    <Marker position={selectedLocation} icon={wasteIcons[mapWasteTypeToIcon(wasteType)]} />
  ) : null;
}

interface IncidentFormData {
  location: string;
  coordinates?: LatLngTuple;
  reporter: string;
  type: string;
  date: string;
  image?: string;
}

interface AddIncidentFormProps {
  onSubmit: (data: Omit<IncidentFormData, 'id' | 'status'>) => void;
  onCancel: () => void;
}

function AddIncidentForm({ onSubmit, onCancel }: AddIncidentFormProps) {
  const [formData, setFormData] = useState<IncidentFormData>({
    location: '',
    reporter: '',
    type: 'Biodegradable',
    date: new Date().toISOString().split('T')[0],
    image: undefined
  });
  const [selectedCoordinates, setSelectedCoordinates] = useState<LatLngTuple | null>(null);
  const [useMapLocation, setUseMapLocation] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingIncident, setPendingIncident] = useState<Omit<IncidentFormData, 'id' | 'status'> | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setFormData({ ...formData, image: event.target?.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.location.trim() || !formData.reporter.trim()) {
      return;
    }
    const incidentData = {
      location: formData.location.trim(),
      coordinates: selectedCoordinates || undefined,
      reporter: formData.reporter.trim(),
      type: formData.type,
      date: formData.date,
      image: formData.image
    };
    setPendingIncident(incidentData);
    setShowConfirmModal(true);
  };

  const wasteTypes = [
    'Biodegradable',
    'Recyclable',
    'Residual',
    'Special/Hazardous'
  ];

  const handleLocationSelect = (coordinates: LatLngTuple) => {
    setSelectedCoordinates(coordinates);
    const locationText = `${coordinates[0].toFixed(6)}, ${coordinates[1].toFixed(6)}`;
    setFormData({
      ...formData,
      location: formData.location || `Coordinates: ${locationText}`,
      coordinates
    });
  };

  return (
    <>
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <div className="flex items-center justify-between mb-1">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Location *
          </label>
          <button
            type="button"
            onClick={() => setUseMapLocation(!useMapLocation)}
            className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-md transition-colors ${
              useMapLocation
                ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            <Map className="w-3 h-3" />
            {useMapLocation ? 'Using Map' : 'Pin on Map'}
          </button>
        </div>

        {useMapLocation ? (
          <div className="space-y-3">
            <div className="h-48 w-full rounded-lg overflow-hidden border border-gray-300 dark:border-gray-600">
              <MapContainer
                center={[15.7167, 121.5167]}
                zoom={13}
                style={{ height: '100%', width: '100%' }}
                className="leaflet-container"
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />
                <LocationSelector
                  onLocationSelect={handleLocationSelect}
                  selectedLocation={selectedCoordinates}
                  wasteType={formData.type}
                />
              </MapContainer>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Click on the map to pin the incident location
            </p>
          </div>
        ) : null}

        <input
          type="text"
          value={formData.location}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
          placeholder={useMapLocation ? "Describe the location or leave as coordinates" : "e.g., Sitio Kawayan, near Creek"}
          required
        />
        {selectedCoordinates && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            📍 Pinned at: {selectedCoordinates[0].toFixed(6)}, {selectedCoordinates[1].toFixed(6)}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Reported By *
        </label>
        <input
          type="text"
          value={formData.reporter}
          onChange={(e) => setFormData({ ...formData, reporter: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
          placeholder="e.g., Anonymous or Juan Dela Cruz"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Waste Type
        </label>
        <select
          value={formData.type}
          onChange={(e) => setFormData({ ...formData, type: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
        >
          {wasteTypes.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Date Reported
        </label>
        <input
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Photo Evidence (Optional)
        </label>
        <div className="space-y-3">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-red-50 file:text-red-700 hover:file:bg-red-100"
          />
          {formData.image && (
            <div className="relative">
              <img
                src={formData.image}
                alt="Preview"
                className="w-full h-32 object-cover rounded-lg border border-gray-200 dark:border-gray-600"
              />
              <button
                type="button"
                onClick={() => setFormData({ ...formData, image: undefined })}
                className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded-full hover:bg-red-700 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-lg transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
        >
          Log Incident
        </button>
      </div>
    </form>

    {/* Confirmation Modal */}
    {showConfirmModal && pendingIncident && (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-[1000] flex items-center justify-center p-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-4 sm:p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto relative z-[1001]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Confirm Incident Details
            </h3>
            <button
              onClick={() => setShowConfirmModal(false)}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4 mb-6">
            <div>
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Location:</span>
              <p className="text-gray-900 dark:text-white font-medium">{pendingIncident.location}</p>
            </div>

            {pendingIncident.coordinates && (
              <div>
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Coordinates:</span>
                <p className="text-gray-900 dark:text-white font-mono text-sm">
                  {pendingIncident.coordinates[0].toFixed(6)}, {pendingIncident.coordinates[1].toFixed(6)}
                </p>
              </div>
            )}

            <div>
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Reported By:</span>
              <p className="text-gray-900 dark:text-white font-medium">{pendingIncident.reporter}</p>
            </div>

            <div>
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Waste Type:</span>
              <p className="text-gray-900 dark:text-white font-medium">{pendingIncident.type}</p>
            </div>

            <div>
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Date Reported:</span>
              <p className="text-gray-900 dark:text-white font-medium">{pendingIncident.date}</p>
            </div>

            {pendingIncident.image && (
              <div>
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400 block mb-2">Photo Evidence:</span>
                <img
                  src={pendingIncident.image}
                  alt="Incident evidence"
                  className="w-full h-32 object-cover rounded-lg border border-gray-200 dark:border-gray-600"
                />
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:justify-end">
            <button
              onClick={() => setShowConfirmModal(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-lg transition-colors order-2 sm:order-1"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                if (pendingIncident) {
                  onSubmit(pendingIncident);
                  setShowConfirmModal(false);
                  setPendingIncident(null);
                }
              }}
              className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors order-1 sm:order-2"
            >
              Confirm & Log Incident
            </button>
          </div>
        </div>
      </div>
    )}
    </>
  );
}

export function IllegalDumping() {
  const [reports, setReports] = useState(initialDumpingReports);
  const [filter, setFilter] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const filteredReports =
  filter === 'All' ?
  reports :
  reports.filter((r) => r.status === filter);
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800/50';
      case 'Under Investigation':
        return 'bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-400 border-amber-200 dark:border-amber-800/50';
      case 'Resolved':
        return 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/50';
      default:
        return 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-700';
    }
  };
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Pending':
        return <AlertTriangle className="w-4 h-4 mr-1.5" />;
      case 'Under Investigation':
        return <Clock className="w-4 h-4 mr-1.5" />;
      case 'Resolved':
        return <CheckCircle2 className="w-4 h-4 mr-1.5" />;
      default:
        return null;
    }
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Illegal Dumping Reports
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Track, investigate, and resolve citizen reports of illegal dumping.
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center justify-center px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors shadow-sm">
          <Plus className="w-4 h-4 mr-2" />
          Log New Incident
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-colors duration-300">
          <div className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
            Total Reports
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {reports.length}
          </div>
        </div>
        <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-xl border border-red-100 dark:border-red-800/50 shadow-sm transition-colors duration-300">
          <div className="text-sm font-medium text-red-600 dark:text-red-400 mb-1">
            Pending
          </div>
          <div className="text-2xl font-bold text-red-700 dark:text-red-500">
            {reports.filter((r) => r.status === 'Pending').length}
          </div>
        </div>
        <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-xl border border-amber-100 dark:border-amber-800/50 shadow-sm transition-colors duration-300">
          <div className="text-sm font-medium text-amber-600 dark:text-amber-400 mb-1">
            Investigating
          </div>
          <div className="text-2xl font-bold text-amber-700 dark:text-amber-500">
            {
            reports.filter((r) => r.status === 'Under Investigation').
            length
            }
          </div>
        </div>
        <div className="bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-xl border border-emerald-100 dark:border-emerald-800/50 shadow-sm transition-colors duration-300">
          <div className="text-sm font-medium text-emerald-600 dark:text-emerald-400 mb-1">
            Resolved
          </div>
          <div className="text-2xl font-bold text-emerald-700 dark:text-emerald-500">
            {reports.filter((r) => r.status === 'Resolved').length}
          </div>
        </div>
      </div>

      {/* Map View */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden transition-colors duration-300">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="font-semibold text-gray-900 dark:text-white">
            Incident Map
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            View all reported incidents on the map with color-coded markers by waste type.
          </p>
        </div>
        <div className="h-96 w-full">
          <MapContainer
            center={[15.7167, 121.5167]}
            zoom={12}
            style={{ height: '100%', width: '100%' }}
            className="leaflet-container"
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            {filteredReports
              .filter(report => report.coordinates)
              .map((report) => (
                <Marker
                  key={report.id}
                  position={report.coordinates!}
                  icon={wasteIcons[mapWasteTypeToIcon(report.type)]}
                >
                  <Popup>
                    <div className="p-2 max-w-xs">
                      <h4 className="font-semibold text-gray-900">{report.location}</h4>
                      <p className="text-sm text-gray-600 mb-1">Type: {report.type}</p>
                      <p className="text-sm text-gray-600 mb-1">Status: {report.status}</p>
                      <p className="text-sm text-gray-600 mb-1">Reported by: {report.reporter}</p>
                      <p className="text-xs text-gray-500">Date: {report.date}</p>
                      {report.coordinates && (
                        <p className="text-xs text-gray-500 mt-1">
                          {report.coordinates[0].toFixed(6)}, {report.coordinates[1].toFixed(6)}
                        </p>
                      )}
                    </div>
                  </Popup>
                </Marker>
              ))}
          </MapContainer>
        </div>

        {/* Legend */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
          <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Waste Type Legend</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {Object.entries(wasteIcons).map(([type, icon]) => {
              const color = (icon as any).wasteColor || '#666';
              return (
                <div key={type} className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                    style={{ backgroundColor: color }}
                  ></div>
                  <span className="text-xs text-gray-600 dark:text-gray-400">{type}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden transition-colors duration-300">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center bg-gray-50/50 dark:bg-gray-800/50">
          <h2 className="font-semibold text-gray-900 dark:text-white">
            Incident Log
          </h2>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-gray-300 dark:border-gray-600 rounded-lg text-sm py-1.5 pl-3 pr-8 focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46] outline-none appearance-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
              
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Under Investigation">Under Investigation</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        </div>

        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {filteredReports.map((report) =>
          <div
            key={report.id}
            className="p-4 sm:p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors flex flex-col lg:flex-row gap-6">
            
              {/* Image Section */}
              <div className="w-full lg:w-48 h-32 bg-gray-100 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 flex flex-col items-center justify-center text-gray-400 dark:text-gray-500 shrink-0 overflow-hidden">
                {report.image ? (
                  <img
                    src={report.image}
                    alt="Incident evidence"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <ImageIcon className="w-8 h-8 mb-2 opacity-50" />
                    <span className="text-xs font-medium">No Photo Provided</span>
                  </>
                )}
              </div>

              {/* Details */}
              <div className="flex-1 space-y-3">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-gray-500 dark:text-gray-400">
                        {report.id}
                      </span>
                      <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(report.status)}`}>
                      
                        {getStatusIcon(report.status)}
                        {report.status}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-gray-400 dark:text-gray-500" />
                      {report.location}
                    </h3>
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 text-left sm:text-right">
                    Reported on
                    <br />
                    <span className="font-medium text-gray-900 dark:text-white">
                      {report.date}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500 dark:text-gray-400 block mb-0.5">
                      Waste Type
                    </span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {report.type}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500 dark:text-gray-400 block mb-0.5">
                      Reported By
                    </span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {report.reporter}
                    </span>
                  </div>
                  {report.coordinates && (
                    <div className="sm:col-span-2">
                      <span className="text-gray-500 dark:text-gray-400 block mb-0.5">
                        Coordinates
                      </span>
                      <span className="font-medium text-gray-900 dark:text-white font-mono text-xs">
                        {report.coordinates[0].toFixed(6)}, {report.coordinates[1].toFixed(6)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="pt-3 mt-3 border-t border-gray-100 dark:border-gray-700 flex flex-wrap gap-2">
                  <button className="px-3 py-1.5 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    View Details
                  </button>
                  {report.status === 'Pending' &&
                <button className="px-3 py-1.5 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50 rounded text-sm font-medium text-amber-700 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-colors">
                      Assign Tanod
                    </button>
                }
                  {report.status === 'Under Investigation' &&
                <button className="px-3 py-1.5 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/50 rounded text-sm font-medium text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 transition-colors">
                      Mark Resolved
                    </button>
                }
                  {report.status === 'Resolved' &&
                <button className="px-3 py-1.5 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50 rounded text-sm font-medium text-red-700 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors">
                      Issue Violation
                    </button>
                }
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add New Incident Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-[1000] flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-4 sm:p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto relative z-[1001]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Log New Incident
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <AddIncidentForm
              onSubmit={(newIncident) => {
                const incident = {
                  ...newIncident,
                  id: `RPT-${String(reports.length + 101).padStart(3, '0')}`,
                  status: 'Pending' as const
                };
                setReports([incident, ...reports]);
                setShowAddModal(false);
              }}
              onCancel={() => setShowAddModal(false)}
            />
          </div>
        </div>
      )}
    </div>);
}