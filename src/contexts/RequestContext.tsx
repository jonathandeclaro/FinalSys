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
    userId: 'user1',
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
    approvedBy: 'Kap. Maria Santos'
  },
  {
    id: '2',
    userId: 'user2',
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
  }
];

export function RequestProvider({ children }: { children: React.ReactNode }) {
  const [requests, setRequests] = useState<WasteCollectionRequest[]>(mockRequests);
  const { user } = useAuth();

  // Filter requests for current user
  const userRequests = user ? requests.filter(req => req.userId === user.email) : [];

  useEffect(() => {
    // Load requests from localStorage on mount
    const storedRequests = localStorage.getItem('trashtalk_requests');
    if (storedRequests) {
      setRequests(JSON.parse(storedRequests));
    }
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