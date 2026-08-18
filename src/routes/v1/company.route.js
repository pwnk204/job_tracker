import express from 'express';
import { CompanyController } from '../../controllers/index.js';
import { AuthMiddleware, ValidateMiddleware } from '../../middlewares/index.js';
import {  CompanyValidator } from '../../validators/index.js';

const router = express.Router();

router.use(AuthMiddleware.verifyUser);

router.route('/')
  .post(ValidateMiddleware(CompanyValidator.createCompanySchema), CompanyController.createCompany)
  .get(CompanyController.getCompanies);

router.route('/:id')
  .get(CompanyController.getCompany)
  .put(ValidateMiddleware(CompanyValidator.updateCompanySchema), CompanyController.updateCompany)
  .delete(CompanyController.deleteCompany);

export default router;