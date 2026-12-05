import AppError from './AppError.js';
import { ALLOWED_ROLES } from '../models/userModel.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates and normalizes registration input.
 */
export const validateRegister = ({ name, email, password, role }) => {
  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    throw new AppError('Name must be at least 2 characters long.', 400);
  }

  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    throw new AppError('Please provide a valid email address.', 400);
  }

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
    email: email.trim().toLowerCase(),
    password,
    role: normalizedRole,
  };
};

/**
 * Validates and normalizes login input.
 */
export const validateLogin = ({ email, password }) => {
  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    throw new AppError('Please provide a valid email address.', 400);
  }

  if (!password || typeof password !== 'string') {
    throw new AppError('Password is required.', 400);
  }

  return {
    email: email.trim().toLowerCase(),
    password,
  };
};
