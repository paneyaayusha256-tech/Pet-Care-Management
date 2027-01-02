import { Router } from 'express';
import {
  login,
  logout,
  me,
  register,
  updateProfile,
} from '../controllers/authController.js';
import {
  forgotPassword,
  resetPassword,
} from '../controllers/passwordController.js';
import { protect } from '../middleware/authMiddleware.js';
import { uploadImage } from '../middleware/uploadMiddleware.js';
import { authRateLimiter } from '../middleware/rateLimit.js';

const router = Router();

router.post('/register', uploadImage.single('profile_picture'), register);
router.post('/login', authRateLimiter, login);
router.post('/logout', logout);
router.post('/forgot-password', authRateLimiter, forgotPassword);
router.post('/reset-password', authRateLimiter, resetPassword);
router.get('/me', protect, me);
router.put(
  '/profile',
  protect,
  uploadImage.single('profile_picture'),
  updateProfile
);

export default router;
