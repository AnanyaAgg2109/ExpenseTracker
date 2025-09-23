const express = require('express');
const router = express.Router();
const { createIncome, getIncomes, updateIncome, deleteIncome } = require('../controllers/incomeController');
const auth = require('../middleware/auth');

// All routes require authentication
router.use(auth);

// POST /api/income
router.post('/', createIncome);

// GET /api/income
router.get('/', getIncomes);

// PUT /api/income/:id
router.put('/:id', updateIncome);

// DELETE /api/income/:id
router.delete('/:id', deleteIncome);

module.exports = router;
