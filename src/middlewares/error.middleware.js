import { logger } from "../config/index.js";
import { StatusCodes } from "http-status-codes";
const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR;

  if (process.env.NODE_ENV === "development") {
    logger.warn(
      `[Operational] ${err.statusCode} - ${err.message} - ${req.originalUrl} - ${req.method} - ${req.ip}`,
    );
    return res.status(err.statusCode).json({
      sucess: false,
      message: err.message,
      error: err,
      stack: err.stack,
    });
  }

  if (err.isOperational) {
    logger.warn(
      `[Operational] ${err.statusCode} - ${err.message} - ${req.originalUrl} - ${req.method} - ${req.ip}`,
    );
    return res.status(err.statusCode).json({
      sucess: false,
      message: err.message,
    });
  } else {
    logger.error(
      `[CRITICAL] 500 - ${err.message} - ${req.originalUrl} - ${req.method} - ${req.ip}`,
    );
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      sucess: false,
      message: "Something went wrong",
    });
  }
};

export default errorHandler;
