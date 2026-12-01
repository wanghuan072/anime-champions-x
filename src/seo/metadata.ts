import type { Metadata } from 'next';
import { base } from '@/config/site';

const siteName = 'Anime Champions X';
const shareImage = {
  url: base + '/images/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Anime Champions X fan site — codes, wiki and guides',
};

export function meta(title: string, path: string, description: string): Metadata {
  const url = base + path;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website', siteName, locale: 'en_US', images: [shareImage] },
    twitter: { card: 'summary_large_image', title, description, images: [{ url: shareImage.url, alt: shareImage.alt }] },
  };
}
