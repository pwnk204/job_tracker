import AppError from '../utils/error/app.error.js';
import { StatusCodes } from 'http-status-codes';

const validate = (schema) => async (req, res, next) => {
  try {
    // If you are using Zod, parseAsync is the standard for asynchronous validation
    await schema.parseAsync(req.body); 
    next();
  } catch (error) {
    let errorMessages = "Validation Error";

    // Safely check for Zod errors (which use .errors)
    if (error.errors && Array.isArray(error.errors)) {
      errorMessages = error.errors.map(err => `${err.path.join('.')}: ${err.message}`).join(', ');
    } 
    // Safely check for Joi errors (which use .details)
    else if (error.details && Array.isArray(error.details)) {
      errorMessages = error.details.map(err => err.message).join(', ');
    } 
    // Fallback for generic errors
    else {
      errorMessages = error.message;
    }

    return res.status(StatusCodes.BAD_REQUEST).json({
      success: false, // Updated to match your preferred format
      message: errorMessages
    });
  }
};

export default validate;