import jwt from 'jsonwebtoken';

export const COOKIE_NAME = 'token';

export const cookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  maxAge: 24 * 60 * 60 * 1000, // 1 day
});

const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not configured in environment variables.');
  }
  return secret;
};

/**
 * Signs a JWT with the configured secret and expiration.
 */
export const signToken = (payload) =>
  jwt.sign(payload, getJwtSecret(), {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });

/**
 * Verifies a JWT and returns the decoded payload.
 */
export const verifyToken = (token) => jwt.verify(token, getJwtSecret());
