/* Content loader. Every JSON file in ./brands becomes a channel (and a dial on
   the set), ordered by file name (01-…, 02-…). CH 01 is always the home
   picture; About Us and What We Do are always the last two channels (the two
   horizontal push-keys). */
import aboutJson from './about.json';

export type BrandType = 'researched' | 'worked-on';

export interface Picture {
  src: string;
  alt: string;
  label?: string;
}

export interface Brand {
  slug: string;
  name: string;
  logo: string;
  type: BrandType;
  category: string;
  year: number | string;
  role: string;
  brief: string;
  lookedAt: string;
  findings: string[];
  recommendation: string;
  outcome: string;
  images: Picture[];
}

export interface About {
  /** the agency name, shown on the chrome nameplate and the on-screen station bug */
  brandName: string;
  /** optional SVG wordmark (e.g. "/brand/wordmark.svg"); when set it replaces the text */
  wordmark: string;
  names: [string, string];
  tagline: string;
  homePhoto: Picture;
  /** photo of you both: shown on the About Us key and at the top of the About Us channel */
  aboutPhoto: Picture;
  logo: string;
  headline: string;
  intro: string;
  people: { name: string; campus: string; batch: string; focus: string; portrait: Picture }[];
  whatWeDoHeadline: string;
  whatWeDo: { title: string; text: string }[];
  contact: { email: string; linkedin: { label: string; url: string }[] };
}

export type Channel =
  | { kind: 'home'; number: number; slug: ''; label: string; logo: string }
  | { kind: 'brand'; number: number; slug: string; label: string; logo: string; brand: Brand }
  | { kind: 'about'; number: number; slug: 'about'; label: string; logo: string }
  | { kind: 'services'; number: number; slug: 'what-we-do'; label: string; logo: string };

const files = import.meta.glob<Brand>('./brands/*.json', { eager: true, import: 'default' });

export const brands: Brand[] = Object.keys(files)
  .sort()
  .map((k) => files[k]);

export const about = aboutJson as About;

export const channels: Channel[] = [
  { kind: 'home', number: 1, slug: '', label: 'On Air', logo: about.logo },
  ...brands.map(
    (brand, i): Channel => ({
      kind: 'brand',
      number: i + 2,
      slug: brand.slug,
      label: brand.name,
      logo: brand.logo,
      brand,
    }),
  ),
  { kind: 'about', number: brands.length + 2, slug: 'about', label: 'About Us', logo: '/logos/about.svg' },
  { kind: 'services', number: brands.length + 3, slug: 'what-we-do', label: 'What We Do', logo: '/logos/about.svg' },
];

export const pad = (n: number) => String(n).padStart(2, '0');

export function indexFromHash(hash: string): number {
  const slug = decodeURIComponent(hash.replace(/^#\/?/, ''));
  const i = channels.findIndex((c) => c.slug === slug);
  return i < 0 ? 0 : i;
}

export function hashFor(c: Channel): string {
  return c.slug ? `#${c.slug}` : '';
}
