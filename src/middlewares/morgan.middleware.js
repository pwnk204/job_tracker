
import morgan from 'morgan';
import {logger} from '../config/index.js';

// pipe morgan 0/p to logger
const stream = {
  write: (message) => logger.info(message.trim()),
};


const morganMiddleware = morgan(
  ':method :url :status :res[content-length] - :response-time ms',
  { stream }
);

export default morganMiddleware;