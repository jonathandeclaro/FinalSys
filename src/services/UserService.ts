import { User } from '../pages/UserManagement';

class UserService {
  private static instance: UserService;
  private users: User[] = [];

  private constructor() {
    // Initialize with mock data
    this.users = [
      // Mock pending users
      {
        id: 'U-001',
        firstName: 'Maria',
        middleName: 'Santos',
        lastName: 'Garcia',
        email: 'maria.garcia@example.com',
        phone: '+63 912 345 6789',
        address: '123 Main Street',
        barangay: 'Bacong',
        householdMembers: 4,
        residenceType: 'House',
        status: 'Pending',
        createdAt: '2024-05-01T10:00:00Z'
      },
      {
        id: 'U-002',
        firstName: 'Juan',
        lastName: 'Dela Cruz',
        email: 'juan.delacruz@example.com',
        phone: '+63 917 123 4567',
        address: '456 Purok 2',
        barangay: 'Barangay I',
        householdMembers: 6,
        residenceType: 'Apartment',
        status: 'Pending',
        createdAt: '2024-05-02T14:30:00Z'
      },
      {
        id: 'U-003',
        firstName: 'Ana',
        middleName: 'Reyes',
        lastName: 'Mendoza',
        email: 'ana.mendoza@example.com',
        phone: '+63 918 987 6543',
        address: '789 Sitio Mabuhay',
        barangay: 'Dibalo',
        householdMembers: 3,
        residenceType: 'Condo',
        status: 'Pending',
        createdAt: '2024-05-03T09:15:00Z'
      },
      // Mock approved users
      {
        id: 'U-004',
        firstName: 'Pedro',
        lastName: 'Rodriguez',
        email: 'pedro.rodriguez@example.com',
        phone: '+63 919 111 2222',
        address: '321 Purok 4',
        barangay: 'Dimanayat',
        householdMembers: 5,
        residenceType: 'Townhouse',
        status: 'Approved',
        role: 'Resident',
        createdAt: '2024-04-15T08:00:00Z',
        approvedAt: '2024-04-16T10:00:00Z',
        approvedBy: 'System Admin'
      },
      {
        id: 'U-005',
        firstName: 'Carmen',
        lastName: 'Valdez',
        email: 'carmen.valdez@example.com',
        phone: '+63 920 333 4444',
        address: '654 Zone 1',
        barangay: 'Diteki',
        householdMembers: 4,
        residenceType: 'House',
        status: 'Approved',
        role: 'Personnel',
        createdAt: '2024-04-20T11:00:00Z',
        approvedAt: '2024-04-21T09:00:00Z',
        approvedBy: 'System Admin'
      }
    ];
  }

  static getInstance(): UserService {
    if (!UserService.instance) {
      UserService.instance = new UserService();
    }
    return UserService.instance;
  }

  getUsers(): User[] {
    return [...this.users];
  }

  addUser(userData: Omit<User, 'id' | 'status' | 'createdAt'>): User {
    const newUser: User = {
      ...userData,
      id: `U-${Date.now()}`,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    this.users.push(newUser);
    return newUser;
  }

  updateUser(userId: string, updates: Partial<User>): User | null {
    const userIndex = this.users.findIndex(u => u.id === userId);
    if (userIndex === -1) return null;

    this.users[userIndex] = { ...this.users[userIndex], ...updates };
    return this.users[userIndex];
  }

  getUserByEmail(email: string): User | null {
    return this.users.find(u => u.email === email) || null;
  }
}

export const userService = UserService.getInstance();