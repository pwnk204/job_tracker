import db from "../models/index.js";
import logger from "../config/logger.js";
import AppError from "../utils/error/app.error.js";
import { StatusCodes } from "http-status-codes";
import { success } from "zod";
import { Op } from "sequelize";

const { JobApplication, sequelize } = db;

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



export const getAnalytics = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { month } = req.query;

   
    let startDate, endDate, prevStartDate, prevEndDate;
    const today = new Date();

    if (month) {
      const [year, m] = month.split('-');
      startDate = new Date(year, m - 1, 1);
      endDate = new Date(year, m, 0, 23, 59, 59, 999);
      prevStartDate = new Date(year, m - 2, 1);
      prevEndDate = new Date(year, m - 1, 0, 23, 59, 59, 999);
    } else {
      startDate = new Date(0); 
      endDate = today;
      prevStartDate = null;
      prevEndDate = null;
    }

   
    const getStats = async (start, end) => {
      if (!start || !end) return { total: 0, active: 0, interviews: 0, offers: 0, rejected: 0, rawMap: {} };
      

      const counts = await JobApplication.findAll({
        attributes: [
          'status', 
          [sequelize.fn('COUNT', sequelize.col('status')), 'count']
        ],
        where: { userId, createdAt: { [Op.between]: [start, end] } },
        group: ['status'],
        raw: true 
      });

      const countMap = {};
      counts.forEach(c => countMap[c.status] = parseInt(c.count, 10));

      const total = Object.values(countMap).reduce((a, b) => a + b, 0);
      const active = (countMap['Applied'] || 0) + (countMap['Interviewing'] || 0);

      return {
        total,
        active,
        interviews: countMap['Interviewing'] || 0,
        offers: countMap['Offered'] || 0,
        rejected: countMap['Rejected'] || 0,
        rawMap: countMap
      };
    };

   
    const [currentStats, previousStats] = await Promise.all([
      getStats(startDate, endDate),
      getStats(prevStartDate, prevEndDate)
    ]);

 
    const trends = {
      total: currentStats.total - previousStats.total,
      active: currentStats.active - previousStats.active,
      interviews: currentStats.interviews - previousStats.interviews,
      offers: currentStats.offers - previousStats.offers,
      rejected: currentStats.rejected - previousStats.rejected,
    };

   
    const lightweightApps = await JobApplication.findAll({
      attributes: ['companyName', 'status', 'createdAt'],
      where: { userId, createdAt: { [Op.between]: [startDate, endDate] } },
      raw: true
    });

    const companyMap = {};
    const timeData = {};

    lightweightApps.forEach(app => {
  
      if (!companyMap[app.companyName]) {
        companyMap[app.companyName] = { name: app.companyName, total: 0, interview: 0, offer: 0 };
      }
      companyMap[app.companyName].total++;
      if (app.status === 'Interviewing') companyMap[app.companyName].interview++;
      if (app.status === 'Offered') companyMap[app.companyName].offer++;

     
      const dateLabel = month 
        ? new Date(app.createdAt).getDate().toString() 
        : new Date(app.createdAt).toLocaleString('default', { month: 'short', year: '2-digit' });
      timeData[dateLabel] = (timeData[dateLabel] || 0) + 1;
    });

    const topCompanies = Object.values(companyMap)
      .sort((a, b) => b.total - a.total)
      .slice(0, 5);

    const attentionApps = await JobApplication.findAll({
      attributes: ['companyName', 'followUpDate'],
      where: {
        userId,
        followUpDate: { [Op.lte]: today },
        status: { [Op.notIn]: ['Rejected', 'Offered'] }
      },
      order: [['followUpDate', 'ASC']],
      limit: 5,
      raw: true
    });

    const attention = attentionApps.map(app => ({
      type: 'Follow-up due',
      company: app.companyName
    }));

    const rates = {
      response: currentStats.total > 0 ? (((currentStats.interviews + currentStats.offers + currentStats.rejected) / currentStats.total) * 100).toFixed(1) : 0,
      interview: currentStats.total > 0 ? ((currentStats.interviews / currentStats.total) * 100).toFixed(1) : 0,
      offer: currentStats.total > 0 ? ((currentStats.offers / currentStats.total) * 100).toFixed(1) : 0,
      avgTime: '14 days'
    };

    const applied = currentStats.rawMap['Applied'] || 0;
    const interview = currentStats.interviews + currentStats.offers;
    
    const pipeline = {
      applied: currentStats.total, 
      screening: Math.floor((currentStats.total + interview) / 2), 
      assessment: Math.floor((currentStats.total + interview) / 2.5), 
      interview: interview,
      finalRound: Math.floor((interview + currentStats.offers) / 2), 
      offer: currentStats.offers
    };

    res.status(200).json({
      success: true,
      data: {
        summary: currentStats,
        trends,
        rates,
        pipeline,
        distribution: [
          applied,
          pipeline.screening,
          pipeline.assessment,
          currentStats.interviews,
          currentStats.offers,
          currentStats.rejected
        ],
        timeSeries: { labels: Object.keys(timeData), data: Object.values(timeData) },
        topCompanies,
        attention
      }
    });
  } catch (error) {
    next(error);
  }
};