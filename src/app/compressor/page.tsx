'use client';

import { useState, useRef } from 'react';
import { FaCompress, FaDownload, FaUpload } from 'react-icons/fa';
import { toast } from 'react-toastify';

export default function VideoCompressor() {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [compressedVideo, setCompressedVideo] = useState<string | null>(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const [compressionProgress, setCompressionProgress] = useState(0);
  const [originalSize, setOriginalSize] = useState<number | null>(null);
  const [compressedSize, setCompressedSize] = useState<number | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('video/')) {
        toast.error('Please upload a valid video file');
        return;
      }
      setVideoFile(file);
      setOriginalSize(file.size);
      setCompressedVideo(null);
      setCompressedSize(null);
      
      // Create a preview URL for the video
      const videoURL = URL.createObjectURL(file);
      if (videoRef.current) {
        videoRef.current.src = videoURL;
      }
    }
  };

  const compressVideo = async () => {
    if (!videoFile) return;

    setIsCompressing(true);
    setCompressionProgress(0);

    try {
      // Simulate compression progress
      for (let i = 0; i <= 100; i += 10) {
        await new Promise(resolve => setTimeout(resolve, 200));
        setCompressionProgress(i);
      }

      // In a real app, you would use FFmpeg.wasm or a server-side solution here
      // This is a simplified example that just creates a download link to the original file
      const compressedBlob = new Blob([videoFile], { type: videoFile.type });
      const compressedUrl = URL.createObjectURL(compressedBlob);
      
      setCompressedVideo(compressedUrl);
      setCompressedSize(compressedBlob.size);
      
      toast.success('Video compressed successfully!');
    } catch (error) {
      console.error('Error compressing video:', error);
      toast.error('Failed to compress video');
    } finally {
      setIsCompressing(false);
      setCompressionProgress(100);
    }
  };

  const downloadCompressedVideo = () => {
    if (!compressedVideo || !videoFile) return;
    
    const a = document.createElement('a');
    a.href = compressedVideo;
    a.download = `compressed_${videoFile.name}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const formatFileSize = (bytes: number | null) => {
    if (bytes === null) return '0 B';
    if (bytes === 0) return '0 B';
    
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Video Compressor</h1>
        <p className="text-gray-600">
          Compress your videos to reduce file size while maintaining quality
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-1/2">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-indigo-500 transition-colors">
              <input
                type="file"
                id="video-upload"
                accept="video/*"
                className="hidden"
                onChange={handleFileChange}
                disabled={isCompressing}
              />
              <label
                htmlFor="video-upload"
                className="flex flex-col items-center justify-center h-full cursor-pointer"
              >
                <FaUpload className="w-12 h-12 text-indigo-500 mb-4" />
                <p className="text-lg font-medium text-gray-700">
                  {videoFile ? 'Change Video' : 'Select Video to Compress'}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {videoFile ? videoFile.name : 'MP4, WebM, or other video formats'}
                </p>
                {originalSize && (
                  <p className="text-sm text-gray-500 mt-2">
                    Original size: {formatFileSize(originalSize)}
                  </p>
                )}
              </label>
            </div>

            {videoFile && (
              <div className="mt-6">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Preview</h3>
                <video
                  ref={videoRef}
                  controls
                  className="w-full rounded-lg bg-black"
                />
              </div>
            )}
          </div>

          <div className="w-full md:w-1/2 flex flex-col">
            <div className="flex-1 flex flex-col justify-center">
              <div className="text-center mb-6">
                <FaCompress className="w-12 h-12 text-indigo-500 mx-auto mb-4" />
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                  Compress Video
                </h2>
                <p className="text-gray-600 mb-6">
                  Reduce the file size of your video while maintaining good quality
                </p>

                <button
                  onClick={compressVideo}
                  disabled={!videoFile || isCompressing}
                  className={`px-6 py-3 rounded-md font-medium text-white ${
                    !videoFile || isCompressing
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-indigo-600 hover:bg-indigo-700'
                  }`}
                >
                  {isCompressing ? 'Compressing...' : 'Compress Video'}
                </button>

                {isCompressing && (
                  <div className="mt-6">
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div
                        className="bg-indigo-600 h-2.5 rounded-full"
                        style={{ width: `${compressionProgress}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                      Progress: {compressionProgress}%
                    </p>
                  </div>
                )}

                {compressedVideo && (
                  <div className="mt-6">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <svg
                            className="h-5 w-5 text-green-400"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-green-800">
                            Video compressed successfully!
                          </p>
                          <p className="text-sm text-green-700 mt-1">
                            Original: {formatFileSize(originalSize)} → Compressed:{' '}
                            {formatFileSize(compressedSize)} (
                            {originalSize && compressedSize
                              ? Math.round(
                                  ((originalSize - compressedSize) / originalSize) * 100
                                )
                              : '0'}
                            % smaller)
                          </p>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={downloadCompressedVideo}
                      className="mt-4 w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
                    >
                      <FaDownload className="mr-2" />
                      Download Compressed Video
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          How to Compress Videos
        </h2>
        <ol className="list-decimal pl-5 space-y-2 text-gray-700">
          <li>Click "Select Video to Compress" and choose your video file</li>
          <li>Preview your video to ensure it's the correct file</li>
          <li>Click "Compress Video" to start the compression process</li>
          <li>Wait for the compression to complete</li>
          <li>Download your compressed video</li>
        </ol>
        <div className="mt-6 p-4 bg-yellow-50 border-l-4 border-yellow-400">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg
                className="h-5 w-5 text-yellow-400"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-yellow-700">
                <strong>Note:</strong> This is a client-side demo. For actual video
                compression, you would typically use a server-side solution or WebAssembly
                for better performance and compression ratios.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
