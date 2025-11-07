import ClientLayout from '../client-layout';

export const metadata = {
  title: 'Terms of Service - Video Tools',
  description: 'Terms and conditions for using Video Tools services.',
};

export default function TermsPage() {
  return (
    <ClientLayout>
      <div className="bg-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
              Terms of Service
            </h1>
            <p className="mt-4 text-xl text-gray-600">
              Last updated: November 7, 2025
            </p>
          </div>

          <div className="mt-12 space-y-8">
            <div className="prose prose-indigo prose-lg text-gray-500 max-w-none">
              <h2 className="text-2xl font-bold text-gray-900">1. Acceptance of Terms</h2>
              <p>
                By accessing or using Video Tools (the "Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use our Service.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">2. Description of Service</h2>
              <p>
                Video Tools provides online video processing tools that allow users to perform various operations on video files, including but not limited to compression, conversion, and playback.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">3. User Responsibilities</h2>
              <p>You agree not to use the Service to:</p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>Upload or process any content that is illegal, harmful, or infringes on intellectual property rights</li>
                <li>Use the Service for any unlawful purpose</li>
                <li>Attempt to disrupt or interfere with the Service</li>
                <li>Use the Service to create a competing product</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">4. Intellectual Property</h2>
              <p>
                The Service and its original content, features, and functionality are owned by Video Tools and are protected by international copyright, trademark, and other intellectual property laws.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">5. Limitation of Liability</h2>
              <p>
                In no event shall Video Tools be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>Your use or inability to use the Service</li>
                <li>Any unauthorized access to or use of our servers and/or any personal information stored therein</li>
                <li>Any errors or omissions in any content or for any loss or damage incurred as a result of the use of any content posted, emailed, transmitted, or otherwise made available through the Service</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">6. Changes to Terms</h2>
              <p>
                We reserve the right to modify or replace these Terms at any time. We will provide notice of any changes by posting the new Terms on this page.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">7. Contact Us</h2>
              <p>
                If you have any questions about these Terms, please contact us at <a href="mailto:legal@videotools.example.com" className="text-indigo-600 hover:text-indigo-500">legal@videotools.example.com</a>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </ClientLayout>
  );
}
