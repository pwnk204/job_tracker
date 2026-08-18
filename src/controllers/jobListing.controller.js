import { StatusCodes } from 'http-status-codes';
import db from '../models/index.js';
import  AppError from '../utils/error/app.error.js';

const { JobListing, Company, JobApplication } = db;

export const createJobListing = async (req, res, next) => {
  try {
    const companyExists = await Company.findOne({
      where: { id: req.body.companyId, userId: req.user.id }
    });

    if (!companyExists) {
      throw new AppError('Provided Company ID not found', StatusCodes.NOT_FOUND);
    }

    const jobListing = await JobListing.create({
      ...req.body,
      userId: req.user.id
    });

    res.status(StatusCodes.CREATED).json({
      success: true,
      data: jobListing
    });
  } catch (error) {
    next(error);
  }
};

export const getJobListings = async (req, res, next) => {
  try {
    const { companyId } = req.query;
    const whereClause = { userId: req.user.id };
    
    if (companyId) {
      whereClause.companyId = companyId;
    }

    const jobListings = await JobListing.findAll({
      where: whereClause,
      order: [['createdAt', 'DESC']],
      include: [
        {
          model: Company,
          as: 'company',
          attributes: ['name', 'website', 'industry']
        }
      ]
    });

    res.status(StatusCodes.OK).json({
      success: true,
      results: jobListings.length,
      data: jobListings
    });
  } catch (error) {
    next(error);
  }
};

export const getJobListing = async (req, res, next) => {
  try {
    const jobListing = await JobListing.findOne({
      where: { id: req.params.id, userId: req.user.id },
      include: [
        {
          model: Company,
          as: 'company'
        },
        {
          model: JobApplication,
          as: 'applications'
        }
      ]
    });

    if (!jobListing) {
      throw new AppError('Job listing not found', StatusCodes.NOT_FOUND);
    }

    res.status(StatusCodes.OK).json({
      success: true,
      data: jobListing
    });
  } catch (error) {
    next(error);
  }
};

export const updateJobListing = async (req, res, next) => {
  try {
    const jobListing = await JobListing.findOne({
      where: { id: req.params.id, userId: req.user.id }
    });

    if (!jobListing) {
      throw new AppError('Job listing not found', StatusCodes.NOT_FOUND);
    }

    if (req.body.companyId && req.body.companyId !== jobListing.companyId) {
      const companyExists = await Company.findOne({
        where: { id: req.body.companyId, userId: req.user.id }
      });
      if (!companyExists) {
        throw new AppError('Target Company ID not found', StatusCodes.NOT_FOUND);
      }
    }

    await jobListing.update(req.body);

    res.status(StatusCodes.OK).json({
      success: true,
      data: jobListing
    });
  } catch (error) {
    next(error);
  }
};

export const deleteJobListing = async (req, res, next) => {
  try {
    const deletedCount = await JobListing.destroy({
      where: { id: req.params.id, userId: req.user.id }
    });

    if (deletedCount === 0) {
      throw new AppError('Job listing not found', StatusCodes.NOT_FOUND);
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: 'Job listing deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};