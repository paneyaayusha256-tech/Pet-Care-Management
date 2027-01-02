/**
 * Generates HTML and plain-text templates for PawTrack password reset emails.
 */
export function passwordResetTemplate({ name, resetUrl, expiresMinutes = 15 }) {
  const safeName = name || 'Pet Owner';

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; background: #F8F8F4; color: #252C29;">
      <div style="background: #244D3C; color: #ffffff; padding: 18px 24px; border-radius: 10px 10px 0 0;">
        <h2 style="margin: 0; font-size: 18px;">PawTrack Password Reset</h2>
      </div>
      <div style="background: #ffffff; padding: 24px; border: 1px solid #E4E4DC; border-top: none; border-radius: 0 0 10px 10px;">
        <p style="margin-top: 0;">Hi ${safeName},</p>
        <p>We received a request to reset your PawTrack account password. Click the button below to choose a new password:</p>
        <p style="margin: 24px 0;">
          <a href="${resetUrl}" style="background: #244D3C; color: #ffffff; padding: 12px 20px; text-decoration: none; border-radius: 8px; font-weight: 600;">
            Reset Password
          </a>
        </p>
        <p style="font-size: 13px; color: #777F79;">This link expires in ${expiresMinutes} minutes. If you did not request this, you can safely ignore this email.</p>
      </div>
    </div>
  `;

  const text = `Hi ${safeName},\n\nReset your PawTrack password using this link (expires in ${expiresMinutes} minutes):\n${resetUrl}\n\nIf you did not request this, please ignore this email.`;

  return { html, text };
}
