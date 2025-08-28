import React from 'react';

const VideoSection = ({
  videoUrl, setVideoUrl, currentVideo,
  loading, isInitializing, loadVideo, initializeVideo, error
}) => {
  return (
    <div className="video-section">
      <form onSubmit={loadVideo} className="video-form">
        <div className="input-group">
          <input
            type="text"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            placeholder="Enter YouTube URL..."
            className="video-input"
            disabled={loading}
          />
          <button type="submit" disabled={loading} className="load-btn">
            {loading ? "Loading..." : "Load Video"}
          </button>
        </div>
      </form>

      {error && <div className="error-message"><p>{error}</p></div>}

      {currentVideo && (
        <div className="video-status">
          <h3>Current Video</h3>
          <p><strong>ID:</strong> {currentVideo.video_id}</p>
          <p>
            <strong>Status:</strong>
            <span className={`status ${currentVideo.initialized ? "ready" : "loaded"}`}>
              {currentVideo.initialized ? "Ready for questions" : "Loaded (Initialize required)"}
            </span>
          </p>

          <div className="video-embed">
            <iframe
              width="100%" height="450"
              src={`https://www.youtube.com/embed/${currentVideo.video_id}`}
              title="YouTube video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>

          {!currentVideo.initialized && (
            <button
              onClick={initializeVideo}
              disabled={isInitializing}
              className="initialize-btn"
            >
              {isInitializing ? "Initializing..." : "Initialize for Questions"}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default VideoSection;
