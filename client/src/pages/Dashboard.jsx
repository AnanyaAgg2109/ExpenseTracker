import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import api from '../utils/api';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [overview, setOverview] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    remainingBudget: 0
  });
  const [recentTransactions, setRecentTransactions] = useState([]);

  useEffect(() => {
    fetchOverviewData();
  }, []);

  const fetchOverviewData = async () => {
    try {
      // Fetch recent income and expenses
      const [incomeRes, expenseRes] = await Promise.all([
        api.get('/income?limit=5'),
        api.get('/expense?limit=5')
      ]);

      const totalIncome = incomeRes.data.incomes.reduce((sum, income) => sum + income.amount, 0);
      const totalExpenses = expenseRes.data.expenses.reduce((sum, expense) => sum + expense.amount, 0);

      setOverview({
        totalIncome,
        totalExpenses,
        remainingBudget: totalIncome - totalExpenses
      });

      // Combine and sort recent transactions
      const combined = [
        ...incomeRes.data.incomes.map(item => ({ ...item, type: 'income' })),
        ...expenseRes.data.expenses.map(item => ({ ...item, type: 'expense' }))
      ].sort((a, b) => new Date(b.date) - new Date(a.date));

      setRecentTransactions(combined.slice(0, 5));
    } catch (error) {
      console.error('Error fetching overview data:', error);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>Welcome, {user?.name}!</h1>
        <button 
          onClick={logout}
          style={{ 
            padding: '8px 16px', 
            backgroundColor: '#dc3545', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px' 
          }}
        >
          Logout
        </button>
      </div>

      {/* Overview Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h3>Total Income</h3>
          <p style={{ fontSize: '24px', color: '#28a745', margin: 0 }}>
            ${overview.totalIncome.toFixed(2)}
          </p>
        </div>
        <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h3>Total Expenses</h3>
          <p style={{ fontSize: '24px', color: '#dc3545', margin: 0 }}>
            ${overview.totalExpenses.toFixed(2)}
          </p>
        </div>
        <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h3>Remaining Budget</h3>
          <p style={{ fontSize: '24px', color: overview.remainingBudget >= 0 ? '#28a745' : '#dc3545', margin: 0 }}>
            ${overview.remainingBudget.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Navigation Links */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '30px' }}>
        <Link to="/income" style={{ padding: '15px', textAlign: 'center', backgroundColor: '#007bff', color: 'white', textDecoration: 'none', borderRadius: '6px' }}>
          Manage Income
        </Link>
        <Link to="/expenses" style={{ padding: '15px', textAlign: 'center', backgroundColor: '#6f42c1', color: 'white', textDecoration: 'none', borderRadius: '6px' }}>
          Manage Expenses
        </Link>
        <Link to="/budget" style={{ padding: '15px', textAlign: 'center', backgroundColor: '#fd7e14', color: 'white', textDecoration: 'none', borderRadius: '6px' }}>
          Budget Management
        </Link>
        <Link to="/savings" style={{ padding: '15px', textAlign: 'center', backgroundColor: '#20c997', color: 'white', textDecoration: 'none', borderRadius: '6px' }}>
          Savings Goals
        </Link>
        <Link to="/loans" style={{ padding: '15px', textAlign: 'center', backgroundColor: '#e83e8c', color: 'white', textDecoration: 'none', borderRadius: '6px' }}>
          Loan Tracking
        </Link>
        <Link to="/analytics" style={{ padding: '15px', textAlign: 'center', backgroundColor: '#17a2b8', color: 'white', textDecoration: 'none', borderRadius: '6px' }}>
          Analytics
        </Link>
      </div>

      {/* Recent Transactions */}
      <div>
        <h3>Recent Transactions</h3>
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '15px' }}>
          {recentTransactions.length > 0 ? (
            recentTransactions.map((transaction, index) => (
              <div key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: index < recentTransactions.length - 1 ? '1px solid #eee' : 'none' }}>
                <div>
                  <strong>{transaction.type === 'income' ? transaction.source : transaction.category}</strong>
                  <br />
                  <small>{new Date(transaction.date).toLocaleDateString()}</small>
                </div>
                <span style={{ color: transaction.type === 'income' ? '#28a745' : '#dc3545', fontWeight: 'bold' }}>
                  {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                </span>
              </div>
            ))
          ) : (
            <p style={{ textAlign: 'center', color: '#666' }}>No recent transactions</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
