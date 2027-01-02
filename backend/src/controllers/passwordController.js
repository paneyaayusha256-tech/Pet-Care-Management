import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import AppError from '../utils/AppError.js';
import {
  validateForgotPassword,
  validateResetPassword,
} from '../utils/validator.js';
import { findByEmail, updatePasswordById } from '../models/userModel.js';
import {
  createResetToken,
  deleteUserResetTokens,
  findValidResetToken,
  markResetTokenUsed,
} from '../models/passwordResetModel.js';
import { sendEmail } from '../utils/mailer.js';
import { passwordResetTemplate } from '../utils/emailTemplates.js';

const SALT_ROUNDS = 12;

/**
 * Sends a password reset link to the user's email.
 * POST /api/auth/forgot-password
 */
export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = validateForgotPassword(req.body || {});
    const user = await findByEmail(email);

    if (user) {
      const rawToken = crypto.randomBytes(32).toString('hex');
      const tokenHash = crypto
        .createHash('sha256')
        .update(rawToken)
        .digest('hex');
      const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

      await deleteUserResetTokens(user.id);
      await createResetToken({ userId: user.id, tokenHash, expiresAt });

      const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
      const resetUrl = `${clientUrl}/reset-password?token=${rawToken}`;
      const { html, text } = passwordResetTemplate({
        name: user.name,
        resetUrl,
        expiresMinutes: 15,
      });

      await sendEmail({
        to: user.email,
        subject: 'PawTrack — Reset Your Password',
        html,
        text,
      });
    }

    res.status(200).json({
      status: 'success',
      message:
        'If an account with that email exists, a reset link has been sent.',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Verifies the reset token and updates the user's password.
 * POST /api/auth/reset-password
 */
export const resetPassword = async (req, res, next) => {
  try {
    const { token, password } = validateResetPassword(req.body || {});
    const tokenHash = crypto.createHash('sha256').update(token).digest('hex');

    const resetRecord = await findValidResetToken(tokenHash);
    if (!resetRecord) {
      throw new AppError('Reset token is invalid or has expired.', 400);
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    await updatePasswordById(resetRecord.user_id, passwordHash);
    await markResetTokenUsed(resetRecord.id);

    res.status(200).json({
      status: 'success',
      message: 'Password has been reset successfully. You can now log in.',
    });
  } catch (error) {
    next(error);
  }
};
