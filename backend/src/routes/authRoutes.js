import express from 'express';
import { register, login, refresh, logout, me, getAllUsers } from '../controllers/authController.js';
import { protect } from '../middleware/protect.js';
import { restrictTo } from '../middleware/restrictTo.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/refresh', refresh);
router.post('/logout', logout); // public logout so client can clear cookies anytime
router.get('/me', protect, me);
router.get('/users', protect, restrictTo('Admin'), getAllUsers);


export default router;
