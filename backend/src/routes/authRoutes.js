import { Router } from 'express';
import {
  login,
  logout,
  me,
  register,
  updateProfile,
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import { uploadImage } from '../middleware/uploadMiddleware.js';

const router = Router();

router.post('/register', uploadImage.single('profile_picture'), register);
router.post('/login', login);
router.post('/logout', logout);
router.get('/me', protect, me);
router.put(
  '/profile',
  protect,
  uploadImage.single('profile_picture'),
  updateProfile
);

export default router;
