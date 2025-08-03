// src/components/ResumeMaker.jsx
import React, { useState } from 'react';
import jsPDF from 'jspdf';
import '../styles/resumeMaker.css';

const ResumeMaker = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    summary: '',
    education: '',
    experience: '',
    skills: '',
    projects: '',
    linkedin: '',
    github: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const generatePDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text(form.name, 20, 20);

    doc.setFontSize(12);
    doc.text(`Email: ${form.email}`, 20, 30);
    doc.text(`Phone: ${form.phone}`, 20, 37);
    doc.text(`LinkedIn: ${form.linkedin}`, 20, 44);
    doc.text(`GitHub: ${form.github}`, 20, 51);

    doc.setFontSize(14);
    doc.text('Summary:', 20, 60);
    doc.setFontSize(12);
    doc.text(form.summary, 20, 67);

    doc.setFontSize(14);
    doc.text('Education:', 20, 80);
    doc.setFontSize(12);
    doc.text(form.education, 20, 87);

    doc.setFontSize(14);
    doc.text('Experience:', 20, 100);
    doc.setFontSize(12);
    doc.text(form.experience, 20, 107);

    doc.setFontSize(14);
    doc.text('Skills:', 20, 120);
    doc.setFontSize(12);
    doc.text(form.skills, 20, 127);

    doc.setFontSize(14);
    doc.text('Projects:', 20, 140);
    doc.setFontSize(12);
    doc.text(form.projects, 20, 147);

    doc.save(`${form.name}_resume.pdf`);
  };

  return (
    <div className="resume-maker">
      <h2>📝 Resume Maker</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <input type="text" name="name" placeholder="Full Name" onChange={handleChange} />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} />
        <input type="text" name="phone" placeholder="Phone" onChange={handleChange} />
        <input type="text" name="linkedin" placeholder="LinkedIn URL" onChange={handleChange} />
        <input type="text" name="github" placeholder="GitHub URL" onChange={handleChange} />
        <textarea name="summary" placeholder="Professional Summary" onChange={handleChange} />
        <textarea name="education" placeholder="Education" onChange={handleChange} />
        <textarea name="experience" placeholder="Experience" onChange={handleChange} />
        <textarea name="skills" placeholder="Skills" onChange={handleChange} />
        <textarea name="projects" placeholder="Projects" onChange={handleChange} />
        <button onClick={generatePDF}>Generate PDF</button>
      </form>
    </div>
  );
};

export default ResumeMaker;
