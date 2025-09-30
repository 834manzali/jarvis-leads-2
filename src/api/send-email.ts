// API endpoint для отправки email уведомлений
export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    const { to, subject, html } = req.body;
    
    if (!to || !subject || !html) {
      return res.status(400).json({ 
        error: 'Missing required fields',
        required: ['to', 'subject', 'html']
      });
    }

    // Вариант 1: Использование SendGrid
    await sendWithSendGrid(to, subject, html);
    
    // Вариант 2: Использование Nodemailer + Gmail
    // await sendWithGmail(to, subject, html);
    
    // Вариант 3: Использование Resend
    // await sendWithResend(to, subject, html);

    return res.status(200).json({ 
      success: true,
      message: 'Email sent successfully'
    });
    
  } catch (error) {
    console.error('❌ Ошибка отправки email:', error);
    return res.status(500).json({ 
      error: 'Failed to send email',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}

// Отправка через SendGrid
async function sendWithSendGrid(to: string, subject: string, html: string) {
  try {
    const sgMail = require('@sendgrid/mail');
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);

    const msg = {
      to: to,
      from: process.env.FROM_EMAIL || 'orders@jarvisleads.com',
      subject: subject,
      html: html,
    };

    await sgMail.send(msg);
    console.log('✅ Email отправлен через SendGrid');
  } catch (error) {
    console.error('❌ Ошибка SendGrid:', error);
    throw error;
  }
}

// Отправка через Gmail + Nodemailer
async function sendWithGmail(to: string, subject: string, html: string) {
  try {
    const nodemailer = require('nodemailer');
    
    const transporter = nodemailer.createTransporter({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD // App Password, не обычный пароль
      }
    });

    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: to,
      subject: subject,
      html: html
    };

    await transporter.sendMail(mailOptions);
    console.log('✅ Email отправлен через Gmail');
  } catch (error) {
    console.error('❌ Ошибка Gmail:', error);
    throw error;
  }
}

// Отправка через Resend
async function sendWithResend(to: string, subject: string, html: string) {
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: process.env.FROM_EMAIL || 'orders@jarvisleads.com',
        to: [to],
        subject: subject,
        html: html
      })
    });

    if (!response.ok) {
      throw new Error(`Resend API error: ${response.status}`);
    }

    console.log('✅ Email отправлен через Resend');
  } catch (error) {
    console.error('❌ Ошибка Resend:', error);
    throw error;
  }
}

// Дополнительные функции для различных email провайдеров

// Отправка через Mailgun
async function sendWithMailgun(to: string, subject: string, html: string) {
  try {
    const formData = new FormData();
    formData.append('from', process.env.FROM_EMAIL || 'orders@jarvisleads.com');
    formData.append('to', to);
    formData.append('subject', subject);
    formData.append('html', html);

    const response = await fetch(`https://api.mailgun.net/v3/${process.env.MAILGUN_DOMAIN}/messages`, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${Buffer.from(`api:${process.env.MAILGUN_API_KEY}`).toString('base64')}`
      },
      body: formData
    });

    if (!response.ok) {
      throw new Error(`Mailgun API error: ${response.status}`);
    }

    console.log('✅ Email отправлен через Mailgun');
  } catch (error) {
    console.error('❌ Ошибка Mailgun:', error);
    throw error;
  }
}

// Отправка через AWS SES
async function sendWithSES(to: string, subject: string, html: string) {
  try {
    const AWS = require('aws-sdk');
    
    AWS.config.update({
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
      region: process.env.AWS_REGION || 'us-east-1'
    });

    const ses = new AWS.SES({ apiVersion: '2010-12-01' });

    const params = {
      Destination: {
        ToAddresses: [to]
      },
      Message: {
        Body: {
          Html: {
            Charset: 'UTF-8',
            Data: html
          }
        },
        Subject: {
          Charset: 'UTF-8',
          Data: subject
        }
      },
      Source: process.env.FROM_EMAIL || 'orders@jarvisleads.com'
    };

    await ses.sendEmail(params).promise();
    console.log('✅ Email отправлен через AWS SES');
  } catch (error) {
    console.error('❌ Ошибка AWS SES:', error);
    throw error;
  }
}