import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Shield } from 'lucide-react';
import { getPrivacyContent } from '@/lib/legal-content';
import AgreementForm from '@/components/legal/AgreementForm';

export const metadata: Metadata = {
    title: 'Privacy Policy | Aloha Vista',
    description: 'Privacy policy and data protection information for Aloha Vista.',
};

async function handlePrivacyAgreementSubmit() {
    'use server';
    // You can add actual submission logic here
    // For now, we'll just return success
    return { success: true };
}

export default async function PrivacyPage() {
    const privacyContent = await getPrivacyContent();

    return (
        <main className="min-h-screen bg-white pt-32 pb-20 px-6">
            <div className="max-w-4xl mx-auto">
                <Link
                    href="/legal"
                    className="inline-flex items-center gap-2 text-brand-navy-600 hover:text-brand-orange-500 transition-colors mb-12 font-medium"
                >
                    <ArrowLeft className="w-4 h-4" /> Back to Legal Hub
                </Link>

                <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-brand-orange-500/10 rounded-xl flex items-center justify-center text-brand-orange-500">
                        <Shield className="w-6 h-6" />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold text-brand-navy-900">Privacy <span className="text-brand-orange-400">Policy</span></h1>
                </div>

                <div className="prose prose-lg max-w-none text-brand-navy-700" dangerouslySetInnerHTML={{ __html: privacyContent.content }} />

                <AgreementForm action={handlePrivacyAgreementSubmit} documentType="privacy" />

                <div className="mt-20 p-8 bg-brand-navy-50 rounded-2xl border border-brand-navy-100">
                    <p className="text-sm text-brand-navy-500">
                        Last updated: {privacyContent.lastUpdated}
                    </p>
                </div>
            </div>
        </main>
    );
}