import bcrypt from 'bcryptjs';
import AppError from '../utils/AppError.js';
import { COOKIE_NAME, cookieOptions, signToken } from '../utils/token.js';
import { validateLogin, validateRegister } from '../utils/validator.js';
import {
  createUser,
  findByEmail,
  findById,
  updateProfileById,
} from '../models/userModel.js';

const SALT_ROUNDS = 12;

/**
 * Registers a new user account.
 * POST /api/auth/register
 */
export const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = validateRegister(req.body || {});

    if (role === 'pet_owner' && !req.file) {
      throw new AppError('Profile picture is required for pet owners.', 400);
    }

    const existingUser = await findByEmail(email);
    if (existingUser) {
      throw new AppError('Email is already registered.', 409);
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const profilePicture = req.file ? `/uploads/${req.file.filename}` : '';
    const user = await createUser({
      name,
      email,
      passwordHash,
      role,
      profilePicture,
    });

    res.status(201).json({
      status: 'success',
      message: 'User registered successfully.',
      data: { user },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Authenticates a user and sets an HTTP-only JWT cookie.
 * POST /api/auth/login
 */
export const login = async (req, res, next) => {
  try {
    const { email, password } = validateLogin(req.body || {});

    const user = await findByEmail(email);
    if (!user) {
      throw new AppError('Invalid email or password.', 401);
    }

    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      throw new AppError('Invalid email or password.', 401);
    }

    const token = signToken({ id: user.id, role: user.role });
    res.cookie(COOKIE_NAME, token, cookieOptions());

    res.status(200).json({
      status: 'success',
      message: 'Login successful.',
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          profile_picture: user.profile_picture,
          created_at: user.created_at,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Returns the currently authenticated user's profile.
 * GET /api/auth/me
 */
export const me = async (req, res, next) => {
  try {
    const user = await findById(req.userId);
    if (!user) {
      throw new AppError('User not found.', 404);
    }

    res.status(200).json({
      status: 'success',
      data: { user },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Clears the authentication cookie to log the user out.
 * POST /api/auth/logout
 */
export const logout = (req, res) => {
  const { maxAge, ...clearOptions } = cookieOptions();
  res.clearCookie(COOKIE_NAME, clearOptions);

  res.status(200).json({
    status: 'success',
    message: 'Logged out successfully.',
  });
};

/**
 * Updates the logged-in user's name and/or profile picture.
 * PUT /api/auth/profile
 */
export const updateProfile = async (req, res, next) => {
  try {
    const existing = await findById(req.userId);
    if (!existing) {
      throw new AppError('User not found.', 404);
    }

    const name =
      req.body?.name !== undefined
        ? String(req.body.name).trim()
        : existing.name;
    if (!name || name.length < 2) {
      throw new AppError('Name must be at least 2 characters long.', 400);
    }

    const profilePicture = req.file
      ? `/uploads/${req.file.filename}`
      : existing.profile_picture || '';

    const user = await updateProfileById(req.userId, { name, profilePicture });

    res.status(200).json({
      status: 'success',
      message: 'Profile updated successfully.',
      data: { user },
    });
  } catch (error) {
    next(error);
  }
};
