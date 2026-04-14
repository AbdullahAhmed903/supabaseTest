import express from 'express';
import { submitContact } from '../controller/contact-controller.js';

const contactRouter = express.Router();

contactRouter.post('/', submitContact);

export default contactRouter;
