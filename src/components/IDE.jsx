import React from 'react';
import '../styles/component.css';

const IDE = () => {
  return (
    <div className="component-box">
      <h3>💻 Online IDE</h3>
      <iframe
        src="https://onecompiler.com/embed/javascript"
        width="100%"
        height="400px"
        frameBorder="0"
        title="Online IDE"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default IDE;