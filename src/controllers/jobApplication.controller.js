import db from "../models/index.js";
import logger from "../config/logger.js";
import AppError from "../utils/error/app.error.js";
import { StatusCodes } from "http-status-codes";
import { success } from "zod";
import { Op } from "sequelize";

const { JobApplication } = db;

export const createApplication = async (req, res, next) => {
  try {
    const application = await JobApplication.create({
      ...req.body,
      userId: req.user.id,
    });

    logger.info(
      `Job Application created: [ID: ${application.id}] by User: [ID: ${req.user.id}]`,
    );

    res.status(StatusCodes.CREATED).json({
      success: true,
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

export const getApplications = async (req, res, next) => {
  try {
    const { search, status } = req.query; 

    const whereClause = { userId: req.user.id };

    if (status) {
      whereClause.status = status;
    }

    if (search) {
      whereClause[Op.or] = [
        { companyName: { [Op.like]: `%${search}%` } },
        { jobTitle: { [Op.like]: `%${search}%` } },
      ];
    }

    const applications = await JobApplication.findAll({
      where: whereClause,
      order: [["createdAt", "DESC"]],
    });

    res.status(StatusCodes.OK).json({
      status: "success",
      results: applications.length,
      data: applications,
    });
  } catch (error) {
    next(error);
  }
};

export const getApplicationById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const application = await JobApplication.findOne({
      where: { id, userId: req.user.id },
    });

    if (!application) {
      throw new AppError("Job application not found", StatusCodes.NOT_FOUND);
    }

    res.status(StatusCodes.OK).json({
      success: true,
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

export const updateApplication = async (req, res, next) => {
  try {
    const { id } = req.params;

    const application = await JobApplication.findOne({
      where: { id, userId: req.user.id },
    });

    if (!application) {
      throw new AppError("Job application not found", StatusCodes.NOT_FOUND);
    }

    await application.update(req.body);

    logger.info(
      `Job Application updated: [ID: ${application.id}] by User: [ID: ${req.user.id}]`,
    );

    res.status(StatusCodes.OK).json({
      success: true,
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteApplication = async (req, res, next) => {
  try {
    const { id } = req.params;

    const application = await JobApplication.findOne({
      where: { id, userId: req.user.id },
    });

    if (!application) {
      throw new AppError("Job application not found", StatusCodes.NOT_FOUND);
    }

    await application.destroy();

    logger.info(
      `Job Application deleted: [ID: ${id}] by User: [ID: ${req.user.id}]`,
    );

    res.status(StatusCodes.NO_CONTENT).send();
  } catch (error) {
    next(error);
  }
};
