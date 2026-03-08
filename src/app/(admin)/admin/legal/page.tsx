import React from 'react';
import { getTermsContent, getPrivacyContent, getEventAgreementContent, getCodeOfConductContent } from '@/lib/legal-content';
import LegalManagementClient from './LegalManagementClient';

export const dynamic = 'force-dynamic';

const LegalPage = async () => {
    const [terms, privacy, eventAgreement, codeOfConduct] = await Promise.all([
        getTermsContent(),
        getPrivacyContent(),
        getEventAgreementContent(),
        getCodeOfConductContent()
    ]);

    return (
        <LegalManagementClient
            initialTerms={terms}
            initialPrivacy={privacy}
            initialEventAgreement={eventAgreement}
            initialCodeOfConduct={codeOfConduct}
        />
    );
};

export default LegalPage;
