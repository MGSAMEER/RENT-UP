const crypto = require('crypto');
const twilio = require('twilio');

// Twilio client
const twilioClient = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

// Generate OTP
const generateOTP = (length = 6) => {
  const digits = '0123456789';
  let otp = '';
  
  for (let i = 0; i < length; i++) {
    otp += digits[Math.floor(Math.random() * 10)];
  }
  
  return otp;
};

// Hash OTP for storage
const hashOTP = (otp) => {
  return crypto.createHash('sha256').update(otp).digest('hex');
};

// Verify OTP
const verifyOTP = (inputOTP, hashedOTP) => {
  const hashedInput = hashOTP(inputOTP);
  return hashedInput === hashedOTP;
};

// Send OTP via SMS using Twilio
const sendSMSOTP = async (phoneNumber, otp) => {
  try {
    const message = await twilioClient.messages.create({
      body: `Your RENTup verification code is: ${otp}. Valid for 5 minutes. Do not share this code with anyone.`,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: phoneNumber
    });
    
    console.log('SMS sent successfully:', message.sid);
    return { success: true, messageId: message.sid };
  } catch (error) {
    console.error('SMS sending error:', error);
    return { success: false, error: error.message };
  }
};

// Send OTP via WhatsApp (if Twilio WhatsApp is configured)
const sendWhatsAppOTP = async (phoneNumber, otp) => {
  try {
    const message = await twilioClient.messages.create({
      body: `Your RENTup verification code is: ${otp}. Valid for 5 minutes. Do not share this code with anyone.`,
      from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER}`,
      to: `whatsapp:${phoneNumber}`
    });
    
    console.log('WhatsApp message sent successfully:', message.sid);
    return { success: true, messageId: message.sid };
  } catch (error) {
    console.error('WhatsApp sending error:', error);
    return { success: false, error: error.message };
  }
};

// Create OTP and send via SMS
const createAndSendOTP = async (phoneNumber, method = 'sms') => {
  try {
    const otp = generateOTP();
    const hashedOTP = hashOTP(otp);
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes
    
    let sendResult;
    if (method === 'whatsapp') {
      sendResult = await sendWhatsAppOTP(phoneNumber, otp);
    } else {
      sendResult = await sendSMSOTP(phoneNumber, otp);
    }
    
    if (sendResult.success) {
      return {
        success: true,
        hashedOTP,
        expiresAt,
        messageId: sendResult.messageId
      };
    } else {
      return {
        success: false,
        error: sendResult.error
      };
    }
  } catch (error) {
    console.error('OTP creation error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Resend OTP with rate limiting
const resendOTP = async (phoneNumber, lastSentTime, method = 'sms') => {
  const now = Date.now();
  const timeSinceLastSend = now - lastSentTime;
  const minWaitTime = 60 * 1000; // 1 minute
  
  if (timeSinceLastSend < minWaitTime) {
    const waitTime = Math.ceil((minWaitTime - timeSinceLastSend) / 1000);
    return {
      success: false,
      error: `Please wait ${waitTime} seconds before requesting another OTP`
    };
  }
  
  return await createAndSendOTP(phoneNumber, method);
};

// Format phone number for international format
const formatPhoneNumber = (phoneNumber, defaultCountryCode = '+91') => {
  // Remove all non-digit characters
  const cleaned = phoneNumber.replace(/\D/g, '');
  
  // If number doesn't start with country code, add default
  if (!cleaned.startsWith('91') && cleaned.length === 10) {
    return `${defaultCountryCode}${cleaned}`;
  }
  
  // If number starts with country code but no +, add +
  if (cleaned.startsWith('91') && cleaned.length === 12) {
    return `+${cleaned}`;
  }
  
  // If number already has +, return as is
  if (phoneNumber.startsWith('+')) {
    return phoneNumber;
  }
  
  return phoneNumber;
};

// Validate phone number format
const validatePhoneNumber = (phoneNumber) => {
  // Basic validation for international phone numbers
  const phoneRegex = /^\+[1-9]\d{1,14}$/;
  return phoneRegex.test(phoneNumber);
};

// Create OTP for testing (in development mode)
const createTestOTP = () => {
  if (process.env.NODE_ENV === 'development') {
    return {
      otp: '123456',
      hashedOTP: hashOTP('123456'),
      expiresAt: new Date(Date.now() + 5 * 60 * 1000)
    };
  }
  return null;
};

// Send OTP email as fallback
const sendOTPEmail = async (email, otp) => {
  const nodemailer = require('nodemailer');
  
  const transporter = nodemailer.createTransporter({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
  
  const mailOptions = {
    from: `"RENTup" <${process.env.EMAIL_FROM}>`,
    to: email,
    subject: 'Your RENTup Verification Code',
    html: `
      <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
        <div style="background-color: #f8f9fa; padding: 20px; text-align: center;">
          <h1 style="color: #2c3e50; margin: 0;">Verification Code</h1>
        </div>
        
        <div style="padding: 30px; text-align: center;">
          <h2 style="color: #34495e;">Your verification code is:</h2>
          
          <div style="background-color: #3498db; color: white; padding: 20px; border-radius: 5px; margin: 20px 0; font-size: 24px; font-weight: bold; letter-spacing: 5px;">
            ${otp}
          </div>
          
          <p style="font-size: 16px; color: #555; margin-top: 20px;">
            This code will expire in 5 minutes. Please do not share this code with anyone.
          </p>
          
          <p style="font-size: 14px; color: #777; margin-top: 30px;">
            If you didn't request this code, please ignore this email.
          </p>
        </div>
        
        <div style="background-color: #ecf0f1; padding: 20px; text-align: center; font-size: 12px; color: #777;">
          <p>© 2024 RENTup. All rights reserved.</p>
          <p>This is an automated message, please do not reply.</p>
        </div>
      </div>
    `
  };
  
  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('OTP email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('OTP email sending error:', error);
    return { success: false, error: error.message };
  }
};

// Multi-channel OTP sending (SMS + Email)
const sendMultiChannelOTP = async (phoneNumber, email, otp) => {
  const results = {
    sms: null,
    email: null,
    success: false
  };
  
  // Send SMS
  if (phoneNumber) {
    results.sms = await sendSMSOTP(phoneNumber, otp);
  }
  
  // Send Email as backup
  if (email) {
    results.email = await sendOTPEmail(email, otp);
  }
  
  // Consider successful if at least one channel works
  results.success = (results.sms?.success || results.email?.success);
  
  return results;
};

// Rate limiting for OTP requests
const otpRateLimit = new Map();

const checkOTPRateLimit = (identifier, maxAttempts = 5, windowMs = 15 * 60 * 1000) => {
  const now = Date.now();
  const key = `otp:${identifier}`;
  
  if (!otpRateLimit.has(key)) {
    otpRateLimit.set(key, { count: 1, firstRequest: now });
    return { allowed: true, remaining: maxAttempts - 1 };
  }
  
  const data = otpRateLimit.get(key);
  
  // Reset window if expired
  if (now - data.firstRequest > windowMs) {
    otpRateLimit.set(key, { count: 1, firstRequest: now });
    return { allowed: true, remaining: maxAttempts - 1 };
  }
  
  // Check if limit exceeded
  if (data.count >= maxAttempts) {
    const resetTime = data.firstRequest + windowMs;
    return { 
      allowed: false, 
      remaining: 0, 
      resetTime,
      waitTime: Math.ceil((resetTime - now) / 1000)
    };
  }
  
  // Increment count
  data.count++;
  otpRateLimit.set(key, data);
  
  return { allowed: true, remaining: maxAttempts - data.count };
};

// Clear rate limit for testing
const clearOTPRateLimit = (identifier) => {
  const key = `otp:${identifier}`;
  otpRateLimit.delete(key);
};

module.exports = {
  generateOTP,
  hashOTP,
  verifyOTP,
  sendSMSOTP,
  sendWhatsAppOTP,
  sendOTPEmail,
  createAndSendOTP,
  resendOTP,
  formatPhoneNumber,
  validatePhoneNumber,
  createTestOTP,
  sendMultiChannelOTP,
  checkOTPRateLimit,
  clearOTPRateLimit
};
