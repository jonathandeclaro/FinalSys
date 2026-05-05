import { personnel } from '../data/mockData';
import { WasteCollectionRequest } from '../contexts/RequestContext';

export interface NotificationResult {
  success: boolean;
  message: string;
  recipient: string;
  type: 'email' | 'sms';
}

// Mock notification service - in a real app, this would integrate with actual services
export class NotificationService {
  static async sendEmail(to: string, subject: string, body: string): Promise<NotificationResult> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    console.log(`📧 Email sent to ${to}:`, { subject, body });

    return {
      success: true,
      message: `Email sent successfully to ${to}`,
      recipient: to,
      type: 'email'
    };
  }

  static async sendSMS(to: string, message: string): Promise<NotificationResult> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800));

    console.log(`📱 SMS sent to ${to}:`, message);

    return {
      success: true,
      message: `SMS sent successfully to ${to}`,
      recipient: to,
      type: 'sms'
    };
  }

  static async notifyPersonnelAssignment(
    personnelIds: string[],
    request: WasteCollectionRequest
  ): Promise<NotificationResult[]> {
    const results: NotificationResult[] = [];

    for (const personnelId of personnelIds) {
      const person = personnel.find(p => p.id === personnelId);
      if (!person) continue;

      // Create email notification
      const emailSubject = `New Collection Assignment - ${request.wasteType}`;
      const emailBody = `
Dear ${person.name},

You have been assigned to handle a new waste collection request.

Request Details:
- Resident: ${request.userName}
- Address: ${request.address}
- Waste Type: ${request.wasteType}
- Quantity: ${request.quantity}
- Scheduled Date: ${new Date(request.scheduledDate).toLocaleDateString()}
- Additional Notes: ${request.additionalNotes || 'None'}

Please coordinate with the resident and complete the collection as scheduled.

Best regards,
Barangay Waste Management System
      `.trim();

      // Create SMS notification
      const smsMessage = `New assignment: ${request.wasteType} collection at ${request.address} on ${new Date(request.scheduledDate).toLocaleDateString()}. Contact: ${request.userName}`;

      try {
        // Send both email and SMS in parallel
        const [emailResult, smsResult] = await Promise.all([
          this.sendEmail(`${person.name.toLowerCase().replace(' ', '.')}@barangay.ph`, emailSubject, emailBody),
          this.sendSMS(`+63${Math.floor(Math.random() * 900000000) + 100000000}`, smsMessage) // Mock phone number
        ]);

        results.push(emailResult, smsResult);
      } catch (error) {
        console.error(`Failed to notify ${person.name}:`, error);
        results.push({
          success: false,
          message: `Failed to notify ${person.name}`,
          recipient: person.name,
          type: 'email'
        });
      }
    }

    return results;
  }



  static async notifyResidentCompletion(request: WasteCollectionRequest): Promise<NotificationResult[]> {
    const results: NotificationResult[] = [];

    // Email notification to resident
    const emailSubject = `Collection Completed - ${request.wasteType}`;
    const emailBody = `
Dear ${request.userName},

Your waste collection request has been completed successfully.

Collection Details:
- Waste Type: ${request.wasteType}
- Quantity: ${request.quantity}
- Date: ${new Date().toLocaleDateString()}

Thank you for your cooperation in keeping our barangay clean!

Best regards,
Barangay Waste Management Team
    `.trim();

    // SMS notification to resident
    const smsMessage = `Your ${request.wasteType} collection has been completed. Thank you for using our service!`;

    try {
      const [emailResult, smsResult] = await Promise.all([
        this.sendEmail(request.userEmail, emailSubject, emailBody),
        this.sendSMS(`+63${Math.floor(Math.random() * 900000000) + 100000000}`, smsMessage) // Mock phone number
      ]);

      results.push(emailResult, smsResult);
    } catch (error) {
      console.error(`Failed to notify resident ${request.userName}:`, error);
      results.push({
        success: false,
        message: `Failed to notify ${request.userName}`,
        recipient: request.userName,
        type: 'email'
      });
    }

    return results;
  }
}