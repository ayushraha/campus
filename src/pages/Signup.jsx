// client/src/pages/Signup.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './auth.css'; // Import external CSS

const Signup = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student' });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const signupUser = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/auth/signup", form);
      console.log("✅ Signup Success:", res.data);
      navigate("/login");
    } catch (err) {
      alert("Signup failed: " + (err.response?.data?.message || "Unknown error"));
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2 className="auth-title">Create Account</h2>
        <form onSubmit={signupUser} className="auth-form">
          <input name="name" placeholder="Name" onChange={handleChange} required />
          <input name="email" placeholder="Email" onChange={handleChange} required />
          <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
          <select name="role" onChange={handleChange}>
            <option value="student">Student</option>
            <option value="recruiter">Recruiter</option>
          </select>
          <button type="submit">Sign Up</button>
        </form>
      </div>
    </div>
  );
};

export default Signup;