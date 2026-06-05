import express from 'express';
import { freeModel, premiumModel, purgeCache } from '../controllers/aiController.js';
import { protect } from '../middleware/protect.js';
import { restrictTo } from '../middleware/restrictTo.js';

const router = express.Router();

router.get('/free-model', protect, freeModel);
router.post('/premium-model', protect, restrictTo('Premium_User', 'Admin'), premiumModel);
router.delete('/purge-cache', protect, restrictTo('Admin'), purgeCache);

export default router;
