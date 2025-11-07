'use client';

import { useState, useRef, useEffect } from 'react';
import { FaPlay, FaStop, FaSpinner } from 'react-icons/fa';

export default function StreamPlayer() {
  const [streamUrl, setStreamUrl] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState('');

  const handlePlay = () => {
    if (!streamUrl) {
      setError('Please enter a valid stream URL');
      return;
    }

    setIsLoading(true);
    setError('');
    
    // Reset the video source
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.src = streamUrl;
      videoRef.current.load();
    }
  };

  const handleStop = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.src = '';
      setIsPlaying(false);
      setIsLoading(false);
    }
  };

  const handleVideoLoadStart = () => {
    setIsLoading(true);
  };

  const handleVideoPlaying = () => {
    setIsLoading(false);
    setIsPlaying(true);
  };

  const handleVideoError = () => {
    setIsLoading(false);
    setError('Failed to load the stream. Please check the URL and try again.');
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Stream Player</h1>
      
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex flex-col space-y-4">
          <div>
            <label htmlFor="streamUrl" className="block text-sm font-medium text-gray-700 mb-1">
              Stream URL
            </label>
            <div className="flex space-x-2">
              <input
                type="text"
                id="streamUrl"
                value={streamUrl}
                onChange={(e) => setStreamUrl(e.target.value)}
                placeholder="Enter stream URL (e.g., https://example.com/stream.m3u8)"
                className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                disabled={isPlaying}
              />
              {!isPlaying ? (
                <button
                  onClick={handlePlay}
                  disabled={isLoading || !streamUrl}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <FaSpinner className="animate-spin -ml-1 mr-2 h-4 w-4" />
                      Loading...
                    </>
                  ) : (
                    <>
                      <FaPlay className="-ml-1 mr-2 h-4 w-4" />
                      Play
                    </>
                  )}
                </button>
              ) : (
                <button
                  onClick={handleStop}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                >
                  <FaStop className="-ml-1 mr-2 h-4 w-4" />
                  Stop
                </button>
              )}
            </div>
            {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
          </div>
        </div>
      </div>

      <div className="bg-black rounded-lg overflow-hidden">
        <video
          ref={videoRef}
          className="w-full h-auto max-h-[70vh]"
          controls
          autoPlay
          playsInline
          onLoadStart={handleVideoLoadStart}
          onPlaying={handleVideoPlaying}
          onError={handleVideoError}
          onEnded={() => setIsPlaying(false)}
        >
          Your browser does not support the video tag or the stream format.
        </video>
      </div>

      <div className="mt-6 text-sm text-gray-500">
        <h2 className="text-lg font-medium text-gray-900 mb-2">Supported Stream Formats</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>HLS (.m3u8)</li>
          <li>MPEG-DASH (.mpd)</li>
          <li>RTMP (requires Flash in some browsers)</li>
          <li>Standard video formats (.mp4, .webm, .ogg)</li>
        </ul>
      </div>
    </div>
  );
}
