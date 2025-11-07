import ClientLayout from '../client-layout';

export const metadata = {
  title: 'Privacy Policy - Video Tools',
  description: 'Learn how we handle your data and protect your privacy when you use our Video Tools.',
};

export default function PrivacyPage() {
  return (
    <ClientLayout>
      <div className="bg-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
              Privacy Policy
            </h1>
            <p className="mt-4 text-xl text-gray-600">
              Last updated: November 7, 2025
            </p>
          </div>

          <div className="mt-12 space-y-8">
            <div className="prose prose-indigo prose-lg text-gray-500 max-w-none">
              <h2 className="text-2xl font-bold text-gray-900">1. Information We Collect</h2>
              <p>
                Video Tools is designed with your privacy in mind. We want to be transparent about what information we collect and how we use it:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>We do not store any of your video or audio data on our servers.</li>
                <li>All processing happens directly in your browser.</li>
                <li>We use cookies and similar tracking technologies to analyze usage statistics.</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">2. How We Use Your Information</h2>
              <p>
                The limited information we collect is used to:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>Provide and maintain our services</li>
                <li>Improve user experience</li>
                <li>Analyze how our tools are used</li>
                <li>Prevent abuse of our services</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">3. Third-Party Services</h2>
              <p>
                We use the following third-party services that may collect information:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>Google Analytics for usage statistics</li>
                <li>Cloudflare for security and performance</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">4. Your Data Rights</h2>
              <p>
                You have the right to:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>Access your personal data</li>
                <li>Request deletion of your data</li>
                <li>Opt-out of data collection</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">5. Changes to This Policy</h2>
              <p>
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">6. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at <a href="mailto:privacy@videotools.example.com" className="text-indigo-600 hover:text-indigo-500">privacy@videotools.example.com</a>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </ClientLayout>
  );
}
