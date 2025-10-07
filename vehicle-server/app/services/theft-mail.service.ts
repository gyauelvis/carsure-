import nodemailer from 'nodemailer';
import { Vehicle, VehicleOwner } from "../../generated/prisma";
import { TheftReport } from '../../generated/prisma';
import jwt from 'jsonwebtoken';

export class TheftConfirmationEmailService {
    private transporter: nodemailer.Transporter;

    constructor() {
        this.transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });
    }

    async sendTheftConfirmationEmail(data: TheftReport, ownerDetails: VehicleOwner, vehicleData: Vehicle): Promise<boolean> {
        console.log('Sending theft confirmation email for report:', data.id);
        try {
            const token = jwt.sign(
                {
                    id: data.id,
                    vin: data.vehicleID,
                    ownerID: data.ownerID,
                    type: 'theft_report'
                },
                process.env.JWT_SECRET!,
                {
                    expiresIn: '7d',
                    issuer: 'carsure',
                    audience: 'theft-report'
                }
            );

            console.log('Generated token for theft confirmation:', token);

            const baseUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
            const confirmUrl = `${baseUrl}/landing-page/report-theft/confirm/${token}`;
            const rejectUrl = `${baseUrl}/landing-page/report-theft/reject/${token}`;

            const mailOptions = {
                from: {
                    name: 'Carsure',
                    address: process.env.SMTP_USER || 'noreply@vehiclesecurity.com'
                },
                to: ownerDetails.email as string,
                subject: 'URGENT: Vehicle Theft Report Confirmation Required',
                html: this.generateEmailTemplate(vehicleData, ownerDetails, confirmUrl, rejectUrl, data),
                text: this.generateTextVersion(vehicleData, ownerDetails, confirmUrl, rejectUrl, data)
            };

            await this.transporter.sendMail(mailOptions);
            
            return true;

        } catch (error) {
            console.error('Error sending theft confirmation email:', error);
            return false;
        }
    }

    private generateEmailTemplate(data: Vehicle, owner: VehicleOwner, confirmUrl: string, rejectUrl: string, report: TheftReport): string {
        const vehicleInfo = `${data.year || ''} ${data.make || ''} ${data.model || ''}`.trim();
        return `
        <!DOCTYPE html>
        <html lang="en" style="box-sizing: border-box;">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Vehicle Theft Report Confirmation</title>
        </head>
        <body style="margin: 0; padding: 0;">
            <div style="padding: 6px 0 40px 0;">
                <table role="presentation" cellpadding="0" cellspacing="0" style="width: 100%; margin-left: auto; margin-right: auto; max-width: 680px;" width="100%">
                    <tbody>
                        <tr>
                            <td style="width: 100%; min-width: 100%;" width="100%">
                                <div style="font-family: sohne, 'Helvetica Neue', Helvetica, Arial, sans-serif; color: rgba(25, 25, 25, 1);">
                                    <div style="padding: 0 8px; max-width: 648px; width: 100%; box-sizing: border-box;">
                                        
                                        <!-- Header -->
                                        <h2 style="margin: 0; font-family: 'SF Pro Display', -apple-system, system-ui, BlinkMacSystemFont, Inter, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 32px; font-weight: 700; line-height: 1.2; color: #dc2626;">
                                            VEHICLE THEFT REPORT
                                        </h2>
                                        
                                        <h4 style="margin: 0; font-family: 'SF Pro Display', -apple-system, system-ui, BlinkMacSystemFont, Inter, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 18px; margin-top: 6px; margin-bottom: 24px; color: rgb(107, 107, 107); font-weight: 400; line-height: 1.4;">
                                            Immediate Confirmation Required
                                        </h4>

                                        <!-- Content -->
                                        <div style="line-height: 1.4; font-size: 16px; font-family: Georgia, serif; text-align: left;">
                                            
                                            <div style="text-align: left;">
                                                <p style="margin: 0; line-height: 1.6; margin-bottom: 20px;">
                                                    <strong>Dear ${owner.name},</strong>
                                                </p>
                                                
                                                <p style="margin: 0; line-height: 1.6; margin-bottom: 20px;">
                                                    We have received a theft report for a vehicle associated with your account. <strong>This requires immediate attention.</strong>
                                                </p>
                                            </div>

                                            <!-- Vehicle Info Box -->
                                            <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
                                                <h3 style="margin: 0; font-family: 'SF Pro Display', -apple-system, system-ui, BlinkMacSystemFont, Inter, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-weight: 700; line-height: 1.3; font-size: 20px; color: rgb(51, 51, 50); margin-bottom: 15px;">
                                                    Vehicle Information
                                                </h3>
                                                <p style="margin: 0; line-height: 1.6; margin-bottom: 10px;"><strong>VIN:</strong> ${data.vin}</p>
                                                ${vehicleInfo ? `<p style="margin: 0; line-height: 1.6; margin-bottom: 10px;"><strong>Vehicle:</strong> ${vehicleInfo}</p>` : ''}
                                                ${data.license_plate ? `<p style="margin: 0; line-height: 1.6; margin-bottom: 10px;"><strong>License Plate:</strong> ${data.license_plate}</p>` : ''}
                                                <p style="margin: 0; line-height: 1.6;"><strong>Report Date:</strong> ${report.createdAt.toLocaleDateString()}</p>
                                            </div>

                                            <!-- Theft Details -->
                                            <div style="background: #fef3c7; border: 1px solid #f59e0b; padding: 20px; border-radius: 8px; margin: 20px 0;">
                                                <h3 style="margin: 0; font-family: 'SF Pro Display', -apple-system, system-ui, BlinkMacSystemFont, Inter, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-weight: 700; line-height: 1.3; font-size: 20px; color: rgb(51, 51, 50); margin-bottom: 15px;">
                                                    Theft Details
                                                </h3>
                                                <p style="margin: 0; line-height: 1.6;">${report.description}</p>
                                            </div>

                                            <div style="text-align: left;">
                                                <h3 style="margin: 0; font-family: 'SF Pro Display', -apple-system, system-ui, BlinkMacSystemFont, Inter, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-weight: 700; line-height: 1.3; font-size: 24px; color: rgb(51, 51, 50); margin-bottom: 20px; margin-top: 24px;">
                                                What You Need to Do:
                                                </h3>
                                                
                                                <p style="margin: 0; line-height: 1.6; margin-bottom: 20px;">
                                                    Please confirm whether this vehicle has actually been stolen by clicking one of the buttons below:
                                                </p>
                                            </div>

                                            <!-- Action Buttons -->
                                            <div style="text-align: center; margin: 30px 0;">
                                                <a href="${confirmUrl}" style="box-sizing: border-box; font-weight: 500; display: inline-block; text-align: center; font-size: 16px; line-height: 20px; text-decoration: none; padding: 12px 24px; background: #dc2626; color: white; border-radius: 8px; margin: 10px;">
                                                    YES, MY VEHICLE WAS STOLEN
                                                </a>
                                                <br>
                                                <a href="${rejectUrl}" style="box-sizing: border-box; font-weight: 500; display: inline-block; text-align: center; font-size: 16px; line-height: 20px; text-decoration: none; padding: 12px 24px; background: #6b7280; color: white; border-radius: 8px; margin: 10px;">
                                                    NO, THIS IS A FALSE REPORT
                                                </a>
                                            </div>

                                            <!-- Important Notice -->
                                            <div style="background: #fef3c7; border: 1px solid #f59e0b; padding: 20px; border-radius: 8px; margin: 20px 0;">
                                                <p style="margin: 0; line-height: 1.6;">
                                                    <strong>Important:</strong> This confirmation link will expire in 7 days. If you don't respond, the report will be automatically flagged for review.
                                                </p>
                                            </div>

                                            <div style="text-align: left;">
                                                <h3 style="margin: 0; font-family: 'SF Pro Display', -apple-system, system-ui, BlinkMacSystemFont, Inter, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-weight: 700; line-height: 1.3; font-size: 24px; color: rgb(51, 51, 50); margin-bottom: 20px; margin-top: 24px;">
                                                    What Happens Next:
                                                </h3>
                                            </div>

                                            <ul style="margin: 0; padding: initial; list-style: disc; padding-left: 0px;">
                                                <li style="line-height: 1.6; text-align: left; margin-bottom: 10px; margin-left: 30px;">
                                                    <p style="margin: 0; line-height: 1.6; margin-bottom: 20px;">
                                                        <strong>If you confirm:</strong> We'll immediately alert authorities and activate our vehicle recovery system
                                                    </p>
                                                </li>
                                                <li style="line-height: 1.6; text-align: left; margin-bottom: 10px; margin-left: 30px;">
                                                    <p style="margin: 0; line-height: 1.6; margin-bottom: 20px;">
                                                        <strong>If you reject:</strong> The report will be marked as false and the reporter will be notified
                                                    </p>
                                                </li>
                                                <li style="line-height: 1.6; text-align: left; margin-bottom: 10px; margin-left: 30px;">
                                                    <p style="margin: 0; line-height: 1.6; margin-bottom: 20px;">
                                                        <strong>If no response:</strong> The report will be escalated for manual review after 7 days
                                                    </p>
                                                </li>
                                            </ul>

                                            <div style="text-align: left;">
                                                <p style="margin: 0; line-height: 1.6; margin-bottom: 20px;">
                                                    <strong>If you have any questions or concerns, please contact our support team immediately.</strong>
                                                </p>
                                                
                                                <p style="margin: 0; line-height: 1.6; margin-bottom: 20px;">
                                                    Stay safe,<br>
                                                    <strong>Carsure Security Team</strong>
                                                </p>
                                            </div>

                                            <div style="line-height: 0; text-align: center; padding: 4px 0 24px;">
                                                <span style="font-size: 22px; font-weight: 500; margin-right: 20px;">·</span>
                                                <span style="font-size: 22px; font-weight: 500; margin-right: 20px;">·</span>
                                                <span style="font-size: 22px; font-weight: 500;">·</span>
                                            </div>
                                        </div>

                                        <!-- Footer -->
                                        <div style="margin-top: 24px; border-top: 1px solid rgba(0, 0, 0, 0.1); padding: 26px 0 0;">
                                            <div style="text-align: center;">
                                                <div style="font-weight: 400; color: rgba(41, 41, 41, 1); line-height: 20px; font-size: 13px;">
                                                    <div>
                                                        This is an automated security alert from Carsure Vehicle Security System<br>
                                                        Report ID: ${report.id} | ${report.createdAt.toLocaleDateString()}
                                                    </div>
                                                    <br>
                                                    <div>
                                                        If you believe this email was sent in error, please contact support immediately.
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </body>
        </html>
        `;
    }

    private generateTextVersion(data: Vehicle, owner: VehicleOwner, confirmUrl: string, rejectUrl: string, report: TheftReport): string {
        const vehicleInfo = `${data.year || ''} ${data.make || ''} ${data.model || ''}`.trim();

        return `
URGENT: VEHICLE THEFT REPORT CONFIRMATION REQUIRED

Dear ${owner.name},

We have received a theft report for your vehicle. This requires immediate attention.

VEHICLE INFORMATION:
- VIN: ${data.vin}
${vehicleInfo ? `- Vehicle: ${vehicleInfo}` : ''}
${data.license_plate ? `- License Plate: ${data.license_plate}` : ''}
- Report Date: ${report.createdAt.toLocaleDateString()}

THEFT DETAILS:
${report.description}

WHAT YOU NEED TO DO:
Please confirm whether this vehicle has actually been stolen by visiting one of these links:

CONFIRM THEFT: ${confirmUrl}
REJECT REPORT: ${rejectUrl}

IMPORTANT: This confirmation link expires in 7 days.

WHAT HAPPENS NEXT:
- If you confirm: We'll alert authorities and activate vehicle recovery
- If you reject: The report will be marked as false
- If no response: Report will be escalated for review after 7 days

If you have questions, contact support immediately.

Report ID: ${report.id}
Carsure Vehicle Security System
        `;
    }

    async verifyEmailConfiguration(): Promise<boolean> {
        try {
            await this.transporter.verify();
            console.log('Email configuration verified successfully');
            return true;
        } catch (error) {
            console.error('Email configuration error:', error);
            return false;
        }
    }
}