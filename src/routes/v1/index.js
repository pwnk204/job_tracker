import express from 'express';
import authRouter from './auth.route.js';
import userRouter from './user.route.js';
import jobApplicationRouter from './jobApplication.route.js';
import noteRouter from './note.route.js';
import companyRouter from "./company.route.js";
import jobListingRouter from "./jobListing.route.js";


const router = express.Router();

router.use('/auth', authRouter);
router.use('/users', userRouter);
router.use('/applications/:applicationId/notes', noteRouter);
router.use('/applications', jobApplicationRouter);
router.use('/companies', companyRouter);
router.use('/job-listings', jobListingRouter);

export default router