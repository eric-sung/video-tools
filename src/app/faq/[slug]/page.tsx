import { notFound } from 'next/navigation';
import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';
import ClientLayout from '../../client-layout';

const faqs = [
  {
    id: 'how-to-compress-videos',
    question: 'How do I compress a video?',
    answer: (
      <div className="prose max-w-none">
        <h2>How to Compress a Video</h2>
        <p>To compress a video using our tool:</p>
        <ol className="list-decimal pl-5 mt-2 space-y-2">
          <li>Click on the "Video Compressor" tool from the homepage</li>
          <li>Upload your video file or drag and drop it into the upload area</li>
          <li>Adjust the compression settings if needed</li>
          <li>Click "Compress" and wait for the process to complete</li>
          <li>Download your compressed video file</li>
        </ol>
        
        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h4 className="font-medium text-blue-800">Tips for Best Results</h4>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-blue-700">
            <li>For social media, use the recommended presets</li>
            <li>For email attachments, aim for files under 10MB</li>
            <li>Check the preview before downloading</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: 'supported-formats',
    question: 'What video formats do you support?',
    answer: (
      <div className="prose max-w-none">
        <h2>Supported Video Formats</h2>
        <p>Our tools support most common video formats including MP4, MOV, AVI, MKV, WMV, and more. For the best compatibility, we recommend using MP4 format with H.264 codec.</p>
        
        <h3>Input Formats</h3>
        <ul>
          <li><strong>MP4</strong> - Most common video format (.mp4, .m4v, .m4a)</li>
          <li><strong>MOV</strong> - Apple QuickTime Movie format</li>
          <li><strong>AVI</strong> - Audio Video Interleave</li>
          <li><strong>WMV</strong> - Windows Media Video</li>
          <li><strong>MKV</strong> - Matroska Video</li>
          <li><strong>FLV</strong> - Flash Video</li>
          <li><strong>WebM</strong> - Web Media</li>
        </ul>
        
        <h3>Output Formats</h3>
        <p>You can convert your videos to these formats:</p>
        <ul>
          <li><strong>MP4</strong> - Recommended for best compatibility (H.264 codec)</li>
          <li><strong>WebM</strong> - Best for web use</li>
          <li><strong>GIF</strong> - For short animations</li>
          <li><strong>MP3</strong> - Audio extraction</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'privacy-concerns',
    question: 'Is my video data secure?',
    answer: (
      <div className="prose max-w-none">
        <h2>Your Video Security and Privacy</h2>
        <p>We take your privacy and data security very seriously. Here's how we protect your videos:</p>
        
        <h3>Browser-Based Processing</h3>
        <p>All video processing happens directly in your browser. This means:</p>
        <ul>
          <li>Your videos never leave your device</li>
          <li>No server storage of your files</li>
          <li>Faster processing as there's no upload time</li>
        </ul>
        
        <h3>Data Handling</h3>
        <ul>
          <li>No video data is stored on our servers</li>
          <li>No third-party tracking or analytics on your video content</li>
          <li>Automatic deletion of temporary files when you close the browser tab</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'file-size-limit',
    question: 'Is there a file size limit?',
    answer: (
      <div className="prose max-w-none">
        <h2>File Size Limits</h2>
        <p>Our tools are designed to handle most video files, but there are some limitations:</p>
        
        <h3>Browser Limitations</h3>
        <p>Since all processing happens in your browser, the main limitations come from your device's memory and browser capabilities:</p>
        <ul>
          <li><strong>Desktop Browsers:</strong> Typically handle files up to 2GB, but we recommend keeping files under 500MB for best performance</li>
          <li><strong>Mobile Browsers:</strong> Usually limited to files under 1GB due to device memory constraints</li>
          <li><strong>Older Devices:</strong> May have lower limits due to hardware limitations</li>
        </ul>
        
        <h3>Tips for Large Files</h3>
        <ul>
          <li>Close other tabs and applications to free up memory</li>
          <li>Consider compressing the video in smaller segments</li>
          <li>Use a desktop computer for processing larger files</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'browser-compatibility',
    question: 'Which browsers are supported?',
    answer: (
      <div className="prose max-w-none">
        <h2>Browser Compatibility</h2>
        <p>Our tools work on all modern web browsers. For the best experience, we recommend using the latest version of your preferred browser.</p>
        
        <h3>Recommended Browsers</h3>
        <ul>
          <li><strong>Google Chrome</strong> (Latest version)</li>
          <li><strong>Mozilla Firefox</strong> (Latest version)</li>
          <li><strong>Microsoft Edge</strong> (Latest version)</li>
          <li><strong>Safari</strong> (Latest version, on macOS and iOS)</li>
        </ul>
        
        <h3>Minimum Requirements</h3>
        <ul>
          <li>JavaScript must be enabled</li>
          <li>HTML5 video support is required</li>
          <li>WebAssembly support (enabled by default in all modern browsers)</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'video-quality',
    question: 'Will compressing affect video quality?',
    answer: (
      <div className="prose max-w-none">
        <h2>Video Quality and Compression</h2>
        <p>Video compression always involves a trade-off between file size and quality. Here's what you need to know:</p>
        
        <h3>How Compression Affects Quality</h3>
        <ul>
          <li><strong>Bitrate:</strong> Lower bitrates result in smaller files but may reduce quality</li>
          <li><strong>Resolution:</strong> Reducing resolution decreases file size but makes the video smaller</li>
          <li><strong>Codec:</strong> Different codecs offer different quality at the same file size</li>
        </ul>
        
        <h3>Our Recommendations</h3>
        <ul>
          <li>For social media: Use the platform's recommended settings</li>
          <li>For web use: H.264 codec with a bitrate of 3-5 Mbps for 1080p</li>
          <li>For email: 720p resolution with a target size under 10MB</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'watermark',
    question: 'Do you add watermarks to videos?',
    answer: (
      <div className="prose max-w-none">
        <h2>Watermark Policy</h2>
        <p>We believe in providing clean, professional tools without any forced branding on your content.</p>
        
        <h3>Our Policy</h3>
        <ul>
          <li>No watermarks are added to your videos</li>
          <li>No branding is inserted into your content</li>
          <li>Your videos remain 100% yours</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'offline-use',
    question: 'Can I use these tools offline?',
    answer: (
      <div className="prose max-w-none">
        <h2>Offline Usage</h2>
        <p>Our tools are primarily designed for online use, but some functionality may be available offline after initial loading.</p>
        
        <h3>What Works Offline</h3>
        <ul>
          <li>Basic interface elements may load from cache</li>
          <li>Previously loaded tools might remain functional</li>
          <li>Local file processing may continue if already started</li>
        </ul>
        
        <h3>Limitations</h3>
        <ul>
          <li>Initial tool loading requires an internet connection</li>
          <li>Some features may be limited or unavailable</li>
          <li>Updates and new features won't be available until you're back online</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'mobile-support',
    question: 'Do these tools work on mobile devices?',
    answer: (
      <div className="prose max-w-none">
        <h2>Mobile Device Support</h2>
        <p>Yes, our tools are designed to work on most modern mobile devices, though with some limitations.</p>
        
        <h3>Supported Devices</h3>
        <ul>
          <li>Smartphones (iOS and Android)</li>
          <li>Tablets (iPad, Android tablets)</li>
          <li>Modern mobile browsers (Chrome, Safari, Firefox, etc.)</li>
        </ul>
        
        <h3>Performance Considerations</h3>
        <ul>
          <li>Processing large files may be slower than on desktop</li>
          <li>Battery usage may be higher during processing</li>
          <li>Limited by available device storage and memory</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'contact-support',
    question: 'How can I contact support?',
    answer: (
      <div className="prose max-w-none">
        <h2>Contact Our Support Team</h2>
        <p>We're here to help with any questions or issues you may have.</p>
        
        <h3>Support Options</h3>
        <ul>
          <li><strong>Email:</strong> support@videotools.example.com</li>
          <li><strong>Contact Form:</strong> <Link href="/contact" className="text-indigo-600 hover:underline">Visit our Contact Page</Link></li>
        </ul>
        
        <h3>Response Time</h3>
        <p>We typically respond to all inquiries within 24 hours on business days.</p>
      </div>
    ),
  }
];

export default async function FAQDetailPage({ params }: { params: { slug: string } }) {
  // In Next.js 13+ with App Router, we can directly use params
  const { slug } = await params;
  
  // console.log('Slug from params:', slug);
  // console.log('Available FAQ IDs:', faqs.map(faq => faq.id));
  
  const faq = faqs.find(item => item.id === slug);
  // console.log('Found FAQ:', faq);
  
  if (!faq) {
    notFound();
  }

  return (
    <ClientLayout>
      <div className="bg-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link 
              href="/faq" 
              className="inline-flex items-center text-indigo-600 hover:text-indigo-800 text-sm font-medium"
            >
              <FaArrowLeft className="mr-2 h-4 w-4" />
              Back to all questions
            </Link>
          </div>
          
          <article className="prose max-w-none">
            <h1 className="text-3xl font-bold text-gray-900">{faq.question}</h1>
            <div className="mt-6 text-gray-700">
              {faq.answer}
            </div>
          </article>
          
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Still need help?</h2>
            <p className="mt-2 text-gray-600">
              Can't find what you're looking for? Our support team is here to help.
            </p>
            <div className="mt-4">
              <Link
                href="/contact"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </ClientLayout>
  );
}
