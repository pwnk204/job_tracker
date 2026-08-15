import db from '../models/index.js';
import jwt from 'jsonwebtoken';
import {logger} from '../config/index.js';
import AppError from '../utils/error/app.error.js'; 
import { StatusCodes } from 'http-status-codes';
import { success } from 'zod';
const {User} = db;

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '5m',
  });
};

export const register = async (req, res, next) => {
  try {
    const { firstName, lastName, email, password, phoneNumber, careerGoals } = req.body;

    const userExists = await User.findOne({ where: { email } });
    if (userExists) {
      throw new AppError('User with this email already exists', 400);
    }

   
    const user = await User.create({ 
      firstName,
      lastName, 
      email, 
      password, 
      phoneNumber, 
      careerGoals 
    });

    logger.info(`New user registered successfully: [ID: ${user.id}, Email: ${user.email}]`);

    res.status(StatusCodes.CREATED).json({
      success: true,
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
      }
    });
  } catch (error) {
    
    next(error); 
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new AppError('Please provide email and password', StatusCodes.BAD_REQUEST);
    }

    const user = await User.findOne({ where: { email } });

    if (!user || !(await user.validatePassword(password))) {
      throw new AppError('Invalid email or password', StatusCodes.UNAUTHORIZED);
    }

    logger.info(`User logged in successfully: [ID: ${user.id}, Email: ${user.email}]`);

    res.status(200).json({
      success: true,
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        token: generateToken(user.id),
      }
    });
  } catch (error) {
    next(error);
  }
};