import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import SignUp from './components/SignUp';
import SignIn from './components/SignIn';
import FeedbackForm from './components/FeedbackForm';
import AdminDashboard from './components/AdminDashboard';
import './App.css'; 

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [username, setUsername] = useState(localStorage.getItem('username') || null);
  const [isAdmin, setIsAdmin] = useState(false);

  const logout = () => {
    setToken(null);
    setUsername(null);
    setIsAdmin(false);
    localStorage.removeItem('token');
    localStorage.removeItem('username');
  };

  return (
    <Router>
      <nav style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>
        <Link to="/" style={{ marginRight: 10 }}>Home</Link>
        {!token && <Link to="/signup" style={{ marginRight: 10 }}>Sign Up</Link>}
        {!token && <Link to="/signin" style={{ marginRight: 10 }}>Sign In</Link>}
        {token && !isAdmin && <Link to="/feedback" style={{ marginRight: 10 }}>Feedback</Link>}
        {isAdmin && <Link to="/admin" style={{ marginRight: 10 }}>Admin Dashboard</Link>}
        {token && <button onClick={logout}>Logout</button>}
      </nav>

      <Routes>
        <Route path="/" element={<h2>Welcome to the AI + React Feedback Platform</h2>} />
        <Route path="/signup" element={!token ? <SignUp /> : <Navigate to="/" />} />
        <Route path="/signin" element={!token ? <SignIn setToken={setToken} setUsername={setUsername} setIsAdmin={setIsAdmin} /> : <Navigate to="/" />} />
        <Route path="/feedback" element={token && !isAdmin ? <FeedbackForm token={token} /> : <Navigate to="/signin" />} />
        <Route path="/admin" element={token && isAdmin ? <AdminDashboard /> : <Navigate to="/signin" />} />
      </Routes>
    </Router>
  );
}

export default App;