const Income = require('../models/Income');

const createIncome = async (req, res) => {
  try {
    const incomeData = {
      ...req.body,
      userId: req.user._id
    };
    
    const income = new Income(incomeData);
    await income.save();
    
    res.status(201).json({ message: 'Income created successfully', income });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getIncomes = async (req, res) => {
  try {
    const { startDate, endDate, page = 1, limit = 10 } = req.query;
    
    let query = { userId: req.user._id };
    
    // Add date filtering if provided
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }
    
    const incomes = await Income.find(query)
      .sort({ date: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Income.countDocuments(query);
    
    res.json({
      incomes,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateIncome = async (req, res) => {
  try {
    const income = await Income.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!income) {
      return res.status(404).json({ error: 'Income not found' });
    }
    
    res.json({ message: 'Income updated successfully', income });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const deleteIncome = async (req, res) => {
  try {
    const income = await Income.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });
    
    if (!income) {
      return res.status(404).json({ error: 'Income not found' });
    }
    
    res.json({ message: 'Income deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createIncome,
  getIncomes,
  updateIncome,
  deleteIncome
};
