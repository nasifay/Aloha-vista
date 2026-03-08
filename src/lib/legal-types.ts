export type LegalContent = {
    id: string;
    type: 'terms' | 'privacy' | 'event-agreement' | 'code-of-conduct';
    title: string;
    content: string;
    lastUpdated: string;
    createdAt: string;
    updatedAt: string;
};
