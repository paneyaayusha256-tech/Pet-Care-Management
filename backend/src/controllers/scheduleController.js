import AppError from '../utils/AppError.js';
import { findPetById } from '../models/petModel.js';
import {
  deleteScheduleById,
  findAllSchedules,
  findScheduleById,
  findSchedulesByUserId,
  insertSchedule,
  updateScheduleById,
} from '../models/scheduleModel.js';

const assertOwnership = (schedule, req) => {
  if (schedule.user_id !== req.userId && req.userRole !== 'admin') {
    throw new AppError(
      'Forbidden: you do not have permission to access this schedule.',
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
    throw new AppError('Schedule title is required.', 400);
  }

  const category =
    body.category !== undefined
      ? String(body.category).trim()
      : existing?.category || 'Feeding';
  if (!['Medication', 'Feeding'].includes(category)) {
    throw new AppError('Category must be Medication or Feeding.', 400);
  }

  return {
    petId,
    category,
    title,
    dosageOrPortion:
      body.dosage_or_portion !== undefined
        ? String(body.dosage_or_portion).trim()
        : existing?.dosage_or_portion || '',
    scheduleTime:
      body.schedule_time !== undefined
        ? String(body.schedule_time).trim()
        : existing?.schedule_time || '',
    frequency:
      body.frequency !== undefined
        ? String(body.frequency).trim() || 'Daily'
        : existing?.frequency || 'Daily',
    notes:
      body.notes !== undefined
        ? String(body.notes).trim()
        : existing?.notes || '',
  };
};

export const getSchedules = async (req, res, next) => {
  try {
    const schedules =
      req.userRole === 'admin'
        ? await findAllSchedules()
        : await findSchedulesByUserId(req.userId);

    res.status(200).json({
      status: 'success',
      results: schedules.length,
      data: { schedules },
    });
  } catch (error) {
    next(error);
  }
};

export const getScheduleById = async (req, res, next) => {
  try {
    const schedule = await findScheduleById(req.params.id);
    if (!schedule) {
      throw new AppError('Schedule not found.', 404);
    }

    assertOwnership(schedule, req);

    res.status(200).json({
      status: 'success',
      data: { schedule },
    });
  } catch (error) {
    next(error);
  }
};

export const createSchedule = async (req, res, next) => {
  try {
    const payload = parsePayload(req.body);
    const pet = await findPetById(payload.petId);
    if (!pet) {
      throw new AppError('Selected pet not found.', 404);
    }
    if (pet.user_id !== req.userId && req.userRole !== 'admin') {
      throw new AppError('Forbidden: you do not own this pet.', 403);
    }

    const inserted = await insertSchedule({ userId: pet.user_id, ...payload });
    const schedule = await findScheduleById(inserted.id);

    res.status(201).json({
      status: 'success',
      message: 'Care schedule created.',
      data: { schedule },
    });
  } catch (error) {
    next(error);
  }
};

export const updateSchedule = async (req, res, next) => {
  try {
    const existing = await findScheduleById(req.params.id);
    if (!existing) {
      throw new AppError('Schedule not found.', 404);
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

    await updateScheduleById(req.params.id, payload);
    const schedule = await findScheduleById(req.params.id);

    res.status(200).json({
      status: 'success',
      message: 'Care schedule updated.',
      data: { schedule },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteSchedule = async (req, res, next) => {
  try {
    const existing = await findScheduleById(req.params.id);
    if (!existing) {
      throw new AppError('Schedule not found.', 404);
    }

    assertOwnership(existing, req);

    await deleteScheduleById(req.params.id);

    res.status(200).json({
      status: 'success',
      message: 'Care schedule deleted.',
    });
  } catch (error) {
    next(error);
  }
};
