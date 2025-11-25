import {Router} from "express";
import * as userController from '../controllers/user.controller.js'
import {body} from 'express-validator'
const router = Router();

router.post('/register',
    body('email').isEmail().withMessage('Email must be valid email address'),
    body('password').isLength({min:6}).withMessage('Password must be of minimun 6 Length'),
    userController.createUserController);

router.post('/login',
    body('email').isEmail().withMessage('Email must be valid email address'),
    body('password').isLength({min:6}).withMessage('Password must be of minimun 6 Length'),
    userController.loginController
    );

export default router;