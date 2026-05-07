import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import { LatLngTuple, Icon } from 'leaflet';
// Import Leaflet CSS
import 'leaflet/dist/leaflet.css';

// Function to create waste type specific marker icons
const createWasteIcon = (color: string) => new Icon({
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

// Waste type specific icons
const wasteIcons = {
  'Biodegradable': createWasteIcon('#10B981'), // Green
  'Recyclable': createWasteIcon('#3B82F6'), // Blue
  'Residual': createWasteIcon('#F59E0B'), // Orange
  'Special/Hazardous': createWasteIcon('#EF4444'), // Red
};

interface MapMarker {
  id: string;
  position: LatLngTuple;
  title: string;
  description: string;
  wasteType: string;
  mediaUrl?: string;
  dateCreated: Date;
}

// Component to handle map clicks for adding markers
function MapClickHandler({ onAddMarker }: { onAddMarker: (position: LatLngTuple) => void }) {
  useMapEvents({
    click: (e) => {
      onAddMarker([e.latlng.lat, e.latlng.lng]);
    },
  });
  return null;
}

// Modal component for marker details
function MarkerModal({
  marker,
  isOpen,
  onClose,
  onSave,
  onDelete
}: {
  marker: MapMarker | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (marker: MapMarker) => void;
  onDelete: (id: string) => void;
}) {
  const [formData, setFormData] = useState({
    title: marker?.title || '',
    description: marker?.description || '',
    wasteType: marker?.wasteType || 'Biodegradable',
    mediaUrl: marker?.mediaUrl || ''
  });

  React.useEffect(() => {
    if (marker) {
      setFormData({
        title: marker.title,
        description: marker.description,
        wasteType: marker.wasteType,
        mediaUrl: marker.mediaUrl || ''
      });
    }
  }, [marker]);

  if (!isOpen || !marker) return null;

  const handleSave = () => {
    const updatedMarker: MapMarker = {
      ...marker,
      title: formData.title,
      description: formData.description,
      wasteType: formData.wasteType,
      mediaUrl: formData.mediaUrl || undefined
    };
    onSave(updatedMarker);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999] p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {marker.id ? 'Edit Location' : 'Add Location'}
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              ✕
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="Enter location title"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Waste Type
              </label>
              <select
                value={formData.wasteType}
                onChange={(e) => setFormData({ ...formData, wasteType: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              >
                <option value="Biodegradable">Biodegradable</option>
                <option value="Recyclable">Recyclable</option>
                <option value="Residual">Residual</option>
                <option value="Special/Hazardous">Special/Hazardous</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="Enter detailed description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Media URL (optional)
              </label>
              <input
                type="url"
                value={formData.mediaUrl}
                onChange={(e) => setFormData({ ...formData, mediaUrl: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div className="text-xs text-gray-500 dark:text-gray-400">
              Coordinates: {marker.position[0].toFixed(6)}, {marker.position[1].toFixed(6)}
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            {marker.id && (
              <button
                onClick={() => onDelete(marker.id)}
                className="flex-1 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                Delete
              </button>
            )}
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-400 dark:hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-500"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MapSection() {
  // Center coordinates for San Luis, Aurora, Philippines (Region III)
  // Coordinates: 15.7167° N, 121.5167° E
  const center: LatLngTuple = [15.7167, 121.5167];

  const [markers, setMarkers] = useState<MapMarker[]>([]);
  const [selectedMarker, setSelectedMarker] = useState<MapMarker | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddingMarker, setIsAddingMarker] = useState(false);

  const handleAddMarker = (position: LatLngTuple) => {
    if (!isAddingMarker) return;

    const newMarker: MapMarker = {
      id: '',
      position,
      title: '',
      description: '',
      wasteType: 'Biodegradable',
      dateCreated: new Date()
    };
    setSelectedMarker(newMarker);
    setIsModalOpen(true);
    setIsAddingMarker(false);
  };

  const handleSaveMarker = (marker: MapMarker) => {
    if (marker.id) {
      // Update existing marker
      setMarkers(prev => prev.map(m => m.id === marker.id ? marker : m));
    } else {
      // Add new marker
      const newMarker = { ...marker, id: Date.now().toString() };
      setMarkers(prev => [...prev, newMarker]);
    }
  };

  const handleDeleteMarker = (id: string) => {
    setMarkers(prev => prev.filter(m => m.id !== id));
    setIsModalOpen(false);
    setSelectedMarker(null);
  };

  const handleMarkerClick = (marker: MapMarker) => {
    setSelectedMarker(marker);
    setIsModalOpen(true);
  };

  const toggleAddMode = () => {
    setIsAddingMarker(!isAddingMarker);
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm transition-colors duration-300">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-base font-semibold text-gray-900 dark:text-white">
          San Luis Map - Aurora Province
        </h3>
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <span>Region III, Philippines</span>
        </div>
      </div>

      {/* Controls */}
      <div className="mb-4 flex items-center gap-4">
        <button
          onClick={toggleAddMode}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            isAddingMarker
              ? 'bg-blue-500 text-white hover:bg-blue-600'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
          }`}
        >
          {isAddingMarker ? 'Click map to add pin' : 'Add Pin'}
        </button>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {markers.length} pins added
        </span>
      </div>

      <div className="h-96 w-full rounded-lg overflow-hidden relative z-10">
        <MapContainer
          center={center}
          zoom={15}
          style={{ height: '400px', width: '100%' }}
          zoomControl={true}
          scrollWheelZoom={true}
        >
          {/* Tile Layer - Free OpenStreetMap */}
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />

          {/* Map Click Handler */}
          {isAddingMarker && <MapClickHandler onAddMarker={handleAddMarker} />}

          {/* User-placed markers */}
          {markers.map((marker) => (
            <Marker
              key={marker.id}
              position={marker.position}
              icon={wasteIcons[marker.wasteType as keyof typeof wasteIcons] || wasteIcons['Biodegradable']}
              eventHandlers={{
                click: () => handleMarkerClick(marker),
              }}
            >
              <Popup>
                <div className="p-2 max-w-xs">
                  <h4 className="font-semibold text-gray-900">{marker.title || 'Unnamed Location'}</h4>
                  <p className="text-sm text-gray-600 mb-1">Waste Type: {marker.wasteType}</p>
                  {marker.description && (
                    <p className="text-sm text-gray-700 mb-2">{marker.description}</p>
                  )}
                  <div className="text-xs text-gray-500">
                    {marker.position[0].toFixed(6)}, {marker.position[1].toFixed(6)}
                  </div>
                  {marker.mediaUrl && (
                    <div className="mt-2">
                      <img
                        src={marker.mediaUrl}
                        alt={marker.title}
                        className="w-full h-20 object-cover rounded"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        {/* Add mode indicator */}
        {isAddingMarker && (
          <div className="absolute top-4 left-4 bg-blue-500 text-white px-3 py-1 rounded-md text-sm font-medium shadow-lg z-20">
            Click on the map to add a pin
          </div>
        )}
      </div>

      {/* Marker Modal */}
      <MarkerModal
        marker={selectedMarker}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedMarker(null);
        }}
        onSave={handleSaveMarker}
        onDelete={handleDeleteMarker}
      />
    </div>
  );
}