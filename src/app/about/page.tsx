import ClientLayout from '../client-layout';

export const metadata = {
  title: 'About Us - Video Tools',
  description: 'Learn more about Video Tools and our mission to provide free, easy-to-use video utilities for everyone.',
};

export default function AboutPage() {
  return (
    <ClientLayout>
      <div className="bg-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
              About Video Tools
            </h1>
            <p className="mt-4 text-xl text-gray-600">
              Empowering your video experience with free, easy-to-use tools
            </p>
          </div>

          <div className="mt-12 space-y-8">
            <div className="prose prose-indigo prose-lg text-gray-500 max-w-none">
              <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
              <p>
                At Video Tools, we believe that everyone should have access to powerful video processing capabilities without the need for expensive software or technical expertise. Our mission is to provide free, user-friendly tools that make video editing and processing accessible to everyone.
              </p>
              
              <h2 className="text-2xl font-bold text-gray-900 mt-8">Our Tools</h2>
              <p>
                We offer a growing collection of video utilities designed to help you with common video tasks:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>Video compression to reduce file sizes</li>
                <li>Stream player for various video formats</li>
                <li>Webcam and microphone testing tools</li>
                <li>And more tools coming soon!</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">How It Works</h2>
              <p>
                All our tools run directly in your browser, which means:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>No software to download or install</li>
                <li>Your files stay on your device</li>
                <li>Fast processing without uploading to our servers</li>
                <li>Works on any device with a modern web browser</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Get In Touch</h2>
              <p>
                We'd love to hear your feedback, suggestions, or questions. Please visit our <a href="/contact" className="text-indigo-600 hover:text-indigo-500">Contact page</a> to get in touch with our team.
              </p>
            </div>
          </div>
        </div>
      </div>
    </ClientLayout>
  );
}
