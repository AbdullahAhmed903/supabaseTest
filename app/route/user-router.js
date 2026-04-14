import express from 'express';
import { completeProfile } from '../controller/user-controller.js';
import { auth } from '../Middleware/authentication.js';

const userRouter = express.Router();

// Endpoint to complete user profile
userRouter.post('/complete-profile',auth(), completeProfile);

export default userRouter;
