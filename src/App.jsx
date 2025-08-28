import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import VideoSection from './components/VideoSection';
import QuestionSection from './components/QuestionSection';
import Conversation from './components/Conversation';
import './App.css';

const App = () => {
  const [videoUrl, setVideoUrl] = useState('');
  const [currentVideo, setCurrentVideo] = useState(null);
  const [question, setQuestion] = useState('');
  const [conversation, setConversation] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isInitializing, setIsInitializing] = useState(false);

  const API_BASE_URL = 'https://backend-of-thinktube.onrender.com';

  useEffect(() => {
    clearCurrentVideo();
  }, []);

  const clearCurrentVideo = async () => {
    try {
      await fetch(`${API_BASE_URL}/clear_current_video`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      setCurrentVideo(null);
      setConversation([]);
    } catch (error) {
      console.log('Failed to clear previous video:', error);
    }
  };

 


  const checkCurrentVideo = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/get_current_video`);
      if (response.ok) {
        const data = await response.json();
        setCurrentVideo(data);
      }
    } catch {
      console.log('No video currently loaded');
    }
  };

  const loadVideo = async (e) => {
    e.preventDefault();
    if (!videoUrl.trim()) {
      setError('Please enter a YouTube URL');
      return;
    }
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE_URL}/get_youtube_video_info`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ video_id: videoUrl }),
      });
      const data = await response.json();
      if (response.ok) {
        setCurrentVideo(data);
        setConversation([]);
      } else {
        setError(data.error || 'Failed to load video');
      }
    } catch {
      setError('Server not responding');
    } finally {
      setLoading(false);
    }
  };

  const initializeVideo = async () => {
    setIsInitializing(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE_URL}/initialize_video`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await response.json();
      if (response.ok) {
        setCurrentVideo(prev => ({ ...prev, initialized: true }));
      } else {
        setError(data.error || 'Failed to initialize');
      }
    } catch {
      setError('Initialization error');
    } finally {
      setIsInitializing(false);
    }
  };

  const askQuestion = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;
    if (!currentVideo) {
      setError('Load a video first!');
      return;
    }

    setLoading(true);
    setError('');
    const userMessage = { type: 'user', text: question, timestamp: new Date() };
    setConversation(prev => [...prev, userMessage]);

    try {
      const response = await fetch(`${API_BASE_URL}/quick_query`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      });
      const data = await response.json();
      if (response.ok) {
        const aiMessage = { type: 'ai', text: data.answer, timestamp: new Date() };
        setConversation(prev => [...prev, aiMessage]);
        setQuestion('');
      } else {
        setError(data.error || 'Failed to get answer');
      }
    } catch {
      setError('Error while asking question');
    } finally {
      setLoading(false);
    }
  };

  const clearConversation = () => setConversation([]);

  return (
    <div className="app">
      <div className="container">
        <Header />

        <VideoSection
          videoUrl={videoUrl}
          setVideoUrl={setVideoUrl}
          currentVideo={currentVideo}
          loading={loading}
          isInitializing={isInitializing}
          loadVideo={loadVideo}
          initializeVideo={initializeVideo}
          error={error}
        />
{conversation.length > 0 && (
          <Conversation conversation={conversation} />
        )}
        {currentVideo && (
          <QuestionSection
            question={question}
            setQuestion={setQuestion}
            loading={loading}
            askQuestion={askQuestion}
            clearConversation={clearConversation}
            conversation={conversation}
          />
        )}

        
      </div>
    </div>
  );
};

export default App;
