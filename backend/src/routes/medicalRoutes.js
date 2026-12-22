import { Router } from 'express';
import {
  createMedicalRecord,
  deleteMedicalRecord,
  getMedicalRecordById,
  getMedicalRecords,
  updateMedicalRecord,
} from '../controllers/medicalController.js';
import { protect } from '../middleware/authMiddleware.js';
import { uploadDocument } from '../middleware/uploadMiddleware.js';

const router = Router();

router.use(protect);

router
  .route('/')
  .get(getMedicalRecords)
  .post(uploadDocument.single('document'), createMedicalRecord);

router
  .route('/:id')
  .get(getMedicalRecordById)
  .put(uploadDocument.single('document'), updateMedicalRecord)
  .delete(deleteMedicalRecord);

export default router;
