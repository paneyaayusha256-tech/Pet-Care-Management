import AppError from '../utils/AppError.js';

/**
 * Handles requests to undefined routes.
 */
export const notFound = (req, res, next) => {
  next(new AppError(`Route ${req.originalUrl} not found.`, 404));
};

export default notFound;
