'use client';

import { useState, useRef, useEffect } from 'react';
import { FaCamera, FaDownload, FaVideo, FaVideoSlash, FaExpand, FaCompress } from 'react-icons/fa';

export default function WebcamTest() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isStreamActive, setIsStreamActive] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDevice, setSelectedDevice] = useState<string>('');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [videoDimensions, setVideoDimensions] = useState({ width: 0, height: 0 });
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Get available devices
  const getDevices = async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoDevices = devices.filter(device => device.kind === 'videoinput');
      setDevices(videoDevices);
      
      if (videoDevices.length > 0) {
        setSelectedDevice(videoDevices[0].deviceId);
      }
    } catch (err) {
      console.error('Error getting devices:', err);
    }
  };

  // Start the webcam stream
  const startStream = async () => {
    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }

      const constraints: MediaStreamConstraints = {
        video: {
          deviceId: selectedDevice ? { exact: selectedDevice } : undefined,
          facingMode: devices.length === 0 ? facingMode : undefined,
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        
        // Set video dimensions once metadata is loaded
        videoRef.current.onloadedmetadata = () => {
          if (videoRef.current) {
            setVideoDimensions({
              width: videoRef.current.videoWidth,
              height: videoRef.current.videoHeight
            });
            
            if (canvasRef.current) {
              canvasRef.current.width = videoRef.current.videoWidth;
              canvasRef.current.height = videoRef.current.videoHeight;
            }
          }
        };
      }
      
      setHasPermission(true);
      setIsStreamActive(true);
      
      // Refresh device list when a new device is connected
      if (devices.length === 0) {
        getDevices();
      }
    } catch (err) {
      console.error('Error accessing webcam:', err);
      setHasPermission(false);
      setIsStreamActive(false);
    }
  };

  // Stop the webcam stream
  const stopStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
      setIsStreamActive(false);
    }
  };

  // Toggle webcam on/off
  const toggleWebcam = () => {
    if (isStreamActive) {
      stopStream();
    } else {
      startStream();
    }
  };

  // Capture image from webcam
  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        context.drawImage(
          videoRef.current,
          0,
          0,
          canvasRef.current.width,
          canvasRef.current.height
        );
        
        const imageDataUrl = canvasRef.current.toDataURL('image/png');
        setCapturedImage(imageDataUrl);
      }
    }
  };

  // Download the captured image
  const downloadImage = () => {
    if (capturedImage) {
      const link = document.createElement('a');
      link.download = `webcam-capture-${new Date().toISOString()}.png`;
      link.href = capturedImage;
      link.click();
    }
  };

  // Toggle fullscreen
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Toggle camera (front/back)
  const toggleCamera = () => {
    setFacingMode(prev => (prev === 'user' ? 'environment' : 'user'));
    if (isStreamActive) {
      startStream();
    }
  };

  // Handle device change
  const handleDeviceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedDevice(e.target.value);
    if (isStreamActive) {
      startStream();
    }
  };

  // Initialize on component mount
  useEffect(() => {
    getDevices();
    
    // Cleanup on unmount
    return () => {
      stopStream();
    };
  }, []);

  // Update stream when device or facing mode changes
  useEffect(() => {
    if (isStreamActive) {
      startStream();
    }
  }, [selectedDevice, facingMode]);

  // Handle fullscreen change
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Webcam Test</h1>
        <p className="text-gray-600">
          Test your webcam and take snapshots
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Webcam Feed */}
        <div 
          ref={containerRef}
          className="relative bg-black w-full aspect-video flex items-center justify-center"
        >
          {hasPermission === false ? (
            <div className="text-white text-center p-8">
              <p className="text-lg mb-4">Camera access was denied</p>
              <p className="text-sm text-gray-300 mb-4">
                Please allow camera access to use this feature
              </p>
              <button
                onClick={startStream}
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
              >
                Allow Camera Access
              </button>
            </div>
          ) : (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={`w-full h-full ${isStreamActive ? 'block' : 'hidden'}`}
              />
              
              {!isStreamActive && (
                <div className="text-white text-center p-8">
                  <FaVideoSlash className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-lg">Webcam is off</p>
                  <p className="text-sm text-gray-400 mt-1">
                    Click the button below to start your webcam
                  </p>
                </div>
              )}
              
              {/* Controls Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={toggleWebcam}
                      className={`p-2 rounded-full ${
                        isStreamActive
                          ? 'bg-red-600 hover:bg-red-700 text-white'
                          : 'bg-green-600 hover:bg-green-700 text-white'
                      }`}
                      aria-label={isStreamActive ? 'Stop Webcam' : 'Start Webcam'}
                    >
                      {isStreamActive ? (
                        <FaVideoSlash className="w-5 h-5" />
                      ) : (
                        <FaVideo className="w-5 h-5" />
                      )}
                    </button>
                    
                    <button
                      onClick={captureImage}
                      disabled={!isStreamActive}
                      className={`p-2 rounded-full ${
                        isStreamActive
                          ? 'bg-white hover:bg-gray-100 text-gray-800'
                          : 'bg-gray-400 text-gray-600 cursor-not-allowed'
                      }`}
                      aria-label="Take a picture"
                    >
                      <FaCamera className="w-5 h-5" />
                    </button>
                    
                    {capturedImage && (
                      <button
                        onClick={downloadImage}
                        className="p-2 rounded-full bg-white hover:bg-gray-100 text-gray-800"
                        aria-label="Download captured image"
                      >
                        <FaDownload className="w-5 h-5" />
                      </button>
                    )}
                    
                    {devices.length > 1 && (
                      <select
                        value={selectedDevice}
                        onChange={handleDeviceChange}
                        className="ml-2 bg-gray-800 text-white text-sm rounded-md px-2 py-1 border border-gray-600"
                        disabled={!isStreamActive}
                      >
                        {devices.map(device => (
                          <option key={device.deviceId} value={device.deviceId}>
                            {device.label || `Camera ${device.deviceId.substring(0, 5)}`}
                          </option>
                        ))}
                      </select>
                    )}
                    
                    {devices.length <= 1 && (
                      <button
                        onClick={toggleCamera}
                        disabled={!isStreamActive || devices.length > 0}
                        className={`p-2 rounded-full ${
                          isStreamActive && devices.length <= 1
                            ? 'bg-white hover:bg-gray-100 text-gray-800'
                            : 'bg-gray-400 text-gray-600 cursor-not-allowed'
                        }`}
                        aria-label="Switch camera"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                          />
                        </svg>
                      </button>
                    )}
                  </div>
                  
                  <button
                    onClick={toggleFullscreen}
                    className="p-2 rounded-full bg-black/50 hover:bg-black/70 text-white"
                    aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                  >
                    {isFullscreen ? (
                      <FaCompress className="w-5 h-5" />
                    ) : (
                      <FaExpand className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
        
        {/* Captured Image Preview */}
        {capturedImage && (
          <div className="p-4 border-t border-gray-200">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Captured Image</h3>
            <div className="relative">
              <img
                src={capturedImage}
                alt="Captured from webcam"
                className="max-w-full h-auto border border-gray-200 rounded"
              />
              <div className="absolute bottom-4 right-4 flex space-x-2">
                <button
                  onClick={() => {
                    const link = document.createElement('a');
                    link.href = capturedImage;
                    link.download = `webcam-capture-${new Date().toISOString()}.png`;
                    link.click();
                  }}
                  className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100"
                  title="Download image"
                >
                  <FaDownload className="w-5 h-5 text-gray-700" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Hidden canvas for image capture */}
      <canvas ref={canvasRef} className="hidden" />
      
      {/* Instructions */}
      <div className="mt-8 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          How to Test Your Webcam
        </h2>
        <ol className="list-decimal pl-5 space-y-2 text-gray-700">
          <li>Click the "Start Webcam" button to begin</li>
          <li>Allow camera access when prompted by your browser</li>
          <li>Use the camera button to take a snapshot</li>
          <li>Download the captured image if desired</li>
          <li>Switch between front and back cameras if available</li>
        </ol>
        
        <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-400">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg
                className="h-5 w-5 text-blue-400"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h2a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-blue-700">
                <strong>Note:</strong> Your video is processed locally and never leaves your browser.
                No images are stored on any server.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
