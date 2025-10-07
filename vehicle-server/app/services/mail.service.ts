import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

export async function sendWelcomeEmail(to: string, name: string, password: string) {
    const appUrl = process.env.APP_URL || 'http://localhost:3000';
    const mailOptions = {
        from: process.env.SMTP_FROM,
        to,
        subject: 'Your Portal Credentials Are Ready',
        html: `
      <h2>Welcome, ${name}!</h2>
      <p>Your account has been created. Please use the credentials below to log in:</p>
      <ul>
        <li><strong>Email:</strong> ${to}</li>
        <li><strong>Password:</strong> ${password}</li>
      </ul>
      <p><a href=${appUrl}/login>Click here to log in</a> and change your password immediately.</p>
    `,
    };

    await transporter.sendMail(mailOptions);
}

export async function sendInstructionsToImporterEmail(to: string, name: string, ccvr_id: string) {
    const appUrl = process.env.APP_URL || 'http://localhost:3000';
    const mailOptions = {
        from: process.env.SMTP_FROM,
        to,
        subject: 'Vehicle Registration Complete - Next Steps Required',
        html: `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Vehicle Registration Complete</title>
        </head>
        <body>
            <h1>Vehicle Registration Complete</h1>
            
            <p>Dear ${name},</p>
            
            <p>Your vehicle has been successfully registered in the Carsure system.</p>
            
            <p><strong>Your CCVR ID: ${ccvr_id}</strong></p>
            
            <p>Keep this ID safe - you'll need it for the next steps.</p>
            
            <h2>Next Steps</h2>
            
            <p><strong>1. Email Confirmation</strong><br>
            This email serves as your CCVR confirmation. Save it for your records.</p>
            
            <p><strong>2. Complete Ownership Form</strong><br>
            Visit the DVLA portal and fill out the vehicle ownership form with your details.<br>
            <a href="${appUrl}/landing-page/owner-form">Go to DVLA Portal</a></p>
            
            <h2>Need Help?</h2>
            
            <p>Phone: 0302 123 456<br>
            Email: support@dvla.gov.gh<br>
            Help Portal: <a href="${appUrl}/help">${appUrl}/help</a><br>
            Visit your nearest DVLA office</p>
            
            <hr>
            
            <p><small>This is an automated message from the DVLA Vehicle Registration System.<br>
            Please do not reply to this email.<br>
            CCVR ID: ${ccvr_id} | Generated on ${new Date().toLocaleDateString()}</small></p>
        </body>
        </html>
        `,
    };

    await transporter.sendMail(mailOptions);
}


export async function sendLicensePlateAssignmentEmail(
    to: string,
    name: string,
    licensePlate: string,
    vehicleDetails: { make: string; model: string; year: number; vin: string }
) {
    const appUrl = process.env.APP_URL || 'http://localhost:3000';
    const mailOptions = {
        from: process.env.SMTP_FROM,
        to,
        subject: 'License Plate Assigned - Vehicle Registration Complete',
        html: `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>License Plate Assigned</title>
        </head>
        <body>
            <h1>License Plate Assigned</h1>
            <p>Your vehicle registration is now complete</p>
            
            <p>Dear ${name},</p>
            
            <p>Your vehicle has successfully passed inspection and has been assigned an official Ghana license plate.</p>
            
            <p><strong>Your License Plate: ${licensePlate}</strong></p>
            
            <h2>Vehicle Details</h2>
            <p><strong>Make:</strong> ${vehicleDetails.make}</p>
            <p><strong>Model:</strong> ${vehicleDetails.model}</p>
            <p><strong>Year:</strong> ${vehicleDetails.year}</p>
            <p><strong>VIN:</strong> ${vehicleDetails.vin}</p>
            <p><strong>Status:</strong> Registered</p>
            
            <h2>Next Steps</h2>
            
            <p><strong>1. Physical License Plate Collection</strong><br>
            Your physical license plates are ready for collection. Please visit any DVLA office with:</p>
            <ul>
                <li>Valid ID (Ghana Card, Passport, or Driver's License)</li>
                <li>This email confirmation</li>
                <li>Vehicle inspection report</li>
                <li>Payment receipt (if applicable)</li>
            </ul>
            
            <p><strong>2. Installation Requirement</strong><br>
            Install your license plates within 7 days of collection to comply with road traffic regulations.</p>
            
            <p><strong>3. Vehicle Documentation</strong><br>
            Keep this email as proof of registration until you receive your official vehicle registration certificate.</p>
            
            <h2>DVLA Office Information</h2>
            
            <p><strong>Main Office - Accra</strong><br>
            Liberation Road, Accra<br>
            Monday - Friday: 8:00 AM - 5:00 PM<br>
            Phone: 0302 123 456</p>
            
            <p><strong>Regional Offices</strong><br>
            Kumasi, Tamale, Cape Coast, and other regional capitals<br>
            <a href="${appUrl}/office-locations">Find Nearest Office</a></p>
            
            <p><strong>Collection Hours:</strong> Monday - Friday, 8:00 AM - 4:00 PM<br>
            Note: Offices are closed on public holidays</p>
            
            <h2>Need Assistance?</h2>
            
            <p><strong>DVLA Customer Service</strong><br>
            Phone: 0302 123 456<br>
            Email: support@dvla.gov.gh<br>
            Help Portal: <a href="${appUrl}/help">${appUrl}/help</a></p>
            
            <p><strong>Track Your Registration:</strong><br>
            <a href="${appUrl}/track-vehicle?plate=${licensePlate}">Track Vehicle Status</a></p>
            
            <h2>Important Reminders</h2>
            <ul>
                <li>Your license plate number is <strong>${licensePlate}</strong> - memorize it</li>
                <li>Collect your physical plates within 30 days</li>
                <li>Install plates within 7 days of collection</li>
                <li>Keep this email until you receive your registration certificate</li>
                <li>Renew your vehicle registration annually</li>
            </ul>
            
            <p>Thank you for using the DVLA vehicle registration system.</p>
            
            <p>Best regards,<br>
            <strong>Ghana DVLA</strong><br>
            Vehicle Registration Department</p>
            
            <hr>
            
            <p><small>This is an automated message from the DVLA Vehicle Registration System.<br>
            Please do not reply to this email.<br>
            License Plate: ${licensePlate} | VIN: ${vehicleDetails.vin} | Generated on ${new Date().toLocaleDateString()}<br>
            For inquiries, contact support@dvla.gov.gh or visit your nearest DVLA office.</small></p>
        </body>
        </html>
        `,
    };

    await transporter.sendMail(mailOptions);
}