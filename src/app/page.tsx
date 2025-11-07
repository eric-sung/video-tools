import Link from 'next/link';
import { FaCompress, FaPlay, FaVideo, FaMicrophone, FaBroadcastTower } from 'react-icons/fa';
import ClientLayout from './client-layout';

export default function Home() {
  const tools = [
    {
      name: 'Video Compressor',
      description: 'Compress your videos to reduce file size while maintaining quality',
      icon: <FaCompress className="h-12 w-12 text-indigo-600" />,
      href: '/compressor',
    },
    {
      name: 'Video Player',
      description: 'Play your videos online with our advanced video player',
      icon: <FaPlay className="h-12 w-12 text-indigo-600" />,
      href: '/player',
    },
    {
      name: 'Stream Player',
      description: 'Play live streams and online videos with support for various formats',
      icon: <FaBroadcastTower className="h-12 w-12 text-indigo-600" />,
      href: '/stream-player',
    },
    {
      name: 'Webcam Test',
      description: 'Test your webcam and adjust settings',
      icon: <FaVideo className="h-12 w-12 text-indigo-600" />,
      href: '/webcam',
    },
    {
      name: 'Microphone Test',
      description: 'Check if your microphone is working properly',
      icon: <FaMicrophone className="h-12 w-12 text-indigo-600" />,
      href: '/mic-test',
    },
  ];

  return (
    <ClientLayout>
      <div className="min-h-screen">
        <div className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
                <span className="block">Video Tools</span>
                <span className="block text-indigo-600">All-in-One Solution</span>
              </h1>
              <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
                Free online tools for all your video needs. Compress, play, and analyze videos with ease.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {tools.map((tool) => (
                <Link
                  key={tool.name}
                  href={tool.href}
                  className="group bg-white overflow-hidden shadow-md hover:shadow-xl rounded-xl transition-all duration-300 transform hover:-translate-y-1 h-full flex flex-col"
                >
                  <div className="p-6 text-center flex-1 flex flex-col items-center">
                    <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-2xl bg-indigo-50 group-hover:bg-indigo-100 transition-colors duration-300 mb-4">
                      {tool.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors duration-300">
                      {tool.name}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600">
                      {tool.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Implementation & Security Section */}
        <div className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                How Our Tools Work
              </h2>
              <p className="mt-3 max-w-2xl mx-auto text-base text-gray-500 sm:mt-4">
                Learn about the technology and security measures behind our tools
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-indigo-600 mb-3">Video Compression</h3>
                <p className="text-gray-600 mb-3">
                  Our video compressor uses WebAssembly (WASM) to process videos directly in your browser. This means:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-gray-600">
                  <li>No server processing - your videos never leave your device</li>
                  <li>Fast performance with near-native speed</li>
                  <li>Support for multiple video formats</li>
                </ul>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-indigo-600 mb-3">Video & Stream Player</h3>
                <p className="text-gray-600 mb-3">
                  Our player is built with HTML5 Video and Media Source Extensions (MSE):
                </p>
                <ul className="list-disc pl-5 space-y-1 text-gray-600">
                  <li>Plays most video formats including MP4, WebM, and HLS</li>
                  <li>Adaptive bitrate streaming for smooth playback</li>
                  <li>No tracking or analytics on your video content</li>
                </ul>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-indigo-600 mb-3">Webcam & Microphone</h3>
                <p className="text-gray-600 mb-3">
                  Our device testing tools are completely private:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-gray-600">
                  <li>Runs entirely in your browser</li>
                  <li>No recording or storage of your media</li>
                  <li>Explicit permission required for device access</li>
                </ul>
              </div>
            </div>

            <div className="mt-12 bg-indigo-50 p-6 rounded-xl">
              <h3 className="text-lg font-semibold text-indigo-700 mb-3">Security & Privacy First</h3>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Data Processing</h4>
                  <p className="text-gray-600">All processing happens directly in your browser. We don't store, process, or transmit your media files to our servers.</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Encryption</h4>
                  <p className="text-gray-600">Our site uses HTTPS to ensure all communications are encrypted and secure.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-gray-50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 max-w-2xl mx-auto text-base text-gray-500 sm:mt-4">
                Find quick answers to common questions about our tools
              </p>
            </div>

            <div className="mt-12">
              <div className="space-y-4">
                <div className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow duration-200">
                  <Link href="/faq/how-to-compress-videos" className="block hover:bg-gray-50 px-6 py-5 transition-colors duration-200">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-medium text-indigo-600">How do I compress a video?</h3>
                        <p className="mt-1 text-sm text-gray-500">Step-by-step guide to compressing your videos</p>
                      </div>
                      <svg className="h-5 w-5 text-gray-400 mt-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </Link>
                </div>

                <div className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow duration-200">
                  <Link href="/faq/supported-formats" className="block hover:bg-gray-50 px-6 py-5 transition-colors duration-200">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-medium text-indigo-600">What video formats are supported?</h3>
                        <p className="mt-1 text-sm text-gray-500">Check our list of supported video formats</p>
                      </div>
                      <svg className="h-5 w-5 text-gray-400 mt-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </Link>
                </div>

                <div className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow duration-200">
                  <Link href="/faq/privacy-concerns" className="block hover:bg-gray-50 px-6 py-5 transition-colors duration-200">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-medium text-indigo-600">Is my video data secure?</h3>
                        <p className="mt-1 text-sm text-gray-500">Learn about our privacy and security measures</p>
                      </div>
                      <svg className="h-5 w-5 text-gray-400 mt-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </Link>
                </div>

                <div className="text-center mt-8">
                  <Link href="/faq" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                    View All Questions
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ClientLayout>
  );
}
