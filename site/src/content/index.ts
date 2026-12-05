/* Content loader.
   The set's channels are fixed:
     CH 01  On Air (home)                      — the nameplate
     CH 02  Spec Projects  ← every JSON file in ./projects, ordered by file name
     CH 03  Mock-ups       ← ./mockups.json
     CH 04  Contact Us     ← about.json → contact
     CH 05  Play           ← ./play.json (the Signal Hunt game)
     CH 06  About Us, CH 07 What We Do         — the two horizontal push-keys
   Channels 02–05 are the four regulators (dials) on the set. */
import aboutJson from './about.json';
import mockupsJson from './mockups.json';
import playJson from './play.json';

export type ProjectType = 'researched' | 'worked-on';

export interface Picture {
  src: string;
  alt: string;
  label?: string;
}

export interface Project {
  slug: string;
  /** the brand the project is for */
  name: string;
  /** one line naming the project itself */
  title: string;
  logo: string;
  cover: Picture;
  type: ProjectType;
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

export interface Mockup extends Picture {
  title: string;
  brand: string;
  caption: string;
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
  bio: string[];
  people: { name: string; campus: string; batch: string; focus: string; portrait: Picture }[];
  projectsHeadline: string;
  contactHeadline: string;
  whatWeDo: { title: string; text: string }[];
  workWithUs: { emails: string[]; whatsapp: string[] };
  contact: { email: string; linkedin: { label: string; url: string }[] };
}

export type ChannelKind = 'home' | 'projects' | 'mockups' | 'contact' | 'play' | 'about' | 'services';

export interface Channel {
  kind: ChannelKind;
  number: number;
  slug: string;
  label: string;
  logo: string;
}

const files = import.meta.glob<Project>('./projects/*.json', { eager: true, import: 'default' });

export const projects: Project[] = Object.keys(files)
  .sort()
  .map((k) => files[k]);

export const about = aboutJson as About;
export const mockups = mockupsJson as { headline: string; items: Mockup[] };
export const play = playJson as { title: string; intro: string; rounds: string[]; cta: string };

export const channels: Channel[] = [
  { kind: 'home', number: 1, slug: '', label: 'On Air', logo: about.logo },
  { kind: 'projects', number: 2, slug: 'spec-projects', label: 'Spec Projects', logo: '/logos/spec.svg' },
  { kind: 'mockups', number: 3, slug: 'mock-ups', label: 'Mock-ups', logo: '/logos/mockups.svg' },
  { kind: 'contact', number: 4, slug: 'contact', label: 'Contact Us', logo: '/logos/contact.svg' },
  { kind: 'play', number: 5, slug: 'play', label: 'Play', logo: '/logos/play.svg' },
  { kind: 'about', number: 6, slug: 'about', label: 'About Us', logo: '/logos/about.svg' },
  { kind: 'services', number: 7, slug: 'what-we-do', label: 'What We Do', logo: '/logos/about.svg' },
];

/** the four regulators on the set, in order */
export const dialKinds: ChannelKind[] = ['projects', 'mockups', 'contact', 'play'];

export const indexOf = (kind: ChannelKind) => channels.findIndex((c) => c.kind === kind);

export const pad = (n: number) => String(n).padStart(2, '0');

/** "#spec-projects/brand-one" → ["spec-projects", "brand-one"] */
export function hashParts(hash: string): [string, string] {
  const [a = '', b = ''] = decodeURIComponent(hash.replace(/^#\/?/, '')).split('/');
  return [a, b];
}

export function indexFromHash(hash: string): number {
  const [slug] = hashParts(hash);
  const i = channels.findIndex((c) => c.slug === slug);
  return i < 0 ? 0 : i;
}

export function hashFor(c: Channel, sub?: string): string {
  if (!c.slug) return '';
  return sub ? `#${c.slug}/${sub}` : `#${c.slug}`;
}
