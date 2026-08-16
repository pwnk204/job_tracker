
import logger from '../config/logger.js';
import AppError from '../utils/error/app.error.js';
import { StatusCodes } from 'http-status-codes';
import db from '../models/index.js';
const {User} = db;

export const getUserProfile = async (req, res, next) => {
  try {
    res.status(StatusCodes.OK).json({
      success: true,
      data: req.user
    });
  } catch (error) {
    next(error);
  }
};

export const updateUserProfile = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user.id);

    if (!user) {
      throw new AppError('User not found', StatusCodes.NOT_FOUND);
    }

    if (req.body.firstName) user.firstName = req.body.firstName;
    if(req.body.lastName) user.lastName = req.body.lastName;
    
    if (req.body.phoneNumber !== undefined) user.phoneNumber = req.body.phoneNumber;
    if (req.body.careerGoals !== undefined) user.careerGoals = req.body.careerGoals;

    const updatedUser = await user.save();

    logger.info(`Profile updated for user: [ID: ${updatedUser.id}]`);

    res.status(StatusCodes.OK).json({
      success: true,
      data: {
        id: updatedUser.id,
        firstName: updatedUser.firstName,
        lastName: updatedUser.lastName || '',
        email: updatedUser.email,
        phoneNumber: updatedUser.phoneNumber,
        careerGoals: updatedUser.careerGoals,
      }
    });
  } catch (error) {
    next(error);
  }
};