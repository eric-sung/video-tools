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
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {tools.map((tool) => (
                <Link
                  key={tool.name}
                  href={tool.href}
                  className="bg-white overflow-hidden shadow rounded-lg hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="px-4 py-5 sm:p-6 text-center">
                    <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-indigo-100">
                      {tool.icon}
                    </div>
                    <h3 className="mt-4 text-lg font-medium text-gray-900">{tool.name}</h3>
                    <p className="mt-2 text-sm text-gray-500">{tool.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ClientLayout>
  );
}
