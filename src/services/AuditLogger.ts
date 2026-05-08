import { Role } from '../contexts/AuthContext';

// Audit log entry interface
export interface AuditLogEntry {
  id: string;
  timestamp: string; // ISO 8601 UTC timestamp
  actorId: string; // User ID who performed the action
  actorEmail: string;
  actorRole: Role;
  actionType: AuditActionType;
  resourceType: AuditResourceType;
  resourceId: string;
  resourceName?: string;
  ipAddress?: string;
  userAgent?: string;
  details: AuditDetails;
  severity: AuditSeverity;
}

// Action types for audit logging
export type AuditActionType =
  // Authentication
  | 'USER_LOGIN'
  | 'USER_LOGOUT'
  | 'USER_LOGIN_FAILED'

  // User Management
  | 'USER_CREATED'
  | 'USER_UPDATED'
  | 'USER_DELETED'
  | 'USER_ROLE_CHANGED'
  | 'USER_STATUS_CHANGED'
  | 'USER_APPROVED'
  | 'USER_REJECTED'

  // Content Management
  | 'HOUSEHOLD_CREATED'
  | 'HOUSEHOLD_UPDATED'
  | 'HOUSEHOLD_DELETED'
  | 'WASTE_COLLECTION_CREATED'
  | 'WASTE_COLLECTION_UPDATED'
  | 'WASTE_COLLECTION_DELETED'
  | 'ILLEGAL_DUMPING_REPORTED'
  | 'ILLEGAL_DUMPING_UPDATED'
  | 'VIOLATION_CREATED'
  | 'VIOLATION_UPDATED'
  | 'VIOLATION_DELETED'

  // Administrative Actions
  | 'PERSONNEL_ASSIGNED'
  | 'PERSONNEL_UPDATED'
  | 'ANNOUNCEMENT_CREATED'
  | 'ANNOUNCEMENT_UPDATED'
  | 'ANNOUNCEMENT_DELETED'
  | 'SETTINGS_UPDATED'
  | 'REPORT_GENERATED'

  // System Events
  | 'SYSTEM_BACKUP'
  | 'SYSTEM_MAINTENANCE'
  | 'CONFIGURATION_CHANGED';

// Resource types
export type AuditResourceType =
  | 'USER'
  | 'HOUSEHOLD'
  | 'WASTE_COLLECTION'
  | 'ILLEGAL_DUMPING'
  | 'VIOLATION'
  | 'PERSONNEL'
  | 'ANNOUNCEMENT'
  | 'SETTINGS'
  | 'SYSTEM';

// Severity levels
export type AuditSeverity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

// Details interface for different action types
export interface AuditDetails {
  description: string;
  beforeState?: Record<string, unknown>; // Snapshot of data before change
  afterState?: Record<string, unknown>;  // Snapshot of data after change
  metadata?: Record<string, unknown>; // Additional context
  reason?: string; // Optional reason for the action
}

// Audit logging service
class AuditLogger {
  private static instance: AuditLogger;
  private logs: AuditLogEntry[] = [];

  private   constructor() {
    // Load existing logs from localStorage (in real app, this would be from a database)
    const storedLogs = localStorage.getItem('audit_logs');
    if (storedLogs) {
      try {
        this.logs = JSON.parse(storedLogs);
        // If we have existing logs, don't add mock data
        if (this.logs.length > 0) return;
      } catch (error) {
        console.error('Failed to parse audit logs:', error);
        this.logs = [];
      }
    }

    // Add mock data for demonstration if no existing logs
    this.addMockData();
  }

  private addMockData() {
    const mockLogs: AuditLogEntry[] = [
      // Authentication events
      {
        id: 'audit_mock_001',
        timestamp: '2024-05-07T10:30:00.000Z',
        actorId: 'superadmin@trashtalk.ph',
        actorEmail: 'superadmin@trashtalk.ph',
        actorRole: 'Super Admin',
        actionType: 'USER_LOGIN',
        resourceType: 'USER',
        resourceId: 'superadmin@trashtalk.ph',
        resourceName: 'System Admin',
        ipAddress: '192.168.1.100',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        details: {
          description: 'User System Admin (superadmin@trashtalk.ph) logged in successfully'
        },
        severity: 'LOW'
      },
      {
        id: 'audit_mock_002',
        timestamp: '2024-05-07T14:45:00.000Z',
        actorId: 'personnel@trashtalk.ph',
        actorEmail: 'personnel@trashtalk.ph',
        actorRole: 'Personnel',
        actionType: 'USER_LOGIN',
        resourceType: 'USER',
        resourceId: 'personnel@trashtalk.ph',
        resourceName: 'James Valdez',
        ipAddress: '192.168.1.101',
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X)',
        details: {
          description: 'User James Valdez (personnel@trashtalk.ph) logged in successfully'
        },
        severity: 'LOW'
      },

      // User management events
      {
        id: 'audit_mock_003',
        timestamp: '2024-05-07T11:15:00.000Z',
        actorId: 'superadmin@trashtalk.ph',
        actorEmail: 'superadmin@trashtalk.ph',
        actorRole: 'Super Admin',
        actionType: 'USER_APPROVED',
        resourceType: 'USER',
        resourceId: 'user_001',
        resourceName: 'Maria Santos',
        ipAddress: '192.168.1.100',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        details: {
          description: 'Approved user registration for Maria Santos (maria@example.com) with role: Resident',
          beforeState: { status: 'Pending', role: undefined },
          afterState: { status: 'Approved', role: 'Resident' },
          reason: 'User registration approval'
        },
        severity: 'MEDIUM'
      },
      {
        id: 'audit_mock_004',
        timestamp: '2024-05-07T12:30:00.000Z',
        actorId: 'superadmin@trashtalk.ph',
        actorEmail: 'superadmin@trashtalk.ph',
        actorRole: 'Super Admin',
        actionType: 'USER_ROLE_CHANGED',
        resourceType: 'USER',
        resourceId: 'personnel_001',
        resourceName: 'James Valdez',
        ipAddress: '192.168.1.100',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        details: {
          description: 'Changed user role for James Valdez from Resident to Personnel',
          beforeState: { role: 'Resident' },
          afterState: { role: 'Personnel' },
          reason: 'Role update for waste collection responsibilities'
        },
        severity: 'HIGH'
      },

      // Waste collection events
      {
        id: 'audit_mock_005',
        timestamp: '2024-05-07T08:00:00.000Z',
        actorId: 'personnel@trashtalk.ph',
        actorEmail: 'personnel@trashtalk.ph',
        actorRole: 'Personnel',
        actionType: 'WASTE_COLLECTION_CREATED',
        resourceType: 'WASTE_COLLECTION',
        resourceId: 'wc_001',
        resourceName: 'Bacong Collection - May 7, 2024',
        ipAddress: '192.168.1.101',
        userAgent: 'Mozilla/5.0 (Android 11; Mobile)',
        details: {
          description: 'Created waste collection schedule for Bacong, biodegradable waste collection',
          afterState: {
            zone: 'Barangay 1',
            wasteType: 'Biodegradable',
            scheduledDate: '2024-05-07T08:00:00.000Z',
            status: 'Scheduled'
          },
          metadata: { householdsAffected: 25, estimatedWeight: '150kg' }
        },
        severity: 'MEDIUM'
      },
      {
        id: 'audit_mock_006',
        timestamp: '2024-05-07T09:30:00.000Z',
        actorId: 'personnel@trashtalk.ph',
        actorEmail: 'personnel@trashtalk.ph',
        actorRole: 'Personnel',
        actionType: 'WASTE_COLLECTION_UPDATED',
        resourceType: 'WASTE_COLLECTION',
        resourceId: 'wc_001',
        resourceName: 'Zone 1 Collection - May 7, 2024',
        ipAddress: '192.168.1.101',
        userAgent: 'Mozilla/5.0 (Android 11; Mobile)',
        details: {
          description: 'Updated collection status to In Progress for Zone 1 biodegradable collection',
          beforeState: { status: 'Scheduled' },
          afterState: { status: 'In Progress', actualStartTime: '2024-05-07T09:30:00.000Z' },
          reason: 'Collection started as scheduled'
        },
        severity: 'MEDIUM'
      },

      // Illegal dumping reports
      {
        id: 'audit_mock_007',
        timestamp: '2024-05-07T13:20:00.000Z',
        actorId: 'juan@trashtalk.ph',
        actorEmail: 'juan@trashtalk.ph',
        actorRole: 'Resident',
        actionType: 'ILLEGAL_DUMPING_REPORTED',
        resourceType: 'ILLEGAL_DUMPING',
        resourceId: 'dump_001',
        resourceName: 'Illegal dumping at Sitio Kawayan',
        ipAddress: '192.168.1.102',
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X)',
        details: {
          description: 'Reported illegal dumping of construction debris at Sitio Kawayan creek area',
          afterState: {
            location: 'Sitio Kawayan, near Creek',
            coordinates: [15.7102, 121.5103],
            wasteType: 'Construction Debris',
            status: 'Reported',
            reporter: 'Juan Dela Cruz'
          },
          metadata: { urgency: 'Medium', photosAttached: 2 }
        },
        severity: 'MEDIUM'
      },

      // Violation tracking
      {
        id: 'audit_mock_008',
        timestamp: '2024-05-07T15:45:00.000Z',
        actorId: 'superadmin@trashtalk.ph',
        actorEmail: 'superadmin@trashtalk.ph',
        actorRole: 'Super Admin',
        actionType: 'VIOLATION_CREATED',
        resourceType: 'VIOLATION',
        resourceId: 'violation_001',
        resourceName: 'Open Burning Violation - Pedro Penduko',
        ipAddress: '192.168.1.100',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        details: {
          description: 'Created violation record for open burning at Sitio Mabuhay',
          afterState: {
            violator: 'Pedro Penduko',
            violationType: 'Open Burning',
            fine: 500,
            status: 'Unpaid',
            location: 'Sitio Mabuhay',
            date: '2024-05-07T15:45:00.000Z'
          },
          reason: 'Environmental violation report'
        },
        severity: 'HIGH'
      },

      // Administrative actions
      {
        id: 'audit_mock_009',
        timestamp: '2024-05-07T16:30:00.000Z',
        actorId: 'superadmin@trashtalk.ph',
        actorEmail: 'superadmin@trashtalk.ph',
        actorRole: 'Super Admin',
        actionType: 'ANNOUNCEMENT_CREATED',
        resourceType: 'ANNOUNCEMENT',
        resourceId: 'announcement_001',
        resourceName: 'Monthly Clean-up Drive',
        ipAddress: '192.168.1.100',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        details: {
          description: 'Created announcement: "Monthly Clean-up Drive this Saturday at Barangay Hall"',
          afterState: {
            title: 'Monthly Clean-up Drive',
            content: 'Join us this Saturday for the monthly coastal and creek clean-up drive. Assembly at the Barangay Hall at 8 AM.',
            type: 'Info',
            targetAudience: 'All Residents',
            publishDate: '2024-05-07T16:30:00.000Z'
          },
          reason: 'Community environmental awareness campaign'
        },
        severity: 'MEDIUM'
      },

      // Household management
      {
        id: 'audit_mock_010',
        timestamp: '2024-05-07T11:00:00.000Z',
        actorId: 'superadmin@trashtalk.ph',
        actorEmail: 'superadmin@trashtalk.ph',
        actorRole: 'Super Admin',
        actionType: 'HOUSEHOLD_CREATED',
        resourceType: 'HOUSEHOLD',
        resourceId: 'hh_001',
        resourceName: 'Garcia Household - Bacong',
        ipAddress: '192.168.1.100',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        details: {
          description: 'Registered new household for Maria Garcia in Bacong barangay',
          afterState: {
            head: 'Maria Garcia',
            address: '123 Main Street, Bacong',
            barangay: 'Bacong',
            members: 4,
            contact: '+63 912 345 6789',
            zone: 'Bacong',
            status: 'Compliant'
          },
          metadata: { registrationSource: 'Walk-in', documentsVerified: true }
        },
        severity: 'MEDIUM'
      },

      // Failed login attempt (security event)
      {
        id: 'audit_mock_011',
        timestamp: '2024-05-07T22:15:00.000Z',
        actorId: 'unknown@example.com',
        actorEmail: 'unknown@example.com',
        actorRole: 'Unknown',
        actionType: 'USER_LOGIN_FAILED',
        resourceType: 'USER',
        resourceId: 'unknown@example.com',
        ipAddress: '203.177.92.45',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        details: {
          description: 'Failed login attempt for unknown@example.com - Invalid credentials',
          metadata: {
            failureReason: 'Invalid password',
            attemptCount: 3,
            suspiciousActivity: true
          }
        },
        severity: 'CRITICAL'
      },

      // Personnel assignment
      {
        id: 'audit_mock_012',
        timestamp: '2024-05-07T07:30:00.000Z',
        actorId: 'superadmin@trashtalk.ph',
        actorEmail: 'superadmin@trashtalk.ph',
        actorRole: 'Super Admin',
        actionType: 'PERSONNEL_ASSIGNED',
        resourceType: 'PERSONNEL',
        resourceId: 'personnel_001',
        resourceName: 'James Valdez',
        ipAddress: '192.168.1.100',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        details: {
          description: 'Assigned James Valdez to Zone 1 & 2 waste collection duties',
          beforeState: { assignedZones: [] },
          afterState: {
            assignedZones: ['Zone 1', 'Zone 2'],
            role: 'Waste Collection Personnel',
            startDate: '2024-05-07T07:30:00.000Z'
          },
          reason: 'Zone coverage optimization'
        },
        severity: 'MEDIUM'
      },

      // System maintenance
      {
        id: 'audit_mock_013',
        timestamp: '2024-05-07T02:00:00.000Z',
        actorId: 'system@trashtalk.ph',
        actorEmail: 'system@trashtalk.ph',
        actorRole: 'Super Admin',
        actionType: 'SYSTEM_MAINTENANCE',
        resourceType: 'SYSTEM',
        resourceId: 'system_maintenance_001',
        resourceName: 'Scheduled Database Backup',
        ipAddress: '127.0.0.1',
        userAgent: 'System Process',
        details: {
          description: 'Completed automated database backup - 1.2GB compressed, integrity verified',
          afterState: {
            backupSize: '1.2GB',
            backupType: 'Full Database',
            compressionRatio: '85%',
            integrityCheck: 'Passed',
            retentionPeriod: '30 days'
          },
          metadata: {
            automated: true,
            duration: '45 minutes',
            affectedTables: 15
          }
        },
        severity: 'MEDIUM'
      },

      // Recent activity (today)
      {
        id: 'audit_mock_014',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
        actorId: 'admin@trashtalk.ph',
        actorEmail: 'admin@trashtalk.ph',
        actorRole: 'Admin',
        actionType: 'REPORT_GENERATED',
        resourceType: 'SYSTEM',
        resourceId: 'report_weekly_001',
        resourceName: 'Weekly Waste Management Report',
        ipAddress: '192.168.1.103',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        details: {
          description: 'Generated weekly waste management analytics report for May 1-7, 2024',
          afterState: {
            reportType: 'Weekly Analytics',
            dateRange: '2024-05-01 to 2024-05-07',
            totalCollections: 45,
            totalWeight: '2,340kg',
            complianceRate: '87.5%',
            violationsReported: 3
          },
          metadata: {
            generatedBy: 'Automated Report System',
            recipients: ['superadmin@trashtalk.ph', 'admin@trashtalk.ph'],
            format: 'PDF'
          }
        },
        severity: 'LOW'
      },

      {
        id: 'audit_mock_015',
        timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(), // 30 minutes ago
        actorId: 'personnel@trashtalk.ph',
        actorEmail: 'personnel@trashtalk.ph',
        actorRole: 'Personnel',
        actionType: 'WASTE_COLLECTION_COMPLETED',
        resourceType: 'WASTE_COLLECTION',
        resourceId: 'wc_002',
        resourceName: 'Zone 2 Collection - May 7, 2024',
        ipAddress: '192.168.1.101',
        userAgent: 'Mozilla/5.0 (Android 11; Mobile)',
        details: {
          description: 'Completed waste collection for Zone 2 - 85kg recyclable materials collected',
          beforeState: { status: 'In Progress' },
          afterState: {
            status: 'Completed',
            actualWeight: '85kg',
            wasteType: 'Recyclable',
            completionTime: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
            notes: 'Successful collection, all bins emptied'
          },
          reason: 'Routine collection completion'
        },
        severity: 'MEDIUM'
      }
    ];

    // Add mock logs in reverse chronological order (newest first)
    this.logs = mockLogs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  static getInstance(): AuditLogger {
    if (!AuditLogger.instance) {
      AuditLogger.instance = new AuditLogger();
    }
    return AuditLogger.instance;
  }

  // Log an audit event
  log(entry: Omit<AuditLogEntry, 'id' | 'timestamp'>): AuditLogEntry {
    const auditEntry: AuditLogEntry = {
      ...entry,
      id: `audit_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
    };

    this.logs.push(auditEntry);

    // Save to localStorage (in real app, this would be saved to database)
    try {
      localStorage.setItem('audit_logs', JSON.stringify(this.logs.slice(-1000))); // Keep last 1000 entries
    } catch (error) {
      console.error('Failed to save audit log:', error);
    }

    console.log('Audit Log:', auditEntry);
    return auditEntry;
  }

  // Get all logs with optional filtering
  getLogs(filters?: {
    actorId?: string;
    actionType?: AuditActionType;
    resourceType?: AuditResourceType;
    severity?: AuditSeverity;
    startDate?: string;
    endDate?: string;
    search?: string;
  }): AuditLogEntry[] {
    let filteredLogs = [...this.logs];

    if (filters) {
      if (filters.actorId) {
        filteredLogs = filteredLogs.filter(log => log.actorId === filters.actorId);
      }
      if (filters.actionType) {
        filteredLogs = filteredLogs.filter(log => log.actionType === filters.actionType);
      }
      if (filters.resourceType) {
        filteredLogs = filteredLogs.filter(log => log.resourceType === filters.resourceType);
      }
      if (filters.severity) {
        filteredLogs = filteredLogs.filter(log => log.severity === filters.severity);
      }
      if (filters.startDate) {
        filteredLogs = filteredLogs.filter(log => log.timestamp >= filters.startDate);
      }
      if (filters.endDate) {
        filteredLogs = filteredLogs.filter(log => log.timestamp <= filters.endDate);
      }
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        filteredLogs = filteredLogs.filter(log =>
          log.details.description.toLowerCase().includes(searchTerm) ||
          log.actorEmail.toLowerCase().includes(searchTerm) ||
          log.resourceName?.toLowerCase().includes(searchTerm) ||
          log.actionType.toLowerCase().includes(searchTerm)
        );
      }
    }

    // Sort by timestamp (newest first)
    return filteredLogs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  // Get logs with pagination
  getLogsPaginated(
    page: number = 1,
    pageSize: number = 50,
    filters?: Parameters<typeof this.getLogs>[0]
  ): { logs: AuditLogEntry[]; total: number; totalPages: number } {
    const allLogs = this.getLogs(filters);
    const total = allLogs.length;
    const totalPages = Math.ceil(total / pageSize);
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const logs = allLogs.slice(startIndex, endIndex);

    return { logs, total, totalPages };
  }

  // Get unique values for filters
  getFilterOptions(): {
    actors: Array<{ id: string; email: string; role: Role }>;
    actionTypes: AuditActionType[];
    resourceTypes: AuditResourceType[];
    severities: AuditSeverity[];
  } {
    const actors = new Map<string, { id: string; email: string; role: Role }>();
    const actionTypes = new Set<AuditActionType>();
    const resourceTypes = new Set<AuditResourceType>();
    const severities = new Set<AuditSeverity>();

    this.logs.forEach(log => {
      actors.set(log.actorId, {
        id: log.actorId,
        email: log.actorEmail,
        role: log.actorRole
      });
      actionTypes.add(log.actionType);
      resourceTypes.add(log.resourceType);
      severities.add(log.severity);
    });

    return {
      actors: Array.from(actors.values()),
      actionTypes: Array.from(actionTypes).sort(),
      resourceTypes: Array.from(resourceTypes).sort(),
      severities: Array.from(severities).sort()
    };
  }

  // Helper methods for common audit events
  logUserAction(
    actorId: string,
    actorEmail: string,
    actorRole: Role,
    actionType: AuditActionType,
    resourceType: AuditResourceType,
    resourceId: string,
    resourceName?: string,
    details: Omit<AuditDetails, 'beforeState' | 'afterState'> & { beforeState?: Record<string, unknown>; afterState?: Record<string, unknown> }
  ): AuditLogEntry {
    return this.log({
      actorId,
      actorEmail,
      actorRole,
      actionType,
      resourceType,
      resourceId,
      resourceName,
      ipAddress: this.getClientIP(),
      userAgent: navigator.userAgent,
      details: {
        description: details.description,
        beforeState: details.beforeState,
        afterState: details.afterState,
        metadata: details.metadata,
        reason: details.reason
      },
      severity: this.getSeverityForAction(actionType)
    });
  }

  private getClientIP(): string {
    // In a real application, this would be obtained from the server
    // For demo purposes, we'll use a placeholder
    return '192.168.1.100'; // This would be the actual client IP from server logs
  }

  private getSeverityForAction(actionType: AuditActionType): AuditSeverity {
    const highSeverityActions: AuditActionType[] = [
      'USER_DELETED',
      'USER_ROLE_CHANGED',
      'SETTINGS_UPDATED',
      'SYSTEM_MAINTENANCE'
    ];

    const criticalSeverityActions: AuditActionType[] = [
      'USER_LOGIN_FAILED'
    ];

    if (criticalSeverityActions.includes(actionType)) {
      return 'CRITICAL';
    } else if (highSeverityActions.includes(actionType)) {
      return 'HIGH';
    } else if (actionType.includes('CREATED') || actionType.includes('UPDATED')) {
      return 'MEDIUM';
    } else {
      return 'LOW';
    }
  }
}

// Export singleton instance
export const auditLogger = AuditLogger.getInstance();

// Helper function to get current user context (to be used throughout the app)
export const getCurrentUserContext = (): { actorId: string; actorEmail: string; actorRole: Role } | null => {
  const userStr = localStorage.getItem('trashtalk_user');
  if (userStr) {
    try {
      const user = JSON.parse(userStr) as { id?: string; email: string; role: Role; name?: string };
      return {
        actorId: user.id || user.email,
        actorEmail: user.email,
        actorRole: user.role
      };
    } catch (error) {
      console.error('Failed to parse user context:', error);
    }
  }
  return null;
};