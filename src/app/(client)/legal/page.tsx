import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Gavel, Shield, Info } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Legal Information | Aloha Vista',
    description: 'Legal documents, agreements, and policies of Aloha Vista.',
};

export default function LegalLandingPage() {
    const documents = [
        { title: 'Privacy Policy', href: '/privacy', icon: <Shield className="w-6 h-6" /> },
        { title: 'Terms of Service', href: '/terms-of-service', icon: <Gavel className="w-6 h-6" /> },
        { title: 'Event Participation Agreement', href: '/legal/event-agreement', icon: <Info className="w-6 h-6" /> },
        { title: 'Code of Conduct', href: '/legal/code-of-conduct', icon: <Info className="w-6 h-6" /> },
    ];

    return (
        <main className="min-h-screen bg-brand-navy-900 pt-32 pb-20 px-6">
            <div className="max-w-4xl mx-auto">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-brand-navy-200 hover:text-brand-orange-400 transition-colors mb-12"
                >
                    <ArrowLeft className="w-4 h-4" /> Back to Home
                </Link>

                <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Legal <span className="text-brand-orange-400">Hub</span></h1>
                <p className="text-xl text-brand-navy-200 mb-12">
                    Find all our legal documents, agreements, and participation policies here.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {documents.map((doc) => (
                        <Link
                            key={doc.title}
                            href={doc.href}
                            className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 hover:border-brand-orange-400/50 transition-all group"
                        >
                            <div className="w-12 h-12 bg-brand-orange-500/20 rounded-xl flex items-center justify-center mb-6 text-brand-orange-400 group-hover:scale-110 transition-transform">
                                {doc.icon}
                            </div>
                            <h2 className="text-xl font-bold text-white mb-2">{doc.title}</h2>
                            <p className="text-brand-navy-300">View document details and terms.</p>
                        </Link>
                    ))}
                </div>
            </div>
        </main>
    );
}
