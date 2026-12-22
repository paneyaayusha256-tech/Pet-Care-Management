import AppError from '../utils/AppError.js';
import {
  deleteCareGuideById,
  findAllCareGuides,
  findCareGuideById,
  insertCareGuide,
  updateCareGuideById,
} from '../models/guideModel.js';

const parsePayload = (body = {}, existing = null) => {
  const title =
    body.title !== undefined ? String(body.title).trim() : existing?.title;
  if (!title) {
    throw new AppError('Guide title is required.', 400);
  }

  const summary =
    body.summary !== undefined
      ? String(body.summary).trim()
      : existing?.summary;
  if (!summary) {
    throw new AppError('Guide summary is required.', 400);
  }

  return {
    title,
    category:
      body.category !== undefined
        ? String(body.category).trim() || 'General Care'
        : existing?.category || 'General Care',
    summary,
    content:
      body.content !== undefined
        ? String(body.content).trim()
        : existing?.content || '',
    readTime:
      body.read_time !== undefined
        ? String(body.read_time).trim() || '4 min read'
        : existing?.read_time || '4 min read',
  };
};

export const getCareGuides = async (req, res, next) => {
  try {
    const guides = await findAllCareGuides();
    res.status(200).json({
      status: 'success',
      results: guides.length,
      data: { guides },
    });
  } catch (error) {
    next(error);
  }
};

export const getCareGuideById = async (req, res, next) => {
  try {
    const guide = await findCareGuideById(req.params.id);
    if (!guide) {
      throw new AppError('Care guide not found.', 404);
    }

    res.status(200).json({
      status: 'success',
      data: { guide },
    });
  } catch (error) {
    next(error);
  }
};

export const createCareGuide = async (req, res, next) => {
  try {
    const payload = parsePayload(req.body);
    const imageUrl = req.file
      ? `/uploads/${req.file.filename}`
      : req.body?.image_url?.trim() || '';

    const inserted = await insertCareGuide({
      authorId: req.userId,
      ...payload,
      imageUrl,
    });
    const guide = await findCareGuideById(inserted.id);

    res.status(201).json({
      status: 'success',
      message: 'Care guide published.',
      data: { guide },
    });
  } catch (error) {
    next(error);
  }
};

export const updateCareGuide = async (req, res, next) => {
  try {
    const existing = await findCareGuideById(req.params.id);
    if (!existing) {
      throw new AppError('Care guide not found.', 404);
    }

    const payload = parsePayload(req.body, existing);
    const imageUrl = req.file
      ? `/uploads/${req.file.filename}`
      : req.body?.image_url !== undefined
        ? String(req.body.image_url).trim()
        : existing.image_url || '';

    await updateCareGuideById(req.params.id, { ...payload, imageUrl });
    const guide = await findCareGuideById(req.params.id);

    res.status(200).json({
      status: 'success',
      message: 'Care guide updated.',
      data: { guide },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteCareGuide = async (req, res, next) => {
  try {
    const deleted = await deleteCareGuideById(req.params.id);
    if (!deleted) {
      throw new AppError('Care guide not found.', 404);
    }

    res.status(200).json({
      status: 'success',
      message: 'Care guide deleted.',
    });
  } catch (error) {
    next(error);
  }
};
