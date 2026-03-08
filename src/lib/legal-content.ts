import { getMongoDb } from './mongodb';
import { type LegalContent } from './legal-types';

const DEFAULT_TERMS = `
<h2>1. Acceptance of Terms</h2>
<p>By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.</p>
<h2>2. Use License</h2>
<p>Permission is granted to temporarily download one copy of the materials on Aloha Vista's website for personal, non-commercial transitory viewing only.</p>
<h2>3. Disclaimer</h2>
<p>The materials on Aloha Vista's website are provided on an 'as is' basis.</p>
`;

const DEFAULT_PRIVACY = `
<h2>1. Information We Collect</h2>
<p>We collect information you provide directly to us, such as when you apply for membership, create an account, or communicate with us.</p>
<h2>2. How We Use Information</h2>
<p>We use the information we collect to provide, maintain, and improve our services, and to communicate with you.</p>
<h2>3. Information Sharing</h2>
<p>We do not share your personal information with third parties except as described in this policy.</p>
`;

const DEFAULT_EVENT_AGREEMENT = `
<h2>1. Event Registration</h2>
<p>By registering for an Aloha Vista event, you agree to abide by the terms and conditions outlined in this agreement.</p>
<h2>2. Payment Terms</h2>
<p>All event fees must be paid in full prior to the event date. Refunds are subject to our cancellation policy.</p>
<h2>3. Code of Conduct</h2>
<p>All attendees are expected to maintain professional conduct throughout the event duration.</p>
`;

const DEFAULT_CODE_OF_CONDUCT = `
<h2>1. Purpose</h2>
<p>This Code of Conduct outlines our expectations for all participants in Aloha Vista events and networking activities.</p>
<h2>2. Expected Behavior</h2>
<p>Treat all participants with respect and consideration, fostering an inclusive environment for professional networking.</p>
<h2>3. Prohibited Conduct</h2>
<p>Harassment, discrimination, or any form of disruptive behavior will not be tolerated.</p>
`;

export async function getTermsContent(): Promise<LegalContent> {
    try {
        const db = await getMongoDb();
        const terms = await db.collection('legal_content').findOne({ type: 'terms' });

        if (terms) {
            return {
                id: terms._id.toString(),
                type: 'terms',
                title: terms.title || 'Terms of Service',
                content: terms.content || DEFAULT_TERMS,
                lastUpdated: terms.lastUpdated || 'February 13, 2026',
                createdAt: terms.createdAt || new Date().toISOString(),
                updatedAt: terms.updatedAt || new Date().toISOString(),
            };
        }
    } catch (error) {
        console.error('Error fetching terms:', error);
    }

    return {
        id: 'default-terms',
        type: 'terms',
        title: 'Terms of Service',
        content: DEFAULT_TERMS,
        lastUpdated: 'February 13, 2026',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
}

export async function getPrivacyContent(): Promise<LegalContent> {
    try {
        const db = await getMongoDb();
        const privacy = await db.collection('legal_content').findOne({ type: 'privacy' });

        if (privacy) {
            return {
                id: privacy._id.toString(),
                type: 'privacy',
                title: privacy.title || 'Privacy Policy',
                content: privacy.content || DEFAULT_PRIVACY,
                lastUpdated: privacy.lastUpdated || 'February 13, 2026',
                createdAt: privacy.createdAt || new Date().toISOString(),
                updatedAt: privacy.updatedAt || new Date().toISOString(),
            };
        }
    } catch (error) {
        console.error('Error fetching privacy:', error);
    }

    return {
        id: 'default-privacy',
        type: 'privacy',
        title: 'Privacy Policy',
        content: DEFAULT_PRIVACY,
        lastUpdated: 'February 13, 2026',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
}

export async function updateLegalContent(type: 'terms' | 'privacy' | 'event-agreement' | 'code-of-conduct', content: string) {
    const db = await getMongoDb();
    const now = new Date();
    await db.collection('legal_content').updateOne(
        { type },
        {
            $set: {
                content,
                updatedAt: now.toISOString(),
                lastUpdated: now.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
            }
        },
        { upsert: true }
    );
}

export async function getEventAgreementContent(): Promise<LegalContent> {
    try {
        const db = await getMongoDb();
        const eventAgreement = await db.collection('legal_content').findOne({ type: 'event-agreement' });

        if (eventAgreement) {
            return {
                id: eventAgreement._id.toString(),
                type: 'event-agreement',
                title: eventAgreement.title || 'Event Agreement',
                content: eventAgreement.content || DEFAULT_EVENT_AGREEMENT,
                lastUpdated: eventAgreement.lastUpdated || 'February 13, 2026',
                createdAt: eventAgreement.createdAt || new Date().toISOString(),
                updatedAt: eventAgreement.updatedAt || new Date().toISOString(),
            };
        }
    } catch (error) {
        console.error('Error fetching event agreement:', error);
    }

    return {
        id: 'default-event-agreement',
        type: 'event-agreement',
        title: 'Event Agreement',
        content: DEFAULT_EVENT_AGREEMENT,
        lastUpdated: 'February 13, 2026',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
}

export async function getCodeOfConductContent(): Promise<LegalContent> {
    try {
        const db = await getMongoDb();
        const codeOfConduct = await db.collection('legal_content').findOne({ type: 'code-of-conduct' });

        if (codeOfConduct) {
            return {
                id: codeOfConduct._id.toString(),
                type: 'code-of-conduct',
                title: codeOfConduct.title || 'Code of Conduct',
                content: codeOfConduct.content || DEFAULT_CODE_OF_CONDUCT,
                lastUpdated: codeOfConduct.lastUpdated || 'February 13, 2026',
                createdAt: codeOfConduct.createdAt || new Date().toISOString(),
                updatedAt: codeOfConduct.updatedAt || new Date().toISOString(),
            };
        }
    } catch (error) {
        console.error('Error fetching code of conduct:', error);
    }

    return {
        id: 'default-code-of-conduct',
        type: 'code-of-conduct',
        title: 'Code of Conduct',
        content: DEFAULT_CODE_OF_CONDUCT,
        lastUpdated: 'February 13, 2026',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
}

export async function getAllLegalContent(): Promise<LegalContent[]> {
    const [terms, privacy, eventAgreement, codeOfConduct] = await Promise.all([
        getTermsContent(),
        getPrivacyContent(),
        getEventAgreementContent(),
        getCodeOfConductContent()
    ]);
    
    return [terms, privacy, eventAgreement, codeOfConduct];
}
