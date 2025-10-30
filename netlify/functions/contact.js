// Netlify Function: Contact Form Handler
// Sends emails and stores contact information

const nodemailer = require('nodemailer');

// Store contacts in memory (resets on redeploy - consider external DB)
let contacts = [];

// Initialize transporter
let transporter = null;

function initTransporter() {
  if (transporter) return transporter;
  
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    console.warn('SMTP not configured - emails will not be sent');
    return null;
  }

  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS
    }
  });

  return transporter;
}

exports.handler = async (event, context) => {
  // Enable CORS
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  };

  // Handle preflight
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: ''
    };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const { name, email, phone, message } = body;

    // Validate input
    if (!name || !email || !phone || !message) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ ok: false, error: 'Missing required fields' })
      };
    }

    // Store contact
    const contact = {
      id: Date.now(),
      name,
      email,
      phone,
      message,
      created_at: new Date().toISOString()
    };
    contacts.push(contact);
    console.log('Contact stored:', contact);

    // Attempt to send emails
    let mailOk = false;
    const transporter = initTransporter();

    if (transporter) {
      try {
        const { RECIPIENT_EMAIL, FROM_EMAIL } = process.env;
        const fromEmail = FROM_EMAIL || process.env.SMTP_USER;

        if (RECIPIENT_EMAIL) {
          // Email to admin
          await transporter.sendMail({
            from: fromEmail,
            to: RECIPIENT_EMAIL,
            subject: `New contact from ${name}`,
            replyTo: email,
            html: `
              <h2>New Contact Form Submission</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone}</p>
              <p><strong>Message:</strong></p>
              <p>${message.replace(/\n/g, '<br>')}</p>
              <hr>
              <p><small>Submitted at: ${new Date().toISOString()}</small></p>
            `
          });

          // Confirmation email to user
          await transporter.sendMail({
            from: fromEmail,
            to: email,
            subject: 'Thanks for contacting Prashant Sir',
            html: `
              <h2>Thank You!</h2>
              <p>Hello ${name},</p>
              <p>Thank you for reaching out! Your message has been received.</p>
              <p>Prashant Sir will get back to you soon.</p>
              <hr>
              <p><strong>Your Message:</strong></p>
              <p>${message.replace(/\n/g, '<br>')}</p>
              <hr>
              <p>Regards,<br>Prashant Sir's Portfolio Team</p>
            `
          });

          mailOk = true;
          console.log('Emails sent successfully');
        }
      } catch (emailError) {
        console.error('Email sending failed:', emailError);
      }
    }

    // Try WhatsApp (Twilio)
    let waOk = false;
    try {
      const twilio = require('twilio');
      const { TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_WHATSAPP_FROM } = process.env;

      if (TWILIO_ACCOUNT_SID && TWILIO_AUTH_TOKEN && TWILIO_WHATSAPP_FROM) {
        const client = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);
        const toDigits = (phone || '').replace(/[^\d+]/g, '');
        const toE164 = toDigits.startsWith('+') ? toDigits : ('+91' + toDigits);

        await client.messages.create({
          from: TWILIO_WHATSAPP_FROM,
          to: `whatsapp:${toE164}`,
          body: `Hello ${name}, thank you for contacting Prashant Sir! He will reach out to you soon.`
        });
        waOk = true;
        console.log('WhatsApp sent successfully');
      }
    } catch (waError) {
      console.warn('WhatsApp sending failed:', waError);
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        ok: true,
        message: 'Contact form submitted successfully',
        mailSent: mailOk,
        whatsappSent: waOk
      })
    };
  } catch (error) {
    console.error('Contact form error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        ok: false,
        error: 'Failed to process contact form',
        details: error.message
      })
    };
  }
};
