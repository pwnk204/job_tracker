import express from 'express';
import authRouter from './auth.route.js';
import userRouter from './user.route.js';
import jobApplicationRouter from './user.route.js';


const router = express.Router();

router.use('/auth', authRouter);
router.use('/users', userRouter);
router.use('/applications', jobApplicationRouter);


export default router