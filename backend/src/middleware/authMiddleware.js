import { COOKIE_NAME, verifyToken } from '../utils/token.js';
import { AppError } from '../utils/AppError.js';
import { findById } from '../models/userModel.js';

export async function protect(req, res, next) {
  try {
    const token = req.cookies?.[COOKIE_NAME];

    if (!token) {
      return next(new AppError('Not logged in', 401));
    }

    let decoded;
    try {
      decoded = verifyToken(token);
    } catch {
      return next(new AppError('Invalid or expired token', 401));
    }

    const user = await findById(decoded.id);
    if (!user) {
      return next(new AppError('User no longer exists', 401));
    }

    req.userId = user.id;
    req.userRole = user.role;
    next();
  } catch (error) {
    next(error);
  }
}

export function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.userRole)) {
      return next(
        new AppError(
          'Forbidden: you do not have permission to access this resource.',
          403
        )
      );
    }
    next();
  };
}
