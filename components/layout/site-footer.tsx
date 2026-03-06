import Link from 'next/link';
import siteData from '@/content/site.json';

export function SiteFooter() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <nav className="flex flex-wrap items-center gap-4">
            {siteData.footer.links.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-gray-500 hover:text-gray-700">
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="text-sm text-gray-400">{siteData.footer.legal}</p>
        </div>
      </div>
    </footer>
  );
}
