import { base } from '@/config/site';
import type { Metadata } from 'next';
import AppHeader from '@/components/AppHeader';
import AppFooter from '@/components/AppFooter';
import { homeTdk } from '@/seo/tdk';
import '@/style/globals.css';
import '@/style/site.css';
import '@/style/page/units/roster.css';
import '@/style/page/home/reference.css';

export const metadata: Metadata = {
  metadataBase: new URL(base),
  ...homeTdk,
  icons: { icon: { url: '/favicon.ico', type: 'image/x-icon', sizes: 'any' } },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Use the requested native script rather than adding a framework integration. */}
        {/* eslint-disable-next-line @next/next/next-script-for-ga */}
        <script
          id="google-tag-manager"
          dangerouslySetInnerHTML={{ __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag() { window.dataLayer.push(arguments); }
            gtag('js', new Date());
            window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
            var gtmScript = document.createElement('script');
            gtmScript.async = true;
            gtmScript.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-5JZZNH7X';
            document.head.appendChild(gtmScript);
          ` }}
        />
      </head>
      <body><AppHeader/><main>{children}</main><AppFooter/></body>
    </html>
  );
}
