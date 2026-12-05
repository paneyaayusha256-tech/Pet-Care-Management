import bcrypt from 'bcryptjs';
import AppError from '../utils/AppError.js';
import { COOKIE_NAME, cookieOptions, signToken } from '../utils/token.js';
import { validateLogin, validateRegister } from '../utils/validator.js';
import { createUser, findByEmail } from '../models/userModel.js';

const SALT_ROUNDS = 12;

/**
 * Registers a new user account.
 * POST /api/auth/register
 */
export const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = validateRegister(req.body || {});

    const existingUser = await findByEmail(email);
    if (existingUser) {
      throw new AppError('Email is already registered.', 409);
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await createUser({ name, email, passwordHash, role });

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
          created_at: user.created_at,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};
