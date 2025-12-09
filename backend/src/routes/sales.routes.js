
import express from 'express';
const router = express.Router();
import getSales  from '../controllers/sales.controller.js';

// GET /api/sales
// Query params: search, region, gender, ageRange, productCategory, tags, paymentMethod, startDate, endDate, sort, page, pageSize
router.get('/', getSales);

export default router;
