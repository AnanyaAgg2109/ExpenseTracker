// User & Auth
export const getUser = () => {
  try {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};

export const setUser = (user) => {
  localStorage.setItem('user', JSON.stringify(user));
};

export const getToken = () => localStorage.getItem('token');
export const setToken = (token) => localStorage.setItem('token', token);

export const clearAuth = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

// Budget Limits
export const getBudgetLimits = () => {
  try {
    const limits = localStorage.getItem('budgetLimits');
    return limits ? JSON.parse(limits) : {};
  } catch {
    return {};
  }
};

export const setBudgetLimits = (limits) => {
  localStorage.setItem('budgetLimits', JSON.stringify(limits));
};

// Savings Goals
export const getSavingsGoals = () => {
  try {
    const goals = localStorage.getItem('savingsGoals');
    return goals ? JSON.parse(goals) : [];
  } catch {
    return [];
  }
};

export const setSavingsGoals = (goals) => {
  localStorage.setItem('savingsGoals', JSON.stringify(goals));
};

// Loan Tracking
export const getLoans = () => {
  try {
    const loans = localStorage.getItem('loans');
    return loans ? JSON.parse(loans) : [];
  } catch {
    return [];
  }
};

export const setLoans = (loans) => {
  localStorage.setItem('loans', JSON.stringify(loans));
};
