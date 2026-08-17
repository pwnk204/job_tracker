import { success } from 'zod';
import db from '../models/index.js';
import AppError from '../utils/error/app.error.js';
import { StatusCodes } from 'http-status-codes';

const { JobApplication, Note } = db;

// Helper function to verify ownership
const verifyApplicationOwnership = async (applicationId, userId) => {
  const application = await JobApplication.findOne({ where: { id: applicationId, userId } });
  if (!application) throw new AppError('Job application not found', StatusCodes.NOT_FOUND);
  return application;
};

export const addNote = async (req, res, next) => {
  try {
    const { applicationId } = req.params;
    await verifyApplicationOwnership(applicationId, req.user.id);

    const note = await Note.create({
      applicationId,
      content: req.body.content
    });

    res.status(StatusCodes.CREATED).json({ success: true, data: note });
  } catch (error) {
    next(error);
  }
};

export const getNotes = async (req, res, next) => {
  try {
    const { applicationId } = req.params;
    await verifyApplicationOwnership(applicationId, req.user.id);

    const notes = await Note.findAll({
      where: { applicationId },
      order: [['createdAt', 'DESC']] 
    });

    res.status(StatusCodes.OK).json({ success: true, data: notes });
  } catch (error) {
    next(error);
  }
};

export const deleteNote = async (req, res, next) => {
  try {
    const { applicationId, noteId } = req.params;
    await verifyApplicationOwnership(applicationId, req.user.id);

    const note = await Note.findOne({ where: { id: noteId, applicationId } });
    if (!note) throw new AppError('Note not found', StatusCodes.NOT_FOUND);

    await note.destroy();

    res.status(StatusCodes.NO_CONTENT).send();
  } catch (error) {
    next(error);
  }
};