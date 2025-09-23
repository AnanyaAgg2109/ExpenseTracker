import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Income from './pages/Income';
import './App.css';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>Loading...</div>;
  }
  
  return isAuthenticated ? children : <Navigate to="/login" />;
};

// Public Route Component (redirect to dashboard if authenticated)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>Loading...</div>;
  }
  
  return !isAuthenticated ? children : <Navigate to="/dashboard" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
            <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
            
            {/* Protected Routes */}
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/income" element={<ProtectedRoute><Income /></ProtectedRoute>} />
            
            {/* Placeholder routes for other pages */}
            <Route path="/expenses" element={<ProtectedRoute><div style={{ padding: '20px' }}><h2>Expenses Page</h2><p>Coming soon...</p></div></ProtectedRoute>} />
            <Route path="/budget" element={<ProtectedRoute><div style={{ padding: '20px' }}><h2>Budget Page</h2><p>Coming soon...</p></div></ProtectedRoute>} />
            <Route path="/savings" element={<ProtectedRoute><div style={{ padding: '20px' }}><h2>Savings Page</h2><p>Coming soon...</p></div></ProtectedRoute>} />
            <Route path="/loans" element={<ProtectedRoute><div style={{ padding: '20px' }}><h2>Loans Page</h2><p>Coming soon...</p></div></ProtectedRoute>} />
            <Route path="/analytics" element={<ProtectedRoute><div style={{ padding: '20px' }}><h2>Analytics Page</h2><p>Coming soon...</p></div></ProtectedRoute>} />
            
            {/* Default redirect */}
            <Route path="/" element={<Navigate to="/dashboard" />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
