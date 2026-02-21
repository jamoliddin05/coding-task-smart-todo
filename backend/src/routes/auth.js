import express from 'express';
import User from '../models/User.js';
import RefreshToken from '../models/RefreshToken.js';
import { UserRepository } from '../repositories/user.repository.js';
import { RefreshTokenRepository } from '../repositories/refreshToken.repository.js';
import { AuthService } from '../services/auth.service.js';
import { AuthController } from '../controllers/auth.controller.js';

const router = express.Router();

const userRepository = new UserRepository(User);
const refreshTokenRepository = new RefreshTokenRepository(RefreshToken);
const authService = new AuthService(userRepository, refreshTokenRepository);
const authController = new AuthController(authService);

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/refresh', authController.refresh);
router.post('/logout', authController.logout);

export default router;
 