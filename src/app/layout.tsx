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
  return <html lang="en"><body><AppHeader/><main>{children}</main><AppFooter/></body></html>;
}
