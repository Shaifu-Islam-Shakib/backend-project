import express from 'express';
import * as authController from '../controllers/auth/authController.js';
import * as middlewear from '../middlewears/middlewear.js';
const router = express.Router();
router
.post('/register',authController.register)
.post('/login', authController.login)
.post('/logout',middlewear.authenticate,authController.logout)
.post('/refresh',authController.newAccessToken);
export default router;