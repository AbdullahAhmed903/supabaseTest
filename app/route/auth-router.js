import express from 'express';
import { regitser, login, loginWithGoogle, loginWithGithub, loginWithLinkedin } from '../controller/auth-controller.js';
import authIndexRouter from '../../auth/index.js';
const authRouter = express.Router();




authRouter.post('/register', regitser);
authRouter.post('/login', login);

// Social login routes
authRouter.post('/login/google', loginWithGoogle);
authRouter.post('/login/github', loginWithGithub);
authRouter.post('/login/linkedin', loginWithLinkedin);

authRouter.use(authIndexRouter);









export default authRouter;
