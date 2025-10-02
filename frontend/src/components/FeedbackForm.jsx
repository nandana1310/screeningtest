import React, { useState } from 'react';
import axios from 'axios';

function FeedbackForm({ token }) {
  const [form, setForm] = useState({ rating: 5, comment: '' });
  const [message, setMessage] = useState('');
  const [sentiment, setSentiment] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setMessage('');
    setSentiment('');
    try {
      const res = await axios.post('http://localhost:5000/api/feedback', form, {
  headers: { Authorization: `Bearer ${token}` }
});

      setMessage(res.data.message);
      setSentiment(res.data.sentiment);
      setForm({ rating: 5, comment: '' });
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error occurred');
    }
  };

  return (
    <div>
      <h2>Submit Feedback</h2>
      {message && <p>{message}</p>}
      {sentiment && <p>Sentiment detected: <b>{sentiment}</b></p>}
      <form onSubmit={handleSubmit}>
        <label>Rating (1-5): </label>
        <select name="rating" value={form.rating} onChange={handleChange}>
          {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
        </select><br />
        <textarea name="comment" placeholder="Your comments" value={form.comment} onChange={handleChange} required rows={5} cols={40} /><br />
        <button type="submit">Submit Feedback</button>
      </form>
    </div>
  );
}

export default FeedbackForm;