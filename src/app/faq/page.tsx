import { Metadata } from 'next';
import Link from 'next/link';
import { FaChevronRight } from 'react-icons/fa';
import ClientLayout from '../client-layout';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions - Video Tools',
  description: 'Find answers to common questions about our video tools and services.',
};

const faqs = [
  {
    id: 'how-to-compress-videos',
    question: 'How do I compress a video?',
    answer: (
      <>
        <p>To compress a video using our tool:</p>
        <ol className="list-decimal pl-5 mt-2 space-y-2">
          <li>Click on the "Video Compressor" tool from the homepage</li>
          <li>Upload your video file or drag and drop it into the upload area</li>
          <li>Adjust the compression settings if needed</li>
          <li>Click "Compress" and wait for the process to complete</li>
          <li>Download your compressed video file</li>
        </ol>
      </>
    ),
  },
  {
    id: 'supported-formats',
    question: 'What video formats do you support?',
    answer: 'Our tools support most common video formats including MP4, MOV, AVI, MKV, WMV, and more. For the best compatibility, we recommend using MP4 format with H.264 codec.'
  },
  {
    id: 'privacy-concerns',
    question: 'Is my video data secure?',
    summary: 'Learn about our security measures and privacy policy',
  },
  {
    id: 'file-size-limit',
    question: 'Is there a file size limit?',
    summary: 'Understand the limitations for video uploads and processing',
  },
  {
    id: 'browser-compatibility',
    question: 'Which browsers are supported?',
    summary: 'Find out which browsers work best with our tools',
  },
  {
    id: 'video-quality',
    question: 'Will compressing affect video quality?',
    summary: 'Learn about the balance between file size and video quality',
  },
  {
    id: 'watermark',
    question: 'Do you add watermarks to videos?',
    summary: 'Our policy on watermarks and branding',
  },
  {
    id: 'offline-use',
    question: 'Can I use these tools offline?',
    summary: 'Information about offline functionality',
  },
  {
    id: 'mobile-support',
    question: 'Do these tools work on mobile devices?',
    summary: 'Mobile compatibility and performance details',
  },
  {
    id: 'contact-support',
    question: 'How can I contact support?',
    summary: 'Get help from our support team',
  },
];

export default function FAQPage() {
  return (
    <ClientLayout>
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Frequently Asked Questions
            </h1>
            <p className="mt-3 max-w-2xl mx-auto text-base text-gray-500 sm:mt-4">
              Can't find the answer you're looking for? Reach out to our support team.
            </p>
          </div>

          <div className="mt-12">
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.id} className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow duration-200">
                  <Link 
                    href={`/faq/${faq.id}`} 
                    className="block hover:bg-gray-50 px-6 py-5 transition-colors duration-200"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-medium text-indigo-600">{faq.question}</h3>
                        <p className="mt-1 text-sm text-gray-500">
                          {faq.summary}
                        </p>
                      </div>
                      <div className="ml-4 flex-shrink-0">
                        <svg 
                          className="h-5 w-5 text-gray-400 group-hover:text-indigo-500 transition-colors duration-200" 
                          xmlns="http://www.w3.org/2000/svg" 
                          viewBox="0 0 20 20" 
                          fill="currentColor" 
                          aria-hidden="true"
                        >
                          <path 
                            fillRule="evenodd" 
                            d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" 
                            clipRule="evenodd" 
                          />
                        </svg>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <div className="inline-flex rounded-md shadow">
                <Link
                  href="/contact"
                  className="inline-flex items-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ClientLayout>
  );
}
