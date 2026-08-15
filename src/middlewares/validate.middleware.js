import AppError from '../utils/error/app.error.js';

const validate = (schema) => (req, res, next) => {
  try {
   
    schema.parse(req.body);  // parse throw err
    next();
  } catch (error) {
    
    const errorMessages = error.errors.map((err) => err.message).join(', ');
    
    next(new AppError(`Validation Error: ${errorMessages}`, 400));
  }
};

export default validate;