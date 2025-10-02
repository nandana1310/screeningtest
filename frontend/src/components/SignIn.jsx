import React, { useState } from 'react';
import axios from 'axios';

function SignIn({ setToken, setUsername, setIsAdmin }) {
  const [form, setForm] = useState({ username: '', password: '' });
  const [message, setMessage] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setMessage('');
    try {
      // Check if admin login
      if (form.username === 'admin' && form.password === 'admin123') {
        // Admin login
        await axios.post('http://localhost:5000/api/admin/login', form);
        setIsAdmin(true);
        setToken('admin-token'); // dummy token for admin
        setUsername('admin');
        localStorage.setItem('token', 'admin-token');
        localStorage.setItem('username', 'admin');
        return;
      }

      const res = await axios.post('http://localhost:5000/api/auth/signin', form);
      setToken(res.data.token);
      setUsername(res.data.username);
      setIsAdmin(false);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('username', res.data.username);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error occurred');
    }
  };

  return (
    <div>
      <h2>Sign In</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <input name="username" placeholder="Username" value={form.username} onChange={handleChange} required /><br />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required /><br />
        <button type="submit">Sign In</button>
      </form>
    </div>
  );
}

export default SignIn;