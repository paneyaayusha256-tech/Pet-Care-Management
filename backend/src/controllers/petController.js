import AppError from '../utils/AppError.js';
import {
  deletePetById,
  findAllPets,
  findPetById,
  findPetsByUserId,
  insertPet,
  updatePetById,
} from '../models/petModel.js';

const parsePetPayload = (body = {}, existing = null) => {
  const name =
    body.name !== undefined ? String(body.name).trim() : existing?.name;

  if (!name || name.length < 1) {
    throw new AppError('Pet name is required.', 400);
  }

  const rawWeight =
    body.weight !== undefined ? body.weight : existing?.weight ?? null;
  let weight = null;
  if (rawWeight !== null && rawWeight !== '') {
    const parsed = Number(rawWeight);
    if (Number.isNaN(parsed) || parsed < 0) {
      throw new AppError('Weight must be a valid non-negative number.', 400);
    }
    weight = parsed;
  }

  return {
    name,
    species:
      body.species !== undefined
        ? String(body.species).trim() || 'Dog'
        : existing?.species || 'Dog',
    breed:
      body.breed !== undefined
        ? String(body.breed).trim()
        : existing?.breed || '',
    age:
      body.age !== undefined ? String(body.age).trim() : existing?.age || '',
    gender:
      body.gender !== undefined
        ? String(body.gender).trim() || 'Unknown'
        : existing?.gender || 'Unknown',
    weight,
    status:
      body.status !== undefined
        ? String(body.status).trim() || 'Healthy'
        : existing?.status || 'Healthy',
    notes:
      body.notes !== undefined
        ? String(body.notes).trim()
        : existing?.notes || '',
  };
};

const assertOwnership = (pet, req) => {
  if (pet.user_id !== req.userId && req.userRole !== 'admin') {
    throw new AppError(
      'Forbidden: you do not have permission to access this pet.',
      403
    );
  }
};

/**
 * GET /api/pets
 */
export const getPets = async (req, res, next) => {
  try {
    const pets =
      req.userRole === 'admin'
        ? await findAllPets()
        : await findPetsByUserId(req.userId);

    res.status(200).json({
      status: 'success',
      results: pets.length,
      data: { pets },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/pets/:id
 */
export const getPetById = async (req, res, next) => {
  try {
    const pet = await findPetById(req.params.id);
    if (!pet) {
      throw new AppError('Pet not found.', 404);
    }

    assertOwnership(pet, req);

    res.status(200).json({
      status: 'success',
      data: { pet },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/pets
 */
export const createPet = async (req, res, next) => {
  try {
    const payload = parsePetPayload(req.body);
    const photoUrl = req.file ? `/uploads/${req.file.filename}` : '';
    const pet = await insertPet({ userId: req.userId, ...payload, photoUrl });

    res.status(201).json({
      status: 'success',
      message: 'Pet profile created.',
      data: { pet },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/pets/:id
 */
export const updatePet = async (req, res, next) => {
  try {
    const existing = await findPetById(req.params.id);
    if (!existing) {
      throw new AppError('Pet not found.', 404);
    }

    assertOwnership(existing, req);

    const payload = parsePetPayload(req.body, existing);
    const photoUrl = req.file
      ? `/uploads/${req.file.filename}`
      : existing.photo_url || '';
    const pet = await updatePetById(req.params.id, { ...payload, photoUrl });

    res.status(200).json({
      status: 'success',
      message: 'Pet profile updated.',
      data: { pet },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/pets/:id
 */
export const deletePet = async (req, res, next) => {
  try {
    const existing = await findPetById(req.params.id);
    if (!existing) {
      throw new AppError('Pet not found.', 404);
    }

    assertOwnership(existing, req);

    await deletePetById(req.params.id);

    res.status(200).json({
      status: 'success',
      message: 'Pet profile deleted.',
    });
  } catch (error) {
    next(error);
  }
};
