import nodemailer from 'nodemailer';
import jwt from 'jsonwebtoken';
import { TransferTokenPayload } from '../../utils/types';

const createTransporter = () => {
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
        throw new Error('Missing SMTP credentials. Please check SMTP_USER and SMTP_PASS environment variables.');
    }

    return nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS.replace(/\s/g, ''),
        },
        pool: true,
        maxConnections: 5,
        maxMessages: 100,
        rateDelta: 20000,
        rateLimit: 5,
    });
};


export async function sendOwnershipTransferCompletionNotification(
    previousOwnerEmail: string,
    newOwnerEmail: string,
    previousOwnerName: string,
    newOwnerName: string,
    vin: string,
    transferDate: string,
    ccvrId: string
) {
    const appUrl = process.env.APP_URL || 'http://localhost:3000';
    const transporter = createTransporter();

    const previousOwnerMailOptions = {
        from: process.env.SMTP_FROM,
        to: previousOwnerEmail,
        subject: 'Vehicle Ownership Transfer Completed',
        html: `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Ownership Transfer Completed</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
            
            <h2>Vehicle Ownership Transfer Completed</h2>
            
            <p>Dear <strong>${previousOwnerName}</strong>,</p>
            
            <p>The ownership transfer for your vehicle with VIN <strong>${vin}</strong> has been successfully completed and approved by DVLA.</p>
            
            <h3>Transfer Details:</h3>
            <ul>
                <li><strong>Vehicle VIN:</strong> ${vin}</li>
                <li><strong>CCVR ID:</strong> ${ccvrId}</li>
                <li><strong>New Owner:</strong> ${newOwnerName}</li>
                <li><strong>Transfer Date:</strong> ${transferDate}</li>
            </ul>
            
            <p><strong>Important:</strong> You are no longer the registered owner of this vehicle. Any traffic violations, insurance claims, or legal matters related to this vehicle after ${transferDate} are the responsibility of the new owner.</p>
            
            <h3>What's Next?</h3>
            <ul>
                <li>Update your insurance provider about the transfer</li>
                <li>Keep this email as proof of successful transfer</li>
                <li>Contact DVLA if you notice any discrepancies</li>
            </ul>
            
            <p>For any questions, contact DVLA support:</p>
            <p>
                Phone: 0302 123 456<br>
                Email: support@dvla.gov.gh
            </p>
            
            <hr>
            
            <p><small>
                Reference: ${vin} | ${new Date().toLocaleDateString('en-GH')}<br>
                &copy; ${new Date().getFullYear()} Carsure. Do not reply to this email.
            </small></p>
            
        </body>
        </html>
        `,
    };

    const newOwnerMailOptions = {
        from: process.env.SMTP_FROM,
        to: newOwnerEmail,
        subject: 'Vehicle Ownership Transfer Completed - Welcome',
        html: `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Vehicle Ownership Received</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
            
            <h2>Congratulations! Vehicle Ownership Transfer Complete</h2>
            
            <p>Dear <strong>${newOwnerName}</strong>,</p>
            
            <p>You are now the registered owner of the vehicle with VIN <strong>${vin}</strong>. The ownership transfer has been successfully completed and approved by DVLA.</p>
            
            <h3>Vehicle Details:</h3>
            <ul>
                <li><strong>Vehicle VIN:</strong> ${vin}</li>
                <li><strong>CCVR ID:</strong> ${ccvrId}</li>
                <li><strong>Previous Owner:</strong> ${previousOwnerName}</li>
                <li><strong>Transfer Date:</strong> ${transferDate}</li>
            </ul>
            
            <h3>Important Next Steps:</h3>
            <ul>
                <li>Update your vehicle insurance immediately</li>
                <li>Register with your preferred insurance provider</li>
                <li>Keep this email as proof of ownership</li>
                <li>Ensure vehicle registration documents are updated</li>
            </ul>
            
            <p><strong>Account Access:</strong> You can now access your vehicle information and services at <a href="${appUrl}">${appUrl}</a></p>
            
            <p>For any questions or support, contact DVLA:</p>
            <p>
                Phone: 0302 123 456<br>
                Email: support@dvla.gov.gh<br>
                Help: <a href="${appUrl}/help">${appUrl}/help</a>
            </p>
            
            <hr>
            
            <p><small>
                Reference: ${vin} | ${new Date().toLocaleDateString('en-GH')}<br>
                &copy; ${new Date().getFullYear()} Carsure. Do not reply to this email.
            </small></p>
            
        </body>
        </html>
        `,
    };

    await Promise.all([
        transporter.sendMail(previousOwnerMailOptions),
        transporter.sendMail(newOwnerMailOptions)
    ]);
}



export async function sendOwnershipTransferInitiationLink(
    to: string,
    name: string,
    vin: string,
    ccvrId: string,
    id: string
) {
    const appUrl = process.env.APP_URL || 'http://localhost:3000';
    const transporter = createTransporter();
    const tokenPayload: TransferTokenPayload = {
        ccvrId,
        vin,
        vehicleId: id,
        ownerEmail: to,
        ownerName: name,
        type: 'ownership_transfer'
    };
    const transferToken = jwt.sign(
        tokenPayload,
        process.env.JWT_SECRET!,
        {
            expiresIn: '24h',
            issuer: 'carsure',
            audience: 'ownership-transfer'
        }
    );
    const transferFormLink = `${appUrl}/landing-page/transfer-ownership/initiate/${transferToken}`;

    const mailOptions = {
        from: process.env.SMTP_FROM,
        to,
        subject: 'Action Required: Initiate Vehicle Ownership Transfer',
        html: `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Initiate Vehicle Ownership Transfer</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
            
            <h2>Initiate Vehicle Ownership Transfer</h2>
            
            <p>Dear <strong>${name}</strong>,</p>
            
            <p>You have initiated a request to transfer the ownership of your vehicle with VIN: <strong>${vin}</strong> (CCVR ID: <strong>${ccvrId}</strong>).</p>
            
            <p>To proceed with the transfer, click the link below to securely enter the details of the new owner:</p>
            
            <div style="text-align: center; margin: 30px 0;">
                <a href="${transferFormLink}" 
                   style="background-color: #007bff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block; font-weight: bold;">
                   Continue Ownership Transfer
                </a>
            </div>
            
            <div style="background-color: #fff3cd; border: 1px solid #ffeaa7; border-radius: 5px; padding: 15px; margin: 20px 0;">
                <h3 style="margin-top: 0; color: #856404;">⚠️ Important Security Notice:</h3>
                <ul style="margin-bottom: 0;">
                    <li><strong>This link expires in 24 hours</strong> for your security</li>
                    <li>Do not share this link with unauthorized individuals</li>
                    <li>If you didn't request this transfer, please contact DVLA immediately</li>
                </ul>
            </div>
            
            <h3>What You'll Need:</h3>
            <ul>
                <li>New owner's National ID number</li>
                <li>New owner's full name and contact information</li>
                <li>Required supporting documentation</li>
                <li>Transfer reason and any additional notes</li>
            </ul>
            
            <h3>Process Overview:</h3>
            <ol>
                <li>Click the link above to access the secure transfer form</li>
                <li>Enter the new owner's details</li>
                <li>Upload required documentation</li>
                <li>Submit for DVLA review and approval</li>
            </ol>
            
            <h3>Need Help?</h3>
            <p>Contact DVLA support:</p>
            <p>
                📞 Phone: 0302 123 456<br>
                ✉️ Email: support@dvla.gov.gh<br>
                🌐 Help Center: <a href="${appUrl}/help">${appUrl}/help</a>
            </p>
            
            <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
            
            <p style="font-size: 12px; color: #666; margin-bottom: 0;">
                <strong>Reference:</strong> ${ccvrId} | ${new Date().toLocaleDateString('en-GH')}<br>
                <strong>Valid Until:</strong> ${new Date(Date.now() + 24 * 60 * 60 * 1000).toLocaleString('en-GH')}<br>
                &copy; ${new Date().getFullYear()} DVLA Ghana. This is an automated message - do not reply.
            </p>
            
        </body>
        </html>
        `,
    };

    await transporter.sendMail(mailOptions);
    return {
        tokenId: jwt.decode(transferToken) || 'unknown',
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000)
    };
}
