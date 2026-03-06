import siteData from '@/content/site.json';

export const metadata = {
  title: 'Contact — TikTok Station',
};

export default function ContactPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Contact Us</h1>
      <p className="text-gray-600 mb-8">
        Have a question about your order, a product, or anything else? We are happy to help.
      </p>
      <div className="bg-gray-50 rounded-lg p-6">
        <h2 className="font-semibold text-gray-900 mb-2">Email Support</h2>
        <p className="text-gray-600 mb-1">
          Reach us at{' '}
          <a href={`mailto:${siteData.support_email}`} className="text-blue-600 hover:text-blue-700 font-medium">
            {siteData.support_email}
          </a>
        </p>
        <p className="text-sm text-gray-500">We typically respond within 1-2 business days.</p>
      </div>
    </main>
  );
}
