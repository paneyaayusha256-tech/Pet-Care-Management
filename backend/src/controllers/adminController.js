import AppError from '../utils/AppError.js';
import {
  ALLOWED_ROLES,
  deleteUserById,
  findAllUsers,
  findById,
  updateUserById,
} from '../models/userModel.js';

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

/**
 * Updates a user's name or role (admin only).
 * PUT /api/admin/users/:id
 */
export const updateUser = async (req, res, next) => {
  try {
    const existing = await findById(req.params.id);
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

    const role =
      req.body?.role !== undefined
        ? String(req.body.role).trim().toLowerCase()
        : existing.role;
    if (!ALLOWED_ROLES.includes(role)) {
      throw new AppError(
        `Invalid role. Allowed roles: ${ALLOWED_ROLES.join(', ')}.`,
        400
      );
    }

    const user = await updateUserById(req.params.id, { name, role });

    res.status(200).json({
      status: 'success',
      message: 'User updated successfully.',
      data: { user },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Deletes a user account (admin only).
 * DELETE /api/admin/users/:id
 */
export const deleteUser = async (req, res, next) => {
  try {
    if (Number(req.params.id) === req.userId) {
      throw new AppError('You cannot delete your own admin account.', 400);
    }

    const deleted = await deleteUserById(req.params.id);
    if (!deleted) {
      throw new AppError('User not found.', 404);
    }

    res.status(200).json({
      status: 'success',
      message: 'User deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};
