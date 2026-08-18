import { StatusCodes } from 'http-status-codes';
import db from '../models/index.js';
import AppError  from '../utils/error/app.error.js';

const { Company, JobListing, JobApplication } = db;

export const createCompany = async (req, res, next) => {
  try {
    const company = await Company.create({
      ...req.body,
      userId: req.user.id
    });

    res.status(StatusCodes.CREATED).json({
      success: true,
      data: company
    });
  } catch (error) {
    next(error);
  }
};

export const getCompanies = async (req, res, next) => {
  try {
    const companies = await Company.findAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'DESC']],
      include: [
        {
          model: JobListing,
          as: 'jobListings',
          attributes: ['id', 'jobTitle', 'workType']
        }
      ]
    });

    res.status(StatusCodes.OK).json({
      success: true,
      results: companies.length,
      data: companies
    });
  } catch (error) {
    next(error);
  }
};

export const getCompany = async (req, res, next) => {
  try {
    const company = await Company.findOne({
      where: { id: req.params.id, userId: req.user.id },
      include: [
        {
          model: JobListing,
          as: 'jobListings'
        },
        {
          model: JobApplication,
          as: 'applications'
        }
      ]
    });

    if (!company) {
      throw new AppError('Company not found', StatusCodes.NOT_FOUND);
    }

    res.status(StatusCodes.OK).json({
      success: true,
      data: company
    });
  } catch (error) {
    next(error);
  }
};

export const updateCompany = async (req, res, next) => {
  try {
    const company = await Company.findOne({
      where: { id: req.params.id, userId: req.user.id }
    });

    if (!company) {
      throw new AppError('Company not found', StatusCodes.NOT_FOUND);
    }

    await company.update(req.body);

    res.status(StatusCodes.OK).json({
      success: true,
      data: company
    });
  } catch (error) {
    next(error);
  }
};

export const deleteCompany = async (req, res, next) => {
  try {
    const deletedCount = await Company.destroy({
      where: { id: req.params.id, userId: req.user.id }
    });

    if (deletedCount === 0) {
      throw new AppError('Company not found', StatusCodes.NOT_FOUND);
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: 'Company deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};