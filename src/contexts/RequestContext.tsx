import React, { useEffect, useState, createContext, useContext } from 'react';
import { useAuth } from './AuthContext';

export type RequestStatus = 'pending' | 'approved' | 'declined' | 'completed';

export interface WasteCollectionRequest {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  address: string;
  wasteType: string;
  quantity: string;
  scheduledDate: string;
  additionalNotes: string;
  status: RequestStatus;
  createdAt: string;
  updatedAt: string;
  approvedBy?: string;
  assignedPersonnel?: string[];
  declinedReason?: string;
}

interface RequestContextType {
  requests: WasteCollectionRequest[];
  userRequests: WasteCollectionRequest[];
  addRequest: (request: Omit<WasteCollectionRequest, 'id' | 'status' | 'createdAt' | 'updatedAt'>) => void;
  updateRequestStatus: (id: string, status: RequestStatus, approvedBy?: string, declinedReason?: string, assignedPersonnel?: string[]) => void;
  getPendingRequests: () => WasteCollectionRequest[];
  getApprovedRequests: () => WasteCollectionRequest[];
  getCompletedRequests: () => WasteCollectionRequest[];
}

const RequestContext = createContext<RequestContextType | undefined>(undefined);

// Mock initial data
const mockRequests: WasteCollectionRequest[] = [
  {
    id: '1',
    userId: 'juan@trashtalk.ph',
    userName: 'Juan Dela Cruz',
    userEmail: 'juan@trashtalk.ph',
    address: '123 Sample Street, Barangay Sample',
    wasteType: 'Biodegradable',
    quantity: '5 kg',
    scheduledDate: '2026-05-10',
    additionalNotes: 'Please collect at 2 PM',
    status: 'approved',
    createdAt: '2026-05-02T10:00:00Z',
    updatedAt: '2026-05-02T14:00:00Z',
    approvedBy: 'Kap. Maria Santos',
    assignedPersonnel: ['P-01', 'P-02']
  },
  {
    id: '2',
    userId: 'maria@example.com',
    userName: 'Maria Santos',
    userEmail: 'maria@example.com',
    address: '456 Another Street, Barangay Sample',
    wasteType: 'Non-Biodegradable',
    quantity: '3 kg',
    scheduledDate: '2026-05-12',
    additionalNotes: 'Plastic bottles and cans',
    status: 'pending',
    createdAt: '2026-05-03T09:00:00Z',
    updatedAt: '2026-05-03T09:00:00Z'
  },
  {
    id: '3',
    userId: 'pedro@trashtalk.ph',
    userName: 'Pedro Reyes',
    userEmail: 'pedro@trashtalk.ph',
    address: '789 Oak Avenue, Barangay Oakwood',
    wasteType: 'Mixed Waste',
    quantity: '8 kg',
    scheduledDate: '2026-05-08',
    additionalNotes: 'Urgent - large amount of recyclables',
    status: 'completed',
    createdAt: '2026-05-01T08:30:00Z',
    updatedAt: '2026-05-08T16:00:00Z',
    approvedBy: 'Kap. Maria Santos',
    assignedPersonnel: ['P-03']
  },
  {
    id: '4',
    userId: 'ana@trashtalk.ph',
    userName: 'Ana Garcia',
    userEmail: 'ana@trashtalk.ph',
    address: '321 Pine Street, Barangay Pines',
    wasteType: 'Biodegradable',
    quantity: '2 kg',
    scheduledDate: '2026-05-15',
    additionalNotes: 'Kitchen waste only',
    status: 'pending',
    createdAt: '2026-05-04T11:15:00Z',
    updatedAt: '2026-05-04T11:15:00Z'
  },
  {
    id: '5',
    userId: 'carlos@trashtalk.ph',
    userName: 'Carlos Mendoza',
    userEmail: 'carlos@trashtalk.ph',
    address: '555 Elm Drive, Barangay Elms',
    wasteType: 'Special/Hazardous',
    quantity: '1 kg',
    scheduledDate: '2026-05-11',
    additionalNotes: 'Old batteries and electronics - handle with care',
    status: 'approved',
    createdAt: '2026-05-03T14:20:00Z',
    updatedAt: '2026-05-03T15:45:00Z',
    approvedBy: 'Kap. Maria Santos',
    assignedPersonnel: ['P-04', 'P-05']
  },
  {
    id: '6',
    userId: 'rosa@trashtalk.ph',
    userName: 'Rosa Flores',
    userEmail: 'rosa@trashtalk.ph',
    address: '888 Maple Lane, Barangay Maples',
    wasteType: 'Non-Biodegradable',
    quantity: '4 kg',
    scheduledDate: '2026-05-07',
    additionalNotes: 'Too much plastic waste accumulated',
    status: 'declined',
    createdAt: '2026-04-30T13:00:00Z',
    updatedAt: '2026-05-01T10:30:00Z',
    approvedBy: 'Kap. Maria Santos',
    declinedReason: 'Waste not properly segregated. Please separate biodegradable and non-biodegradable materials before requesting collection.'
  },
  {
    id: '7',
    userId: 'luis@trashtalk.ph',
    userName: 'Luis Torres',
    userEmail: 'luis@trashtalk.ph',
    address: '999 Cedar Road, Barangay Cedars',
    wasteType: 'Biodegradable',
    quantity: '6 kg',
    scheduledDate: '2026-05-14',
    additionalNotes: 'Garden waste from backyard cleanup',
    status: 'pending',
    createdAt: '2026-05-05T07:45:00Z',
    updatedAt: '2026-05-05T07:45:00Z'
  },
  {
    id: '8',
    userId: 'carmen@trashtalk.ph',
    userName: 'Carmen Vasquez',
    userEmail: 'carmen@trashtalk.ph',
    address: '222 Birch Boulevard, Barangay Birches',
    wasteType: 'Mixed Waste',
    quantity: '7 kg',
    scheduledDate: '2026-05-09',
    additionalNotes: 'Moving out - all household waste',
    status: 'approved',
    createdAt: '2026-05-02T16:30:00Z',
    updatedAt: '2026-05-02T17:00:00Z',
    approvedBy: 'Kap. Maria Santos',
    assignedPersonnel: ['P-01', 'P-03']
  },
  {
    id: '9',
    userId: 'miguel@trashtalk.ph',
    userName: 'Miguel Hernandez',
    userEmail: 'miguel@trashtalk.ph',
    address: '777 Willow Way, Barangay Willows',
    wasteType: 'Non-Biodegradable',
    quantity: '3.5 kg',
    scheduledDate: '2026-05-13',
    additionalNotes: 'Recycling materials ready',
    status: 'pending',
    createdAt: '2026-05-04T19:20:00Z',
    updatedAt: '2026-05-04T19:20:00Z'
  },
  {
    id: '10',
    userId: 'isabel@trashtalk.ph',
    userName: 'Isabel Rodriguez',
    userEmail: 'isabel@trashtalk.ph',
    address: '444 Spruce Street, Barangay Spruces',
    wasteType: 'Biodegradable',
    quantity: '4.5 kg',
    scheduledDate: '2026-05-06',
    additionalNotes: 'Food waste from small gathering',
    status: 'completed',
    createdAt: '2026-04-29T12:00:00Z',
    updatedAt: '2026-05-06T14:30:00Z',
    approvedBy: 'Kap. Maria Santos',
    assignedPersonnel: ['P-02']
  },
  {
    id: '11',
    userId: 'antonio@trashtalk.ph',
    userName: 'Antonio Morales',
    userEmail: 'antonio@trashtalk.ph',
    address: '666 Aspen Avenue, Barangay Aspens',
    wasteType: 'Special/Hazardous',
    quantity: '2 kg',
    scheduledDate: '2026-05-16',
    additionalNotes: 'Fluorescent bulbs need special handling',
    status: 'pending',
    createdAt: '2026-05-05T10:10:00Z',
    updatedAt: '2026-05-05T10:10:00Z'
  },
  {
    id: '12',
    userId: 'beatriz@trashtalk.ph',
    userName: 'Beatriz Castillo',
    userEmail: 'beatriz@trashtalk.ph',
    address: '333 Redwood Road, Barangay Redwoods',
    wasteType: 'Mixed Waste',
    quantity: '9 kg',
    scheduledDate: '2026-05-08',
    additionalNotes: 'Weekly collection - mixture of all types',
    status: 'declined',
    createdAt: '2026-05-01T09:45:00Z',
    updatedAt: '2026-05-01T11:20:00Z',
    approvedBy: 'Kap. Maria Santos',
    declinedReason: 'Request exceeds maximum allowed weight per collection. Please split into multiple requests or reduce waste volume.'
  }
];

export function RequestProvider({ children }: { children: React.ReactNode }) {
  const [requests, setRequests] = useState<WasteCollectionRequest[]>(mockRequests);
  const { user } = useAuth();

  // Filter requests for current user
  const userRequests = user ? requests.filter(req => req.userId === user.email) : [];

  useEffect(() => {
    // For development, always start with fresh mock data
    // In production, you might want to load from localStorage
    setRequests(mockRequests);
    localStorage.setItem('trashtalk_requests', JSON.stringify(mockRequests));
  }, []);

  // Save requests to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('trashtalk_requests', JSON.stringify(requests));
  }, [requests]);

  const addRequest = (requestData: Omit<WasteCollectionRequest, 'id' | 'status' | 'createdAt' | 'updatedAt'>) => {
    const newRequest: WasteCollectionRequest = {
      ...requestData,
      id: Date.now().toString(),
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setRequests(prev => [...prev, newRequest]);
  };

  const updateRequestStatus = (id: string, status: RequestStatus, approvedBy?: string, declinedReason?: string, assignedPersonnel?: string[]) => {
    setRequests(prev =>
      prev.map(req =>
        req.id === id
          ? {
              ...req,
              status,
              updatedAt: new Date().toISOString(),
              ...(approvedBy && { approvedBy }),
              ...(declinedReason && { declinedReason }),
              ...(assignedPersonnel && { assignedPersonnel })
            }
          : req
      )
    );
  };

  const getPendingRequests = () => requests.filter(req => req.status === 'pending');
  const getApprovedRequests = () => requests.filter(req => req.status === 'approved');
  const getCompletedRequests = () => requests.filter(req => req.status === 'completed');

  return (
    <RequestContext.Provider
      value={{
        requests,
        userRequests,
        addRequest,
        updateRequestStatus,
        getPendingRequests,
        getApprovedRequests,
        getCompletedRequests
      }}
    >
      {children}
    </RequestContext.Provider>
  );
}

export const useRequests = () => {
  const context = useContext(RequestContext);
  if (context === undefined) {
    throw new Error('useRequests must be used within a RequestProvider');
  }
  return context;
};