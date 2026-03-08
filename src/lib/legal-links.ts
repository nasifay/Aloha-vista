import { type LegalContent } from './legal-types';

export interface LegalLink {
  name: string;
  href: string;
  icon?: any;
}

export const STATIC_LEGAL_LINKS: LegalLink[] = [
  {
    name: 'Privacy Policy',
    href: '/privacy',
  },
  {
    name: 'Terms of Service',
    href: '/terms-of-service',
  },
  {
    name: 'Event Agreement',
    href: '/legal/event-agreement',
  },
  {
    name: 'Code of Conduct',
    href: '/legal/code-of-conduct',
  },
];
