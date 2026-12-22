import { Router } from 'express';
import {
  createCareGuide,
  deleteCareGuide,
  getCareGuideById,
  getCareGuides,
  updateCareGuide,
} from '../controllers/guideController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';
import { uploadImage } from '../middleware/uploadMiddleware.js';

const router = Router();

router.get('/', getCareGuides);
router.get('/:id', getCareGuideById);

router.post('/', protect, authorize('admin'), uploadImage.single('image'), createCareGuide);
router.put('/:id', protect, authorize('admin'), uploadImage.single('image'), updateCareGuide);
router.delete('/:id', protect, authorize('admin'), deleteCareGuide);

export default router;
