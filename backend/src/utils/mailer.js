import nodemailer from 'nodemailer';
import AppError from './AppError.js';

let cachedTransporter = null;

function getTransporter() {
  if (cachedTransporter) return cachedTransporter;

  const { MAIL_HOST, MAIL_PORT, MAIL_USER, MAIL_PASS } = process.env;

  if (MAIL_HOST && MAIL_USER && MAIL_PASS) {
    cachedTransporter = nodemailer.createTransport({
      host: MAIL_HOST,
      port: Number(MAIL_PORT) || 587,
      secure: Number(MAIL_PORT) === 465,
      auth: {
        user: MAIL_USER,
        pass: MAIL_PASS,
      },
    });
    return cachedTransporter;
  }

  // Fallback JSON transport for local dev / test environments without SMTP credentials
  cachedTransporter = nodemailer.createTransport({ jsonTransport: true });
  return cachedTransporter;
}

/**
 * Sends an email via Nodemailer (or JSON preview in dev/test when SMTP credentials are not set).
 */
export async function sendEmail({ to, subject, html, text }) {
  const transporter = getTransporter();
  const from =
    process.env.MAIL_FROM ||
    (process.env.MAIL_USER
      ? `PawTrack Care <${process.env.MAIL_USER}>`
      : 'PawTrack Care <noreply@pawcare.com>');

  try {
    const info = await transporter.sendMail({
      from,
      to,
      subject,
      html,
      text,
    });

    if (process.env.NODE_ENV === 'development' && !process.env.MAIL_USER) {
      console.log(`[MAIL DEV PREVIEW] To: ${to} | Subject: ${subject}`);
    }

    return info;
  } catch (error) {
    console.error('SMTP sendEmail error:', error.message);
    throw new AppError(
      'Unable to send email right now. Please check SMTP configuration and try again.',
      502
    );
  }
}
