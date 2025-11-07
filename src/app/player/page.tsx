'use client';

import { useState, useRef, useEffect } from 'react';
import { FaPlay, FaPause, FaVolumeUp, FaVolumeMute, FaExpand, FaCompress } from 'react-icons/fa';

export default function VideoPlayer() {
  const [videoUrl, setVideoUrl] = useState<string>('');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolume] = useState<number>(1);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  // Handle play/pause
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Handle time update
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  // Handle video end
  const handleVideoEnd = () => {
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      setCurrentTime(0);
    }
  };

  // Handle volume change
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
      setIsMuted(newVolume === 0);
    }
  };

  // Toggle mute
  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  // Handle progress bar click
  const handleProgressBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressBarRef.current || !videoRef.current) return;
    
    const rect = progressBarRef.current.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    const newTime = pos * duration;
    
    videoRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  // Toggle fullscreen
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      playerRef.current?.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!videoRef.current) return;
      
      switch (e.key.toLowerCase()) {
        case ' ':
        case 'k':
          e.preventDefault();
          togglePlay();
          break;
        case 'm':
          toggleMute();
          break;
        case 'f':
          toggleFullscreen();
          break;
        case 'arrowleft':
          videoRef.current.currentTime = Math.max(0, currentTime - 5);
          break;
        case 'arrowright':
          videoRef.current.currentTime = Math.min(duration, currentTime + 5);
          break;
        case 'arrowup':
          setVolume(prev => {
            const newVolume = Math.min(1, prev + 0.1);
            if (videoRef.current) videoRef.current.volume = newVolume;
            return newVolume;
          });
          break;
        case 'arrowdown':
          setVolume(prev => {
            const newVolume = Math.max(0, prev - 0.1);
            if (videoRef.current) videoRef.current.volume = newVolume;
            return newVolume;
          });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentTime, duration]);

  // Format time (seconds to MM:SS)
  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setVideoUrl(url);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Video Player</h1>
        <p className="text-gray-600">
          Play your videos online with our advanced video player
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Video Player */}
        <div 
          ref={playerRef}
          className="relative bg-black w-full aspect-video flex items-center justify-center"
        >
          {videoUrl ? (
            <video
              ref={videoRef}
              src={videoUrl}
              className="w-full h-full"
              onClick={togglePlay}
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={() => {
                if (videoRef.current) {
                  setDuration(videoRef.current.duration);
                  videoRef.current.volume = volume;
                }
              }}
              onEnded={handleVideoEnd}
            />
          ) : (
            <div className="text-white text-center p-8">
              <p className="text-lg mb-4">No video selected</p>
              <label className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md cursor-pointer hover:bg-indigo-700">
                <span className="mr-2">Select Video</span>
                <input
                  type="file"
                  accept="video/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </label>
            </div>
          )}

          {/* Overlay Controls */}
          {videoUrl && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
              {/* Progress Bar */}
              <div 
                ref={progressBarRef}
                className="h-1 bg-gray-600 rounded-full mb-3 cursor-pointer"
                onClick={handleProgressBarClick}
              >
                <div 
                  className="h-full bg-indigo-600 rounded-full"
                  style={{ 
                    width: `${duration ? (currentTime / duration) * 100 : 0}%`,
                    transition: isDragging ? 'none' : 'width 0.1s linear'
                  }}
                />
              </div>

              <div className="flex items-center justify-between">
                {/* Left Controls */}
                <div className="flex items-center space-x-4">
                  <button 
                    onClick={togglePlay}
                    className="text-white hover:text-indigo-400 focus:outline-none"
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                  >
                    {isPlaying ? (
                      <FaPause className="w-5 h-5" />
                    ) : (
                      <FaPlay className="w-5 h-5" />
                    )}
                  </button>
                  
                  <div className="flex items-center space-x-2">
                    <button 
                      onClick={toggleMute}
                      className="text-white hover:text-indigo-400 focus:outline-none"
                      aria-label={isMuted ? 'Unmute' : 'Mute'}
                    >
                      {isMuted || volume === 0 ? (
                        <FaVolumeMute className="w-5 h-5" />
                      ) : (
                        <FaVolumeUp className="w-5 h-5" />
                      )}
                    </button>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={isMuted ? 0 : volume}
                      onChange={handleVolumeChange}
                      className="w-20 accent-indigo-600"
                    />
                  </div>
                  
                  <span className="text-sm text-white">
                    {formatTime(currentTime)} / {formatTime(duration || 0)}
                  </span>
                </div>

                {/* Right Controls */}
                <div>
                  <button 
                    onClick={toggleFullscreen}
                    className="text-white hover:text-indigo-400 focus:outline-none"
                    aria-label={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
                  >
                    {isFullscreen ? (
                      <FaCompress className="w-5 h-5" />
                    ) : (
                      <FaExpand className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Video Upload */}
      {!videoUrl && (
        <div className="mt-8 bg-white rounded-lg shadow-md p-6 text-center">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Upload a Video to Get Started
          </h2>
          <div className="mt-4">
            <label className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white rounded-md cursor-pointer hover:bg-indigo-700 transition-colors">
              <span className="mr-2">Select Video File</span>
              <input
                type="file"
                accept="video/*"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>
            <p className="mt-2 text-sm text-gray-500">
              Supported formats: MP4, WebM, OGG, etc.
            </p>
          </div>
        </div>
      )}

      {/* Keyboard Shortcuts Help */}
      <div className="mt-8 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Keyboard Shortcuts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center">
            <kbd className="px-2 py-1 bg-gray-100 border border-gray-300 rounded text-sm font-mono">Space</kbd>
            <span className="ml-2 text-gray-700">Play/Pause</span>
          </div>
          <div className="flex items-center">
            <kbd className="px-2 py-1 bg-gray-100 border border-gray-300 rounded text-sm font-mono">M</kbd>
            <span className="ml-2 text-gray-700">Mute/Unmute</span>
          </div>
          <div className="flex items-center">
            <kbd className="px-2 py-1 bg-gray-100 border border-gray-300 rounded text-sm font-mono">F</kbd>
            <span className="ml-2 text-gray-700">Toggle Fullscreen</span>
          </div>
          <div className="flex items-center">
            <kbd className="px-2 py-1 bg-gray-100 border border-gray-300 rounded text-sm font-mono">← →</kbd>
            <span className="ml-2 text-gray-700">Seek -5s / +5s</span>
          </div>
          <div className="flex items-center">
            <kbd className="px-2 py-1 bg-gray-100 border border-gray-300 rounded text-sm font-mono">↑ ↓</kbd>
            <span className="ml-2 text-gray-700">Volume Control</span>
          </div>
        </div>
      </div>
    </div>
  );
}
