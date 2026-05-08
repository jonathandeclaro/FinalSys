export const stats = {
  totalHouseholds: 1247,
  monthlyCollectionRate: 94.2,
  segregationCompliance: 87.5,
  activeViolations: 23,
  pendingDumpReports: 8,
  ecoEarnings: 45230
};

export const collectionTrends = [
{ name: 'Jan', biodegradable: 4000, nonBiodegradable: 2400, residual: 2400, specialHazardous: 120 },
{ name: 'Feb', biodegradable: 3000, nonBiodegradable: 1398, residual: 2210, specialHazardous: 95 },
{ name: 'Mar', biodegradable: 2000, nonBiodegradable: 9800, residual: 2290, specialHazardous: 180 },
{ name: 'Apr', biodegradable: 2780, nonBiodegradable: 3908, residual: 2000, specialHazardous: 150 },
{ name: 'May', biodegradable: 1890, nonBiodegradable: 4800, residual: 2181, specialHazardous: 110 },
{ name: 'Jun', biodegradable: 2390, nonBiodegradable: 3800, residual: 2500, specialHazardous: 140 },
{ name: 'Jul', biodegradable: 3490, nonBiodegradable: 4300, residual: 2100, specialHazardous: 160 }];


export const wasteComposition = [
{ name: 'Biodegradable', value: 45, color: '#10B981' },
{ name: 'Recyclable', value: 30, color: '#3B82F6' },
{ name: 'Residual', value: 20, color: '#F59E0B' },
{ name: 'Special/Hazardous', value: 5, color: '#EF4444' }];

export const personnelStatuses = [
  'Active',
  'Inactive',
  'On Leave',
  'Terminated',
  'Suspended'
] as const;

export type PersonnelStatus = typeof personnelStatuses[number];


export const complianceByBarangay = [
{ name: 'Bacong', rate: 92 },
{ name: 'Barangay I (Poblacion)', rate: 88 },
{ name: 'Barangay II (Poblacion)', rate: 75 },
{ name: 'Barangay III (Poblacion)', rate: 95 },
{ name: 'Barangay IV (Poblacion)', rate: 82 },
{ name: 'Dibalo', rate: 68 },
{ name: 'Dibayabay', rate: 78 },
{ name: 'Dibut', rate: 85 },
{ name: 'Dikapinisan', rate: 91 },
{ name: 'Dimanayat', rate: 76 },
{ name: 'Diteki', rate: 83 },
{ name: 'Ditumabo', rate: 79 },
{ name: 'L. Pimentel', rate: 87 },
{ name: 'Nonong Senior', rate: 94 },
{ name: 'Real', rate: 81 },
{ name: 'San Isidro', rate: 89 },
{ name: 'San Jose', rate: 73 },
{ name: 'Zarah', rate: 86 }];


export const dumpingTrends = [
{ name: 'Week 1', reports: 4 },
{ name: 'Week 2', reports: 7 },
{ name: 'Week 3', reports: 3 },
{ name: 'Week 4', reports: 8 }];


export const households = [
{
  id: 'HH-001',
  head: 'Juan Dela Cruz',
  address: 'Sitio Kawayan',
  zone: 'Bacong',
  members: 4,
  contact: '0917-123-4567',
  status: 'Compliant',
  date: '2023-01-15'
},
{
  id: 'HH-002',
  head: 'Maria Santos',
  address: 'Purok 2, Rizal St.',
  zone: 'Barangay I (Poblacion)',
  members: 6,
  contact: '0918-987-6543',
  status: 'Warning',
  date: '2023-01-16'
},
{
  id: 'HH-003',
  head: 'Pedro Penduko',
  address: 'Sitio Mabuhay',
  zone: 'Barangay II (Poblacion)',
  members: 3,
  contact: '0919-111-2222',
  status: 'Violator',
  date: '2023-02-01'
},
{
  id: 'HH-004',
  head: 'Elena Reyes',
  address: 'Purok 4, Bonifacio',
  zone: 'Barangay III (Poblacion)',
  members: 5,
  contact: '0920-333-4444',
  status: 'Compliant',
  date: '2023-02-10'
},
{
  id: 'HH-005',
  head: 'Ricardo Dalisay',
  address: 'Sitio Kawayan',
  zone: 'Barangay IV (Poblacion)',
  members: 2,
  contact: '0921-555-6666',
  status: 'Compliant',
  date: '2023-03-05'
},
{
  id: 'HH-006',
  head: 'Carmen Rosales',
  address: 'Purok 1, Mabini',
  zone: 'Dibalo',
  members: 7,
  contact: '0922-777-8888',
  status: 'Warning',
  date: '2023-03-12'
},
{
  id: 'HH-007',
  head: 'Jose Rizal',
  address: 'Sitio Ilaya',
  zone: 'Dibayabay',
  members: 4,
  contact: '0923-999-0000',
  status: 'Violator',
  date: '2023-04-20'
},
{
  id: 'HH-008',
  head: 'Andres Bonifacio',
  address: 'Purok 3, Luna',
  zone: 'Dibut',
  members: 5,
  contact: '0917-222-3333',
  status: 'Compliant',
  date: '2023-05-01'
},
{
  id: 'HH-009',
  head: 'Gabriela Silang',
  address: 'Sitio Ibaba',
  zone: 'Dikapinisan',
  members: 3,
  contact: '0918-444-5555',
  status: 'Compliant',
  date: '2023-05-15'
},
{
  id: 'HH-010',
  head: 'Apolinario Mabini',
  address: 'Purok 5, Quezon',
  zone: 'Dimanayat',
  members: 6,
  contact: '0919-666-7777',
  status: 'Warning',
  date: '2023-06-10'
}];


export const dumpingReports = [
{
  id: 'RPT-101',
  location: 'Sitio Kawayan, near Creek',
  coordinates: [15.7102, 121.5103],
  reporter: 'Anonymous',
  date: '2023-10-24',
  type: 'Mixed Waste',
  status: 'Pending',
  image: undefined
},
{
  id: 'RPT-102',
  location: 'Purok 2, Vacant Lot',
  coordinates: [15.7221, 121.5250],
  reporter: 'Maria S.',
  date: '2023-10-23',
  type: 'Construction Debris',
  status: 'Under Investigation',
  image: undefined
},
{
  id: 'RPT-103',
  location: 'Zone 6, Highway edge',
  coordinates: [15.7055, 121.5352],
  reporter: 'Tanod Patrol',
  date: '2023-10-20',
  type: 'Hazardous/Medical',
  status: 'Resolved',
  image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+Cjx0ZXh0IHg9IjEwMCIgeT0iMTAwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOUI5QkE0IiBmb250LXNpemU9IjE0IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiPk5PIFAgSE9UTzwvdGV4dD4KPC9zdmc+'
},
{
  id: 'RPT-104',
  location: 'Sitio Mabuhay, Basketball Court',
  coordinates: [15.7158, 121.5189],
  reporter: 'Juan D.',
  date: '2023-10-25',
  type: 'Residual',
  status: 'Pending',
  image: undefined
},
{
  id: 'RPT-105',
  location: 'Purok 4, Behind School',
  coordinates: [15.7087, 121.5224],
  reporter: 'Anonymous',
  date: '2023-10-21',
  type: 'Biodegradable',
  status: 'Resolved',
  image: undefined
}];


export const violations = [
{
  id: 'V-001',
  violator: 'Pedro Penduko',
  address: 'Purok 2, Bacong, San Luis, Aurora',
  type: 'Open Burning',
  date: '2023-10-15',
  fine: 500,
  status: 'Unpaid',
  repeat: true,
  proof: null
},
{
  id: 'V-002',
  violator: 'Jose Rizal',
  address: 'Sitio Balite, Dibayabay, San Luis, Aurora',
  type: 'Improper Segregation',
  date: '2023-10-18',
  fine: 300,
  status: 'Paid',
  repeat: false,
  proof: 'https://via.placeholder.com/400x300/065F46/white?text=Payment+Proof'
},
{
  id: 'V-003',
  violator: 'Maria Clara',
  address: 'Purok 5, San Isidro, San Luis, Aurora',
  type: 'Littering',
  date: '2023-10-20',
  fine: 200,
  status: 'Unpaid',
  repeat: false,
  proof: null
},
{
  id: 'V-004',
  violator: 'Antonio Luna',
  address: 'Sitio Malinis, San Jose, San Luis, Aurora',
  type: 'Illegal Dumping',
  date: '2023-10-22',
  fine: 1000,
  status: 'Unpaid',
  repeat: true,
  proof: null
},
{
  id: 'V-005',
  violator: 'Emilio Aguinaldo',
  address: 'Purok 3, Nonong Senior, San Luis, Aurora',
  type: 'Improper Segregation',
  date: '2023-10-24',
  fine: 300,
  status: 'Paid',
  repeat: false,
  proof: 'https://via.placeholder.com/400x300/065F46/white?text=Payment+Proof'
}];


export const personnel = [
{
  id: 'P-01',
  name: 'Roberto Gomez',
  role: 'Collector',
  zone: 'Bacong & Barangay I (Poblacion)',
  status: 'Active' as PersonnelStatus,
  tasks: 45,
  phone: '+63 917 123 4567',
  email: 'roberto.gomez@sanluis.gov.ph'
},
{
  id: 'P-02',
  name: 'Eduardo Manalo',
  role: 'Tanod',
  zone: 'Barangay II (Poblacion)',
  status: 'Active' as PersonnelStatus,
  tasks: 12,
  phone: '+63 918 234 5678',
  email: 'eduardo.manalo@sanluis.gov.ph'
},
{
  id: 'P-03',
  name: 'Luisito Cruz',
  role: 'Collector',
  zone: 'Barangay III (Poblacion) & Barangay IV (Poblacion)',
  status: 'On Leave' as PersonnelStatus,
  tasks: 38,
  phone: '+63 919 345 6789',
  email: 'luisito.cruz@sanluis.gov.ph'
},
{
  id: 'P-04',
  name: 'Fernando Poe',
  role: 'Tanod',
  zone: 'Dibalo',
  status: 'Active' as PersonnelStatus,
  tasks: 15,
  phone: '+63 920 456 7890',
  email: 'fernando.poe@sanluis.gov.ph'
},
{
  id: 'P-05',
  name: 'Cardo Dalisay',
  role: 'Tanod / Driver',
  zone: 'All Barangays',
  status: 'Active' as PersonnelStatus,
  tasks: 50,
  phone: '+63 921 567 8901',
  email: 'cardo.dalisay@sanluis.gov.ph'
}];


export const announcements = [
{
  id: 1,
  title: 'No Segregation, No Collection Policy Strict Implementation',
  date: '2023-10-25',
  type: 'Urgent',
  content:
  'Starting next week, garbage collectors will not pick up unsegregated waste. Please ensure proper segregation.',
  category: 'Segregation',
  targetZones: ['Bacong', 'Barangay I (Poblacion)', 'Barangay II (Poblacion)', 'Barangay III (Poblacion)', 'Barangay IV (Poblacion)', 'Dibalo'],
  effectiveDate: '2023-10-30',
  expirationDate: '2023-12-31',
  priority: 'High'
},
{
  id: 2,
  title: 'Schedule Change for Barangay II (Poblacion)',
  date: '2023-10-22',
  type: 'Normal',
  content:
  'Collection for Barangay II (Poblacion) is moved from Tuesday morning to Wednesday afternoon due to truck maintenance.',
  category: 'Waste Collection',
  targetZones: ['Barangay II (Poblacion)'],
  effectiveDate: '2023-10-23',
  priority: 'Medium'
},
{
  id: 3,
  title: 'Barangay Clean-up Drive',
  date: '2023-10-15',
  type: 'Info',
  content:
  'Join us this Saturday for the monthly coastal and creek clean-up drive. Assembly at the Barangay Hall.',
  category: 'Education & Awareness',
  targetZones: ['Bacong', 'Barangay I (Poblacion)', 'Barangay II (Poblacion)', 'Barangay III (Poblacion)', 'Barangay IV (Poblacion)', 'Dibalo'],
  effectiveDate: '2023-10-21',
  priority: 'Low'
}];


export const schedules = [
{
  day: 'Monday',
  zone: 'Bacong & Barangay I (Poblacion)',
  type: 'Biodegradable',
  color: 'bg-green-100 text-green-800 border-green-200'
},
{
  day: 'Tuesday',
  zone: 'Barangay II (Poblacion) & Barangay III (Poblacion)',
  type: 'Biodegradable',
  color: 'bg-green-100 text-green-800 border-green-200'
},
{
  day: 'Wednesday',
  zone: 'Barangay IV (Poblacion) & Dibalo',
  type: 'Non-Biodegradable',
  color: 'bg-blue-100 text-blue-800 border-blue-200'
},
{
  day: 'Thursday',
  zone: 'Dibayabay & Dibut',
  type: 'Non-Biodegradable',
  color: 'bg-blue-100 text-blue-800 border-blue-200'
},
{
  day: 'Friday',
  zone: 'Dikapinisan & Dimanayat',
  type: 'All Types',
  color: 'bg-purple-100 text-purple-800 border-purple-200'
},
{
  day: 'Saturday',
  zone: 'All Barangays',
  type: 'Residual / Special',
  color: 'bg-orange-100 text-orange-800 border-orange-200'
},
{
  day: 'Sunday',
  zone: 'No Collection',
  type: 'Rest Day',
  color: 'bg-gray-100 text-gray-800 border-gray-200'
}];

