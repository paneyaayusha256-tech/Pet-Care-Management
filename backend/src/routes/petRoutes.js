import { Router } from 'express';
import {
  createPet,
  deletePet,
  getPetById,
  getPets,
  updatePet,
} from '../controllers/petController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);

router.route('/').get(getPets).post(createPet);
router.route('/:id').get(getPetById).put(updatePet).delete(deletePet);

export default router;
