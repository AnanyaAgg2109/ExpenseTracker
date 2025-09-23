const express = require('express');
const router = express.Router();
const { createOrUpdateBudget, getBudgets, deleteBudget } = require('../controllers/budgetController');
const auth = require('../middleware/auth');

// All routes require authentication
router.use(auth);

// POST /api/budget
router.post('/', createOrUpdateBudget);

// GET /api/budget
router.get('/', getBudgets);

// DELETE /api/budget/:id
router.delete('/:id', deleteBudget);

module.exports = router;
