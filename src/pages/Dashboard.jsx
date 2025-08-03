// src/pages/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import '../styles/dashboard.css';
import Courses from '../components/Courses';
import IDE from '../components/IDE';
import Leaderboard from '../components/Leaderboard';
import ResumeScanner from '../components/ResumeScanner';
import Companies from '../components/Companies';
import ResumeMaker from '../components/ResumeMaker';

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState('courses');
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) setUserName(user.name);
  }, []);

  const renderSection = () => {
    switch (activeSection) {
      case 'courses':
        return <Courses />;
      case 'ide':
        return <IDE />;
      case 'leaderboard':
        return <Leaderboard />;
      case 'resumeScanner':
        return <ResumeScanner />;
      case 'companies':
        return <Companies />;
      case 'resumeMaker':
        return <ResumeMaker />;
      default:
        return <Courses />;
    }
  };

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <h2>👋 Welcome {userName || "User"}</h2>
        <ul>
          <li onClick={() => setActiveSection('courses')}>📚 Courses</li>
          <li onClick={() => setActiveSection('ide')}>💻 IDE</li>
          <li onClick={() => setActiveSection('leaderboard')}>🏆 Leaderboard</li>
          <li onClick={() => setActiveSection('resumeScanner')}>🔍 Resume Scanner</li>
          <li onClick={() => setActiveSection('companies')}>🏢 Companies</li>
          <li onClick={() => setActiveSection('resumeMaker')}>📝 Resume Maker</li>
        </ul>
      </aside>
      <main className="main-content">
        {renderSection()}
      </main>
    </div>
  );
};

export default Dashboard;
