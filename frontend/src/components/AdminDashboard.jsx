

import React, { useEffect, useState } from 'react';
import axios from 'axios';

function AdminDashboard() {
  const [summary, setSummary] = useState(null);
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const res = await axios.get('http://localhost:5000/api/admin/dashboard');
        setSummary(res.data.summary);
        setFeedbacks(res.data.feedbacks);
      } catch (err) {
        console.error('Error fetching dashboard', err);
      }
    }
    fetchDashboard();
  }, []);

  if (!summary) return <p>Loading dashboard...</p>;

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <p>Total Feedbacks: {summary.totalFeedbacks}</p>
      <p>Positive: {summary.positive}</p>
      <p>Negative: {summary.negative}</p>
      <p>Neutral: {summary.neutral}</p>

      <h3>All Feedbacks</h3>
      <table border="1" cellPadding="5" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>User ID</th>
            <th>Rating</th>
            <th>Comment</th>
            <th>Sentiment</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {feedbacks.length > 0 ? (
            feedbacks.map((fb, index) => (
              <tr key={index}>
                <td>{fb.userId}</td>
                <td>{fb.rating}</td>
                <td>{fb.comment}</td>
                <td>{fb.sentiment}</td>
                <td>{new Date(fb.date).toLocaleDateString()}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: 'center' }}>No feedbacks available</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;
