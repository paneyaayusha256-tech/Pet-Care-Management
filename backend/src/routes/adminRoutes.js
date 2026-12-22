import { Router } from 'express';
import {
  deleteUser,
  getAllUsers,
  updateUser,
} from '../controllers/adminController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect, authorize('admin'));

router.get('/users', getAllUsers);
router.route('/users/:id').put(updateUser).delete(deleteUser);

export default router;
