// src/components/Courses.jsx
import React, { useState } from 'react';
import axios from 'axios';
import './courses.css';

const Courses = () => {
  const [query, setQuery] = useState('');
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const response = await axios.get(
        `https://www.googleapis.com/youtube/v3/search`, {
          params: {
            q: query,
            key: process.env.REACT_APP_YOUTUBE_API_KEY,
            part: 'snippet',
            maxResults: 6,
            type: 'video'
          }
        }
      );
      setVideos(response.data.items || []);
    } catch (error) {
      console.error("Error fetching videos:", error);
      setVideos([]);
    }
    setLoading(false);
  };

  return (
    <div className="courses-container">
      <h3>📚 Courses</h3>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search for a topic..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={handleSearch}>🔍 Search</button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : videos.length === 0 ? (
        <p>No videos found. Try a different keyword.</p>
      ) : (
        <div className="video-grid">
          {videos.map((video) => (
            <div className="video-card" key={video.id.videoId}>
              <iframe
                width="280"
                height="160"
                src={`https://www.youtube.com/embed/${video.id.videoId}`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title={video.snippet.title}
              ></iframe>
              <p>{video.snippet.title}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Courses;
