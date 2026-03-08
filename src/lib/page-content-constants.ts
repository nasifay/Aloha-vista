export const PAGE_SLUGS = [
    'landing',
    'about-us',
    'events',
    'membership',
    'partners',
    'contact',
] as const

export type PageSlug = (typeof PAGE_SLUGS)[number]

export const SECTION_TYPES = [
    'hero',
    'text',
    'cards',
    'cta',
    'steps',
    'tiers',
    'info',
] as const

export type SectionType = (typeof SECTION_TYPES)[number]

export const PAGE_LABELS: Record<PageSlug, string> = {
    landing: 'Landing Page',
    'about-us': 'About Us',
    events: 'Events',
    membership: 'Investors',
    partners: 'Partners',
    contact: 'Contact',
}

export const PAGE_SECTIONS: Record<PageSlug, string[]> = {
    landing: [
        'hero',
        'business-stats',
        'partner-carousel',
        'services-grid',
        'value-stack',
        'industry-teaser',
        'trust',
        'cta',
    ],
    'about-us': [
        'hero',
        'vision-mission',
        'core-values',
        'cta',
    ],
    events: ['hero', 'featured-events', 'cta'],
    membership: ['hero', 'member-stories', 'tiers', 'cta'],
    partners: [
        'hero',
        'partnership-types',
        'partner-benefits',
        'cta',
    ],
    contact: ['hero', 'contact-form-header', 'contact-info', 'cta'],
}

export const SECTION_LABELS: Record<string, string> = {
    // Landing Page
    hero: 'Hero Section',
    'business-stats': 'Business Impact',
    'partner-carousel': 'Our Strategic Network',
    'value-stack': 'Strategic Networking Benefits',
    'services-grid': 'Professional Networking Services',
    'industry-teaser': 'Professional Networking Across Industries',
    trust: 'Trust & Security',
    cta: 'Call to Action',
    
    // About Us Page
    'vision-mission': 'Our Vision & Mission',
    'core-values': 'Core Values',
    
    // Events Page
    'featured-events': 'Featured Events',
    
    // Membership/Investors Page
    'member-stories': 'Member Stories',
    tiers: 'Investment Tiers',
    
    // Partners Page
    'partnership-types': 'Partnership Types',
    'partner-benefits': 'Partner Benefits',
    
    // Contact Page
    'contact-form-header': 'Contact Our Team',
    'contact-info': 'Contact Information',
    
    // Legacy/Other
    problem: 'Problem Section',
    'operating-model': 'Operating Model',
    'our-story': 'Our Story',
    statistics: 'Impact Statistics',
    team: 'Leadership Team',
}
