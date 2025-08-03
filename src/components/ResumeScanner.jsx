import React, { useState } from 'react';
import axios from 'axios';

const ResumeScanner = () => {
  const [file, setFile] = useState(null);
  const [scanResult, setScanResult] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleScan = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append('resume', file);

    try {
      const response = await axios.post('https://api.apilayer.com/resume-parser', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'apikey': 'your_api_key_here'
        }
      });
      setScanResult(JSON.stringify(response.data, null, 2));
    } catch (error) {
      console.error('Resume scan failed:', error);
      setScanResult('Error scanning resume.');
    }
  };

  return (
    <div>
      <h3>🔍 Resume Scanner</h3>
      <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} />
      <button onClick={handleScan}>Scan Resume</button>
      <pre>{scanResult}</pre>
    </div>
  );
};

export default ResumeScanner;