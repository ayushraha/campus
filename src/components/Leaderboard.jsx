import React from 'react';
import '../styles/component.css';

const Leaderboard = () => {
  const users = [
    { name: 'Aayush', points: 95 },
    { name: 'Priya', points: 87 },
    { name: 'Rahul', points: 80 }
  ];

  return (
    <div className="component-box">
      <h3>🏆 Leaderboard</h3>
      <ol>
        {users.map((user, index) => (
          <li key={index}>{user.name} - {user.points} pts</li>
        ))}
      </ol>
    </div>
  );
};

export default Leaderboard;