'use client';

import { useState, useRef, useEffect } from 'react';
import { FaMicrophone, FaMicrophoneSlash, FaVolumeUp, FaVolumeMute, FaDownload } from 'react-icons/fa';

export default function MicTest() {
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [audioContext, setAudioContext] = useState<AudioContext | null>(null);
  const [analyser, setAnalyser] = useState<AnalyserNode | null>(null);
  const [microphone, setMicrophone] = useState<MediaStreamAudioSourceNode | null>(null);
  const [volume, setVolume] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [audioChunks, setAudioChunks] = useState<Blob[]>([]);
  const [recordedAudio, setRecordedAudio] = useState<string | null>(null);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDevice, setSelectedDevice] = useState<string>('');
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const animationRef = useRef<number>();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Get available audio input devices
  const getDevices = async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const audioInputs = devices.filter(device => device.kind === 'audioinput');
      setDevices(audioInputs);
      
      if (audioInputs.length > 0) {
        setSelectedDevice(audioInputs[0].deviceId);
      }
    } catch (err) {
      console.error('Error getting audio devices:', err);
    }
  };

  // Start microphone access and visualization
  const startMicrophone = async () => {
    try {
      // Stop any existing stream
      stopMicrophone();
      
      // Request microphone access
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: selectedDevice ? { deviceId: { exact: selectedDevice } } : true
      });
      
      streamRef.current = stream;
      
      // Set up audio context and analyser
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const analyser = audioContext.createAnalyser();
      const microphone = audioContext.createMediaStreamSource(stream);
      
      microphone.connect(analyser);
      analyser.fftSize = 256;
      
      // Set up media recorder for recording
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      
      const chunks: Blob[] = [];
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunks.push(e.data);
        }
      };
      
      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(chunks, { type: 'audio/wav' });
        const audioUrl = URL.createObjectURL(audioBlob);
        setRecordedAudio(audioUrl);
        setAudioChunks([]);
      };
      
      // Start visualization
      visualize(analyser);
      
      // Start monitoring volume
      monitorVolume(analyser);
      
      setAudioContext(audioContext);
      setAnalyser(analyser);
      setMicrophone(microphone);
      setIsRecording(true);
      
      // Get devices if not already loaded
      if (devices.length === 0) {
        getDevices();
      }
      
      return () => {
        stopMicrophone();
      };
    } catch (err) {
      console.error('Error accessing microphone:', err);
      alert('Could not access the microphone. Please ensure you have granted microphone permissions.');
    }
  };

  // Stop microphone access
  const stopMicrophone = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    
    if (audioContext && audioContext.state !== 'closed') {
      audioContext.close();
    }
    
    setAudioContext(null);
    setAnalyser(null);
    setMicrophone(null);
    setIsRecording(false);
    setVolume(0);
  };

  // Toggle microphone on/off
  const toggleMicrophone = () => {
    if (isRecording) {
      stopMicrophone();
    } else {
      startMicrophone();
    }
  };

  // Toggle mute
  const toggleMute = () => {
    if (streamRef.current) {
      const audioTracks = streamRef.current.getAudioTracks();
      audioTracks.forEach(track => {
        track.enabled = !track.enabled;
      });
      setIsMuted(!isMuted);
    }
  };

  // Start/stop recording
  const toggleRecording = () => {
    if (!mediaRecorderRef.current) return;
    
    if (mediaRecorderRef.current.state === 'inactive') {
      setAudioChunks([]);
      mediaRecorderRef.current.start();
    } else {
      mediaRecorderRef.current.stop();
    }
  };

  // Download recorded audio
  const downloadAudio = () => {
    if (recordedAudio && audioRef.current) {
      const link = document.createElement('a');
      link.href = recordedAudio;
      link.download = `recording-${new Date().toISOString()}.wav`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  // Visualize audio
  const visualize = (analyser: AnalyserNode) => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const canvasCtx = canvas.getContext('2d');
    if (!canvasCtx) return;
    
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    
    const draw = () => {
      animationRef.current = requestAnimationFrame(draw);
      
      analyser.getByteFrequencyData(dataArray);
      
      canvasCtx.fillStyle = '#f3f4f6';
      canvasCtx.fillRect(0, 0, canvas.width, canvas.height);
      
      const barWidth = (canvas.width / bufferLength) * 2.5;
      let x = 0;
      
      for (let i = 0; i < bufferLength; i++) {
        const barHeight = (dataArray[i] / 255) * canvas.height;
        
        const hue = 240 - (dataArray[i] / 255) * 120; // Blue to green gradient
        canvasCtx.fillStyle = `hsl(${hue}, 100%, 50%)`;
        
        canvasCtx.fillRect(
          x,
          canvas.height - barHeight,
          barWidth,
          barHeight
        );
        
        x += barWidth + 1;
      }
    };
    
    draw();
  };

  // Monitor volume level
  const monitorVolume = (analyser: AnalyserNode) => {
    const dataArray = new Uint8Array(analyser.frequencyBinCount);
    
    const checkVolume = () => {
      analyser.getByteFrequencyData(dataArray);
      
      let sum = 0;
      for (let i = 0; i < dataArray.length; i++) {
        sum += dataArray[i];
      }
      
      const average = sum / dataArray.length;
      setVolume(average / 255); // Normalize to 0-1
      
      if (isRecording) {
        requestAnimationFrame(checkVolume);
      }
    };
    
    checkVolume();
  };

  // Handle device change
  const handleDeviceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedDevice(e.target.value);
    if (isRecording) {
      startMicrophone();
    }
  };

  // Initialize on component mount
  useEffect(() => {
    getDevices();
    
    // Cleanup on unmount
    return () => {
      stopMicrophone();
    };
  }, []);

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Microphone Test</h1>
        <p className="text-gray-600">
          Test your microphone and record audio
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Audio Visualization */}
        <div className="bg-gray-100 p-4">
          <div className="relative h-32 bg-white rounded-lg overflow-hidden border border-gray-200">
            <canvas
              ref={canvasRef}
              width={800}
              height={128}
              className="w-full h-full"
            />
            
            {/* Volume Indicator */}
            <div 
              className="absolute bottom-0 left-0 h-1 bg-green-500 transition-all duration-100"
              style={{ width: `${volume * 100}%` }}
            />
            
            {/* Status Indicator */}
            <div className="absolute top-2 right-2 flex items-center">
              <div 
                className={`w-3 h-3 rounded-full mr-2 ${
                  isRecording ? 'bg-green-500 animate-pulse' : 'bg-red-500'
                }`}
              />
              <span className="text-xs font-medium text-gray-600">
                {isRecording ? 'LIVE' : 'OFF'}
              </span>
            </div>
          </div>
        </div>
        
        {/* Controls */}
        <div className="p-6">
          <div className="flex flex-col space-y-6">
            {/* Device Selection */}
            <div>
              <label htmlFor="audio-device" className="block text-sm font-medium text-gray-700 mb-1">
                Microphone
              </label>
              <select
                id="audio-device"
                value={selectedDevice}
                onChange={handleDeviceChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                disabled={isRecording}
              >
                {devices.length === 0 ? (
                  <option value="">No microphones found</option>
                ) : (
                  devices.map(device => (
                    <option key={device.deviceId} value={device.deviceId}>
                      {device.label || `Microphone ${device.deviceId.substring(0, 5)}`}
                    </option>
                  ))
                )}
              </select>
            </div>
            
            {/* Main Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0 sm:space-x-4">
              <div className="flex items-center space-x-4">
                <button
                  onClick={toggleMicrophone}
                  className={`p-4 rounded-full ${
                    isRecording
                      ? 'bg-red-600 hover:bg-red-700 text-white'
                      : 'bg-green-600 hover:bg-green-700 text-white'
                  } transition-colors`}
                  aria-label={isRecording ? 'Stop Microphone' : 'Start Microphone'}
                >
                  {isRecording ? (
                    <FaMicrophoneSlash className="w-6 h-6" />
                  ) : (
                    <FaMicrophone className="w-6 h-6" />
                  )}
                </button>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={toggleMute}
                    disabled={!isRecording}
                    className={`p-2 rounded-full ${
                      isRecording
                        ? isMuted
                          ? 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                          : 'bg-indigo-100 hover:bg-indigo-200 text-indigo-700'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted ? (
                      <FaVolumeMute className="w-5 h-5" />
                    ) : (
                      <FaVolumeUp className="w-5 h-5" />
                    )}
                  </button>
                  
                  <div className="w-24">
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-600 transition-all duration-100"
                        style={{ width: `${volume * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <button
                  onClick={toggleRecording}
                  disabled={!isRecording}
                  className={`px-4 py-2 rounded-md font-medium ${
                    isRecording
                      ? mediaRecorderRef.current?.state === 'recording'
                        ? 'bg-red-600 hover:bg-red-700 text-white'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {mediaRecorderRef.current?.state === 'recording' ? 'Stop Recording' : 'Start Recording'}
                </button>
                
                <button
                  onClick={downloadAudio}
                  disabled={!recordedAudio}
                  className={`p-2 rounded-full ${
                    recordedAudio
                      ? 'bg-green-100 hover:bg-green-200 text-green-700'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                  aria-label="Download recording"
                >
                  <FaDownload className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            {/* Recording Status */}
            <div className="text-center">
              {mediaRecorderRef.current?.state === 'recording' && (
                <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                  <span className="w-2 h-2 bg-red-600 rounded-full mr-2 animate-pulse"></span>
                  Recording...
                </div>
              )}
            </div>
          </div>
          
          {/* Audio Player */}
          {recordedAudio && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Recording</h3>
              <audio
                ref={audioRef}
                src={recordedAudio}
                controls
                className="w-full"
              />
            </div>
          )}
        </div>
      </div>
      
      {/* Instructions */}
      <div className="mt-8 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          How to Test Your Microphone
        </h2>
        <ol className="list-decimal pl-5 space-y-2 text-gray-700">
          <li>Click the "Start Microphone" button to begin</li>
          <li>Allow microphone access when prompted by your browser</li>
          <li>Speak into your microphone and watch the visualization</li>
          <li>Use the record button to capture audio</li>
          <li>Play back and download your recording</li>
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
                <strong>Note:</strong> Your audio is processed locally and never leaves your browser.
                No recordings are stored on any server.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
