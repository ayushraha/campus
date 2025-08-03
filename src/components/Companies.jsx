import React from 'react';
import '../styles/component.css';

const Companies = () => {
  const companies = ['Google', 'Microsoft', 'Amazon', 'Infosys'];

  return (
    <div className="component-box">
      <h3>🏢 Companies Visited</h3>
      <ul>
        {companies.map((c, i) => (
          <li key={i}>{c}</li>
        ))}
      </ul>
    </div>
  );
};

export default Companies;
