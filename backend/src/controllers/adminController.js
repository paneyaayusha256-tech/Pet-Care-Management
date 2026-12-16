import { findAllUsers } from '../models/userModel.js';

/**
 * Lists all registered users (admin only).
 * GET /api/admin/users
 */
export const getAllUsers = async (req, res, next) => {
  try {
    const users = await findAllUsers();

    res.status(200).json({
      status: 'success',
      results: users.length,
      data: { users },
    });
  } catch (error) {
    next(error);
  }
};
