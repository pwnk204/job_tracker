import express from 'express';
import authRouter from './auth.route.js';
import userRouter from './user.route.js';
import jobApplicationRouter from './jobApplication.route.js';
import noteRouter from './note.route.js'


const router = express.Router();

router.use('/auth', authRouter);
router.use('/users', userRouter);
router.use('/applications/:applicationId/notes', noteRouter);
router.use('/applications', jobApplicationRouter);

export default router