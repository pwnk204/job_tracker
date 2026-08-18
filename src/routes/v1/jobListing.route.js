import express from 'express';
import { JobListingController } from '../../controllers/index.js';
import { AuthMiddleware, ValidateMiddleware } from '../../middlewares/index.js';
import { JobListingValidator } from '../../validators/index.js';

const router = express.Router();

router.use(AuthMiddleware.verifyUser);

router.route('/')
  .post(ValidateMiddleware(JobListingValidator.createJobListingSchema), JobListingController.createJobListing)
  .get(JobListingController.getJobListings);

router.route('/:id')
  .get(JobListingController.getJobListing)
  .put(ValidateMiddleware(JobListingValidator.updateJobListingSchema), JobListingController.updateJobListing)
  .delete(JobListingController.deleteJobListing);

export default router;