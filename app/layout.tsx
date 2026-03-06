import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import siteData from "@/content/site.json";

export const metadata: Metadata = {
  title: {
    default: siteData.seo.default_title,
    template: `%s | ${siteData.name}`,
  },
  description: siteData.seo.default_description,
  openGraph: {
    title: siteData.seo.default_title,
    description: siteData.seo.default_description,
    images: [siteData.seo.og_image],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <AnnouncementBar />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
