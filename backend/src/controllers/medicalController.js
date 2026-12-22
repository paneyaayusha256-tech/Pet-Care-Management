import AppError from '../utils/AppError.js';
import { findPetById } from '../models/petModel.js';
import {
  deleteMedicalRecordById,
  findAllMedicalRecords,
  findMedicalRecordById,
  findMedicalRecordsByUserId,
  insertMedicalRecord,
  updateMedicalRecordById,
} from '../models/medicalModel.js';

const assertOwnership = (record, req) => {
  if (record.user_id !== req.userId && req.userRole !== 'admin') {
    throw new AppError(
      'Forbidden: you do not have permission to access this medical record.',
      403
    );
  }
};

const parsePayload = (body = {}, existing = null) => {
  const petId = Number(body.pet_id ?? existing?.pet_id);
  if (!petId || Number.isNaN(petId)) {
    throw new AppError('Please select a valid pet.', 400);
  }

  const title =
    body.title !== undefined ? String(body.title).trim() : existing?.title;
  if (!title) {
    throw new AppError('Record title is required.', 400);
  }

  return {
    petId,
    recordType:
      body.record_type !== undefined
        ? String(body.record_type).trim() || 'Vaccination'
        : existing?.record_type || 'Vaccination',
    title,
    dateGiven:
      body.date_given !== undefined
        ? String(body.date_given).trim()
        : existing?.date_given || '',
    nextDueDate:
      body.next_due_date !== undefined
        ? String(body.next_due_date).trim()
        : existing?.next_due_date || '',
    status:
      body.status !== undefined
        ? String(body.status).trim() || 'Up to Date'
        : existing?.status || 'Up to Date',
    notes:
      body.notes !== undefined
        ? String(body.notes).trim()
        : existing?.notes || '',
  };
};

export const getMedicalRecords = async (req, res, next) => {
  try {
    const records =
      req.userRole === 'admin'
        ? await findAllMedicalRecords()
        : await findMedicalRecordsByUserId(req.userId);

    res.status(200).json({
      status: 'success',
      results: records.length,
      data: { records },
    });
  } catch (error) {
    next(error);
  }
};

export const getMedicalRecordById = async (req, res, next) => {
  try {
    const record = await findMedicalRecordById(req.params.id);
    if (!record) {
      throw new AppError('Medical record not found.', 404);
    }

    assertOwnership(record, req);

    res.status(200).json({
      status: 'success',
      data: { record },
    });
  } catch (error) {
    next(error);
  }
};

export const createMedicalRecord = async (req, res, next) => {
  try {
    const payload = parsePayload(req.body);
    const pet = await findPetById(payload.petId);
    if (!pet) {
      throw new AppError('Selected pet not found.', 404);
    }
    if (pet.user_id !== req.userId && req.userRole !== 'admin') {
      throw new AppError('Forbidden: you do not own this pet.', 403);
    }

    const documentUrl = req.file ? `/uploads/${req.file.filename}` : '';
    const inserted = await insertMedicalRecord({
      userId: pet.user_id,
      ...payload,
      documentUrl,
    });
    const record = await findMedicalRecordById(inserted.id);

    res.status(201).json({
      status: 'success',
      message: 'Medical record created.',
      data: { record },
    });
  } catch (error) {
    next(error);
  }
};

export const updateMedicalRecord = async (req, res, next) => {
  try {
    const existing = await findMedicalRecordById(req.params.id);
    if (!existing) {
      throw new AppError('Medical record not found.', 404);
    }

    assertOwnership(existing, req);

    const payload = parsePayload(req.body, existing);
    const pet = await findPetById(payload.petId);
    if (!pet) {
      throw new AppError('Selected pet not found.', 404);
    }
    if (pet.user_id !== req.userId && req.userRole !== 'admin') {
      throw new AppError('Forbidden: you do not own this pet.', 403);
    }

    const documentUrl = req.file
      ? `/uploads/${req.file.filename}`
      : existing.document_url || '';

    await updateMedicalRecordById(req.params.id, { ...payload, documentUrl });
    const record = await findMedicalRecordById(req.params.id);

    res.status(200).json({
      status: 'success',
      message: 'Medical record updated.',
      data: { record },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteMedicalRecord = async (req, res, next) => {
  try {
    const existing = await findMedicalRecordById(req.params.id);
    if (!existing) {
      throw new AppError('Medical record not found.', 404);
    }

    assertOwnership(existing, req);

    await deleteMedicalRecordById(req.params.id);

    res.status(200).json({
      status: 'success',
      message: 'Medical record deleted.',
    });
  } catch (error) {
    next(error);
  }
};
