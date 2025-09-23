const Budget = require('../models/Budget');

const createOrUpdateBudget = async (req, res) => {
  try {
    const { category, limit, period } = req.body;
    
    // Use upsert to create or update existing budget
    const budget = await Budget.findOneAndUpdate(
      { userId: req.user._id, category, period },
      { limit, startDate: new Date() },
      { new: true, upsert: true, runValidators: true }
    );
    
    res.json({ 
      message: budget.isNew ? 'Budget created successfully' : 'Budget updated successfully', 
      budget 
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getBudgets = async (req, res) => {
  try {
    const { period } = req.query;
    
    let query = { userId: req.user._id };
    if (period) {
      query.period = period;
    }
    
    const budgets = await Budget.find(query).sort({ category: 1 });
    
    res.json({ budgets });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteBudget = async (req, res) => {
  try {
    const budget = await Budget.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });
    
    if (!budget) {
      return res.status(404).json({ error: 'Budget not found' });
    }
    
    res.json({ message: 'Budget deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createOrUpdateBudget,
  getBudgets,
  deleteBudget
};
