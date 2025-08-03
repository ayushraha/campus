// src/pages/RecruiterDashboard.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/recruiterDashboard.css';

const RecruiterDashboard = () => {
  const [profile, setProfile] = useState({ name: '', company: '', email: '', phone: '' });
  const [editing, setEditing] = useState(false);
  const [notification, setNotification] = useState('');
  const [job, setJob] = useState({ position: '', company: '', description: '' });

  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (user) setProfile(user);
  }, [user]);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleJobChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const saveChanges = async () => {
    try {
      const res = await axios.put('http://localhost:5000/api/recruiter/update', profile, {
        headers: { Authorization: `Bearer ${token}` },
      });
      localStorage.setItem('user', JSON.stringify(res.data.updatedUser));
      setNotification('Profile updated successfully!');
      setEditing(false);
    } catch (err) {
      console.error(err);
      setNotification('Error updating profile.');
    }
  };

  const handleJobPost = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/jobs/add', job, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNotification('Job posted successfully!');
      setJob({ position: '', company: '', description: '' });
    } catch (err) {
      console.error(err);
      setNotification('Error posting job.');
    }
  };

  if (!user || user.role !== 'recruiter') {
    return <h2>🚫 Unauthorized Access</h2>;
  }

  return (
    <div className="recruiter-dashboard">
      <h2>👔 Recruiter Dashboard</h2>
      {notification && <div className="notification">{notification}</div>}

      <div className="profile-section">
        <h3>Recruiter Profile</h3>
        <input name="name" value={profile.name} onChange={handleChange} disabled={!editing} placeholder="Name" />
        <input name="company" value={profile.company} onChange={handleChange} disabled={!editing} placeholder="Company" />
        <input name="email" value={profile.email} onChange={handleChange} disabled={!editing} placeholder="Email" />
        <input name="phone" value={profile.phone} onChange={handleChange} disabled={!editing} placeholder="Phone" />

        {!editing ? (
          <button onClick={() => setEditing(true)}>Edit</button>
        ) : (
          <button onClick={saveChanges}>Save</button>
        )}
      </div>

      <div className="job-form">
        <h3>📢 Post a Job</h3>
        <input name="position" value={job.position} onChange={handleJobChange} placeholder="Job Position" />
        <input name="company" value={job.company} onChange={handleJobChange} placeholder="Company Name" />
        <textarea name="description" value={job.description} onChange={handleJobChange} placeholder="Job Description"></textarea>
        <button onClick={handleJobPost}>Post Job</button>
      </div>
    </div>
  );
};

export default RecruiterDashboard;
