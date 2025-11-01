const nodemailer = require('nodemailer');
const { promisify } = require('util');

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransporter({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

// Email templates
const emailTemplates = {
  verification: (verificationUrl, firstName) => ({
    subject: 'Verify Your RENTup Account',
    html: `
      <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
        <div style="background-color: #f8f9fa; padding: 20px; text-align: center;">
          <h1 style="color: #2c3e50; margin: 0;">Welcome to RENTup!</h1>
        </div>
        
        <div style="padding: 30px;">
          <h2 style="color: #34495e;">Hello ${firstName},</h2>
          
          <p style="font-size: 16px; line-height: 1.6; color: #555;">
            Thank you for registering with RENTup! To complete your account setup and start renting vehicles, please verify your email address by clicking the button below.
          </p>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${verificationUrl}" 
               style="background-color: #3498db; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
              Verify Email Address
            </a>
          </div>
          
          <p style="font-size: 14px; color: #777; margin-top: 30px;">
            If you didn't create this account, please ignore this email.
          </p>
          
          <p style="font-size: 14px; color: #777;">
            This link will expire in 24 hours for security reasons.
          </p>
        </div>
        
        <div style="background-color: #ecf0f1; padding: 20px; text-align: center; font-size: 12px; color: #777;">
          <p>© 2024 RENTup. All rights reserved.</p>
          <p>This is an automated message, please do not reply.</p>
        </div>
      </div>
    `
  }),

  passwordReset: (resetUrl, firstName) => ({
    subject: 'Reset Your RENTup Password',
    html: `
      <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
        <div style="background-color: #f8f9fa; padding: 20px; text-align: center;">
          <h1 style="color: #2c3e50; margin: 0;">Password Reset Request</h1>
        </div>
        
        <div style="padding: 30px;">
          <h2 style="color: #34495e;">Hello ${firstName},</h2>
          
          <p style="font-size: 16px; line-height: 1.6; color: #555;">
            We received a request to reset your RENTup account password. Click the button below to set a new password.
          </p>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${resetUrl}" 
               style="background-color: #e74c3c; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
              Reset Password
            </a>
          </div>
          
          <p style="font-size: 14px; color: #777; margin-top: 30px;">
            If you didn't request this password reset, please ignore this email. Your password will remain unchanged.
          </p>
          
          <p style="font-size: 14px; color: #777;">
            This link will expire in 10 minutes for security reasons.
          </p>
        </div>
        
        <div style="background-color: #ecf0f1; padding: 20px; text-align: center; font-size: 12px; color: #777;">
          <p>© 2024 RENTup. All rights reserved.</p>
          <p>This is an automated message, please do not reply.</p>
        </div>
      </div>
    `
  }),

  bookingConfirmation: (booking, user) => ({
    subject: `Booking Confirmed - ${booking.vehicle.name}`,
    html: `
      <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
        <div style="background-color: #2ecc71; padding: 20px; text-align: center;">
          <h1 style="color: white; margin: 0;">Booking Confirmed!</h1>
        </div>
        
        <div style="padding: 30px;">
          <h2 style="color: #34495e;">Hello ${user.firstName},</h2>
          
          <p style="font-size: 16px; line-height: 1.6; color: #555;">
            Your booking has been confirmed! Here are your booking details:
          </p>
          
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <h3 style="color: #2c3e50; margin-top: 0;">Booking Details</h3>
            <p><strong>Booking ID:</strong> ${booking._id}</p>
            <p><strong>Vehicle:</strong> ${booking.vehicle.name}</p>
            <p><strong>Pickup Date:</strong> ${new Date(booking.pickupDate).toLocaleDateString()}</p>
            <p><strong>Dropoff Date:</strong> ${new Date(booking.dropoffDate).toLocaleDateString()}</p>
            <p><strong>Total Amount:</strong> ₹${booking.totalAmount}</p>
            <p><strong>Status:</strong> ${booking.status}</p>
          </div>
          
          <div style="background-color: #fff3cd; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <h4 style="color: #856404; margin-top: 0;">Important Notes:</h4>
            <ul style="color: #856404; padding-left: 20px;">
              <li>Please carry your driving license and KYC documents</li>
              <li>Vehicle inspection will be done at pickup</li>
              <li>Security deposit: ₹${booking.securityDeposit}</li>
            </ul>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.FRONTEND_URL}/bookings/${booking._id}" 
               style="background-color: #3498db; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
              View Booking Details
            </a>
          </div>
        </div>
        
        <div style="background-color: #ecf0f1; padding: 20px; text-align: center; font-size: 12px; color: #777;">
          <p>© 2024 RENTup. All rights reserved.</p>
          <p>Need help? Contact us at support@rentup.com</p>
        </div>
      </div>
    `
  }),

  bookingCancellation: (booking, user) => ({
    subject: `Booking Cancelled - ${booking.vehicle.name}`,
    html: `
      <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
        <div style="background-color: #e74c3c; padding: 20px; text-align: center;">
          <h1 style="color: white; margin: 0;">Booking Cancelled</h1>
        </div>
        
        <div style="padding: 30px;">
          <h2 style="color: #34495e;">Hello ${user.firstName},</h2>
          
          <p style="font-size: 16px; line-height: 1.6; color: #555;">
            Your booking has been cancelled. Here are the details:
          </p>
          
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <h3 style="color: #2c3e50; margin-top: 0;">Cancelled Booking Details</h3>
            <p><strong>Booking ID:</strong> ${booking._id}</p>
            <p><strong>Vehicle:</strong> ${booking.vehicle.name}</p>
            <p><strong>Pickup Date:</strong> ${new Date(booking.pickupDate).toLocaleDateString()}</p>
            <p><strong>Dropoff Date:</strong> ${new Date(booking.dropoffDate).toLocaleDateString()}</p>
            <p><strong>Total Amount:</strong> ₹${booking.totalAmount}</p>
            <p><strong>Cancellation Reason:</strong> ${booking.cancellationReason || 'Not specified'}</p>
          </div>
          
          <div style="background-color: #d4edda; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <h4 style="color: #155724; margin-top: 0;">Refund Information:</h4>
            <p style="color: #155724; margin: 5px 0;">
              Your refund will be processed within 5-7 business days according to our cancellation policy.
            </p>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.FRONTEND_URL}/vehicles" 
               style="background-color: #3498db; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
              Browse Vehicles
            </a>
          </div>
        </div>
        
        <div style="background-color: #ecf0f1; padding: 20px; text-align: center; font-size: 12px; color: #777;">
          <p>© 2024 RENTup. All rights reserved.</p>
          <p>Need help? Contact us at support@rentup.com</p>
        </div>
      </div>
    `
  }),

  kycApproval: (user) => ({
    subject: 'KYC Verification Approved',
    html: `
      <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
        <div style="background-color: #2ecc71; padding: 20px; text-align: center;">
          <h1 style="color: white; margin: 0;">KYC Approved!</h1>
        </div>
        
        <div style="padding: 30px;">
          <h2 style="color: #34495e;">Hello ${user.firstName},</h2>
          
          <p style="font-size: 16px; line-height: 1.6; color: #555;">
            Great news! Your KYC verification has been approved. You can now enjoy all RENTup services without any restrictions.
          </p>
          
          <div style="background-color: #d4edda; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <h3 style="color: #155724; margin-top: 0;">What's Next?</h3>
            <ul style="color: #155724; padding-left: 20px;">
              <li>Book any vehicle instantly</li>
              <li>Access premium vehicles</li>
              <li>Enjoy faster checkout process</li>
              <li>Higher booking limits</li>
            </ul>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.FRONTEND_URL}/vehicles" 
               style="background-color: #3498db; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
              Start Booking
            </a>
          </div>
        </div>
        
        <div style="background-color: #ecf0f1; padding: 20px; text-align: center; font-size: 12px; color: #777;">
          <p>© 2024 RENTup. All rights reserved.</p>
        </div>
      </div>
    `
  }),

  kycRejection: (user, reason) => ({
    subject: 'KYC Verification - Additional Information Required',
    html: `
      <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
        <div style="background-color: #f39c12; padding: 20px; text-align: center;">
          <h1 style="color: white; margin: 0;">KYC Review Required</h1>
        </div>
        
        <div style="padding: 30px;">
          <h2 style="color: #34495e;">Hello ${user.firstName},</h2>
          
          <p style="font-size: 16px; line-height: 1.6; color: #555;">
            We've reviewed your KYC documents and need some additional information to complete the verification process.
          </p>
          
          <div style="background-color: #fff3cd; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <h3 style="color: #856404; margin-top: 0;">Reason for Review:</h3>
            <p style="color: #856404;">${reason}</p>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.FRONTEND_URL}/profile/kyc" 
               style="background-color: #3498db; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
              Update KYC Documents
            </a>
          </div>
        </div>
        
        <div style="background-color: #ecf0f1; padding: 20px; text-align: center; font-size: 12px; color: #777;">
          <p>© 2024 RENTup. All rights reserved.</p>
          <p>Need help? Contact us at support@rentup.com</p>
        </div>
      </div>
    `
  })
};

// Send email function
const sendEmail = async (to, template, data = {}) => {
  try {
    const transporter = createTransporter();
    const emailContent = emailTemplates[template](data.url || data.resetUrl || data.verificationUrl, data.firstName || data.user?.firstName, data.booking, data.user, data.reason);
    
    const mailOptions = {
      from: `"RENTup" <${process.env.EMAIL_FROM}>`,
      to,
      subject: emailContent.subject,
      html: emailContent.html
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Email sending error:', error);
    return { success: false, error: error.message };
  }
};

// Specific email functions
const sendVerificationEmail = async (email, token) => {
  const verificationUrl = `${process.env.FRONTEND_URL}/verify-email?token=${token}`;
  return sendEmail(email, 'verification', { verificationUrl });
};

const sendResetPasswordEmail = async (email, token, firstName) => {
  const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${token}`;
  return sendEmail(email, 'passwordReset', { resetUrl, firstName });
};

const sendBookingConfirmationEmail = async (email, booking, user) => {
  return sendEmail(email, 'bookingConfirmation', { booking, user });
};

const sendBookingCancellationEmail = async (email, booking, user) => {
  return sendEmail(email, 'bookingCancellation', { booking, user });
};

const sendKYCApprovalEmail = async (email, user) => {
  return sendEmail(email, 'kycApproval', { user });
};

const sendKYCRejectionEmail = async (email, user, reason) => {
  return sendEmail(email, 'kycRejection', { user, reason });
};

// Bulk email function
const sendBulkEmail = async (recipients, template, data = {}) => {
  const results = [];
  
  for (const recipient of recipients) {
    try {
      const result = await sendEmail(recipient, template, data);
      results.push({ email: recipient, ...result });
    } catch (error) {
      results.push({ email: recipient, success: false, error: error.message });
    }
  }
  
  return results;
};

// Email queue management (for high-volume scenarios)
const emailQueue = [];
let isProcessingQueue = false;

const addToEmailQueue = (email, template, data) => {
  emailQueue.push({ email, template, data, timestamp: Date.now() });
  processEmailQueue();
};

const processEmailQueue = async () => {
  if (isProcessingQueue || emailQueue.length === 0) return;
  
  isProcessingQueue = true;
  
  while (emailQueue.length > 0) {
    const emailJob = emailQueue.shift();
    try {
      await sendEmail(emailJob.email, emailJob.template, emailJob.data);
      console.log(`Email sent to ${emailJob.email}`);
    } catch (error) {
      console.error(`Failed to send email to ${emailJob.email}:`, error);
    }
    
    // Add delay between emails to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  
  isProcessingQueue = false;
};

module.exports = {
  sendEmail,
  sendVerificationEmail,
  sendResetPasswordEmail,
  sendBookingConfirmationEmail,
  sendBookingCancellationEmail,
  sendKYCApprovalEmail,
  sendKYCRejectionEmail,
  sendBulkEmail,
  addToEmailQueue,
  emailTemplates
};
