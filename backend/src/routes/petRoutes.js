import { Router } from 'express';
import {
  createPet,
  deletePet,
  getPetById,
  getPets,
  updatePet,
} from '../controllers/petController.js';
import { protect } from '../middleware/authMiddleware.js';
import { uploadImage } from '../middleware/uploadMiddleware.js';

const router = Router();

router.use(protect);

router
  .route('/')
  .get(getPets)
  .post(uploadImage.single('photo'), createPet);

router
  .route('/:id')
  .get(getPetById)
  .put(uploadImage.single('photo'), updatePet)
  .delete(deletePet);

export default router;
