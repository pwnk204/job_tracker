import express from "express";
import { JobApplicationController } from "../../controllers/index.js";
import { AuthMiddleware, ValidateMiddleware } from "../../middlewares/index.js";
import { JobApplicationValidator } from "../../validators/index.js";

const router = express.Router();

router.use(AuthMiddleware.verifyUser);

router
  .route("/")
  .post(
    ValidateMiddleware(JobApplicationValidator.createApplicationSchema),
    JobApplicationController.createApplication,
  )
  .get(JobApplicationController.getApplications);

router.route("/stats/analytics").get(JobApplicationController.getAnalytics);

router
  .route("/:id")
  .get(JobApplicationController.getApplicationById)
  .put(
    ValidateMiddleware(JobApplicationValidator.updateApplicationSchema),
    JobApplicationController.updateApplication,
  )
  .delete(JobApplicationController.deleteApplication);

export default router;
