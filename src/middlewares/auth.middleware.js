import jwt from 'jsonwebtoken';
import {logger} from '../config/index.js';
import db from '../models/index.js';
import { StatusCodes } from 'http-status-codes';

const {User} = db;

export const verifyUser = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      
      token = req.headers.authorization.split(' ')[1];
      

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = await User.findByPk(decoded.id, {
        attributes: { exclude: ['password'] }
      });

      if (!req.user) {
         logger.warn(`Auth failed: User ID ${decoded.id} not found in DB.`);
         return res.status(StatusCodes.UNAUTHORIZED).json({ message: 'Not authorized, user not found' });
      }

      next(); 
    } catch (error) {
      logger.error(`JWT Verification Failed: ${error.message}`);
      res.status(StatusCodes.UNAUTHORIZED).json({ message: 'Not authorized, token failed' });
    }
  } else {
    logger.warn('Unauthorized attempt: No token provided');
    res.status(StatusCodes.UNAUTHORIZED).json({ message: 'Not authorized, no token' });
  }
};