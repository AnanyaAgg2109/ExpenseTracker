const express = require('express');
const router = express.Router();
const { createExpense, getExpenses, updateExpense, deleteExpense } = require('../controllers/expenseController');
const auth = require('../middleware/auth');

// All routes require authentication
router.use(auth);

// POST /api/expense
router.post('/', createExpense);

// GET /api/expense
router.get('/', getExpenses);

// PUT /api/expense/:id
router.put('/:id', updateExpense);

// DELETE /api/expense/:id
router.delete('/:id', deleteExpense);

module.exports = router;
