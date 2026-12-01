import Image from 'next/image';
import references from '@/data/wiki/image-references.json';
import approved from '@/data/wiki/approved-images.json';

type Group = keyof typeof references;

export default function EntityImage({ group, name, slug }: { group: Group; name: string; slug?: string }) {
  const key = slug ?? name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const local = group in approved ? (approved[group as keyof typeof approved] as Record<string, string>)[key] : undefined;
  const source = (references[group] as Record<string, string>)[key];
  if (local) return <Image src={local} alt={name} width={112} height={112} className="entityImage"/>;
  if (source) return <Image src={source} alt={name} width={112} height={112}
    className="entityImage" unoptimized referrerPolicy="no-referrer"/>;
  return <small>Image unavailable</small>;
}
