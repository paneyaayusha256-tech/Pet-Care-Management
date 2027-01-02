import AppError from './AppError.js';
import { ALLOWED_ROLES } from '../models/userModel.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const normalizeAndValidateEmail = (email) => {
  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    throw new AppError('Please provide a valid email address.', 400);
  }

  return email.trim().toLowerCase();
};

/**
 * Validates and normalizes registration input.
 */
export const validateRegister = ({ name, email, password, role }) => {
  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    throw new AppError('Name must be at least 2 characters long.', 400);
  }

  const normalizedEmail = normalizeAndValidateEmail(email);

  if (!password || typeof password !== 'string' || password.length < 6) {
    throw new AppError('Password must be at least 6 characters long.', 400);
  }

  const normalizedRole = role ? String(role).trim().toLowerCase() : 'pet_owner';
  if (!ALLOWED_ROLES.includes(normalizedRole)) {
    throw new AppError(
      `Invalid role. Allowed roles: ${ALLOWED_ROLES.join(', ')}.`,
      400
    );
  }

  return {
    name: name.trim(),
    email: normalizedEmail,
    password,
    role: normalizedRole,
  };
};

/**
 * Validates and normalizes login input.
 */
export const validateLogin = ({ email, password }) => {
  const normalizedEmail = normalizeAndValidateEmail(email);

  if (!password || typeof password !== 'string') {
    throw new AppError('Password is required.', 400);
  }

  return {
    email: normalizedEmail,
    password,
  };
};

/**
 * Validates forgot-password email input.
 */
export const validateForgotPassword = ({ email }) => {
  const normalizedEmail = normalizeAndValidateEmail(email);
  return { email: normalizedEmail };
};

/**
 * Validates reset-password token and new password input.
 */
export const validateResetPassword = ({ token, password }) => {
  if (!token || typeof token !== 'string' || token.trim().length < 10) {
    throw new AppError('Invalid or missing reset token.', 400);
  }

  if (!password || typeof password !== 'string' || password.length < 6) {
    throw new AppError('New password must be at least 6 characters long.', 400);
  }

  return {
    token: token.trim(),
    password,
  };
};
