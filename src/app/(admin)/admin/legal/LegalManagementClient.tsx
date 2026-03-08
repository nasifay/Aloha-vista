'use client';

import React, { useState } from 'react';
import { RichTextEditor } from '@/components/admin/RichTextEditor';
import { updateLegalContentAction } from './actions';
import { type LegalContent } from '@/lib/legal-types';
import { Save, CheckCircle, AlertCircle, Bold, Italic, Link, List, ListOrdered } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LegalManagementClientProps {
    initialTerms: LegalContent;
    initialPrivacy: LegalContent;
    initialEventAgreement: LegalContent;
    initialCodeOfConduct: LegalContent;
}

const LegalManagementClient = ({ initialTerms, initialPrivacy, initialEventAgreement, initialCodeOfConduct }: LegalManagementClientProps) => {
    const [terms, setTerms] = useState(initialTerms.content);
    const [privacy, setPrivacy] = useState(initialPrivacy.content);
    const [eventAgreement, setEventAgreement] = useState(initialEventAgreement.content);
    const [codeOfConduct, setCodeOfConduct] = useState(initialCodeOfConduct.content);
    const [isSaving, setIsSaving] = useState<{ terms: boolean; privacy: boolean; eventAgreement: boolean; codeOfConduct: boolean }>({ terms: false, privacy: false, eventAgreement: false, codeOfConduct: false });
    const [status, setStatus] = useState<{ terms: string | null; privacy: string | null; eventAgreement: string | null; codeOfConduct: string | null }>({ terms: null, privacy: null, eventAgreement: null, codeOfConduct: null });

    const handleSave = async (type: 'terms' | 'privacy' | 'event-agreement' | 'code-of-conduct') => {
        setIsSaving(prev => ({ ...prev, [type]: true }));
        setStatus(prev => ({ ...prev, [type]: null }));

        try {
            const content = type === 'terms' ? terms : type === 'privacy' ? privacy : type === 'event-agreement' ? eventAgreement : codeOfConduct;
            const result = await updateLegalContentAction(type, content);
            if (result.success) {
                setStatus(prev => ({ ...prev, [type]: 'Content updated successfully' }));
                setTimeout(() => setStatus(prev => ({ ...prev, [type]: null })), 3000);
            } else {
                setStatus(prev => ({ ...prev, [type]: result.message || 'Failed to update content' }));
            }
        } catch (error) {
            setStatus(prev => ({ ...prev, [type]: 'An error occurred during save' }));
        } finally {
            setIsSaving(prev => ({ ...prev, [type]: false }));
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen p-4 md:p-8">
            {/* Admin Header */}
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-brand-navy-900 leading-tight">
                    Legal Content Management
                </h1>
            </div>

            {/* Editor Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Terms of Service Section */}
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
                    {/* Editor Header */}
                    <div className="text-xl font-semibold text-brand-navy-900 mb-4 leading-tight">
                        Terms of Service
                    </div>

                    {/* Editor Toolbar */}
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-2 mb-4 flex gap-1">
                        <button className="w-8 h-8 border border-transparent rounded flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-orange-500 transition-colors duration-200">
                            <Bold className="w-4 h-4" />
                        </button>
                        <button className="w-8 h-8 border border-transparent rounded flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-orange-500 transition-colors duration-200">
                            <Italic className="w-4 h-4" />
                        </button>
                        <button className="w-8 h-8 border border-transparent rounded flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-orange-500 transition-colors duration-200">
                            <Link className="w-4 h-4" />
                        </button>
                        <button className="w-8 h-8 border border-transparent rounded flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-orange-500 transition-colors duration-200">
                            <List className="w-4 h-4" />
                        </button>
                        <button className="w-8 h-8 border border-transparent rounded flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-orange-500 transition-colors duration-200">
                            <ListOrdered className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Status Message */}
                    {status.terms && (
                        <div className={cn(
                            "mb-4 p-3 rounded-lg flex items-center gap-2 text-sm",
                            status.terms.includes('successfully') ? "bg-green-50 text-green-700 border border-green-100" : "bg-red-50 text-red-700 border border-red-100"
                        )}>
                            {status.terms.includes('successfully') ? <CheckCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                            {status.terms}
                        </div>
                    )}

                    {/* Editor Content */}
                    <div className="min-h-[320px] border border-gray-200 rounded-lg p-4 mb-4">
                        <RichTextEditor
                            content={terms}
                            onChange={setTerms}
                            placeholder="Enter terms of service content..."
                        />
                    </div>

                    {/* Editor Footer */}
                    <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 italic">
                            Last updated: {initialTerms.lastUpdated}
                        </p>
                        <button
                            onClick={() => handleSave('terms')}
                            disabled={isSaving.terms}
                            className={cn(
                                "flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-all duration-200",
                                isSaving.terms
                                    ? "bg-gray-400 text-white cursor-not-allowed"
                                    : "bg-brand-orange-500 text-white hover:bg-brand-orange-600 transform hover:scale-[1.02] active:scale-[0.98]"
                            )}
                        >
                            <Save className="w-4 h-4" />
                            {isSaving.terms ? 'Saving...' : 'Save Terms'}
                        </button>
                    </div>
                </div>

                {/* Privacy Policy Section */}
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
                    {/* Editor Header */}
                    <div className="text-xl font-semibold text-brand-navy-900 mb-4 leading-tight">
                        Privacy Policy
                    </div>

                    {/* Editor Toolbar */}
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-2 mb-4 flex gap-1">
                        <button className="w-8 h-8 border border-transparent rounded flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-orange-500 transition-colors duration-200">
                            <Bold className="w-4 h-4" />
                        </button>
                        <button className="w-8 h-8 border border-transparent rounded flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-orange-500 transition-colors duration-200">
                            <Italic className="w-4 h-4" />
                        </button>
                        <button className="w-8 h-8 border border-transparent rounded flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-orange-500 transition-colors duration-200">
                            <Link className="w-4 h-4" />
                        </button>
                        <button className="w-8 h-8 border border-transparent rounded flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-orange-500 transition-colors duration-200">
                            <List className="w-4 h-4" />
                        </button>
                        <button className="w-8 h-8 border border-transparent rounded flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-orange-500 transition-colors duration-200">
                            <ListOrdered className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Status Message */}
                    {status.privacy && (
                        <div className={cn(
                            "mb-4 p-3 rounded-lg flex items-center gap-2 text-sm",
                            status.privacy.includes('successfully') ? "bg-green-50 text-green-700 border border-green-100" : "bg-red-50 text-red-700 border border-red-100"
                        )}>
                            {status.privacy.includes('successfully') ? <CheckCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                            {status.privacy}
                        </div>
                    )}

                    {/* Editor Content */}
                    <div className="min-h-[320px] border border-gray-200 rounded-lg p-4 mb-4">
                        <RichTextEditor
                            content={privacy}
                            onChange={setPrivacy}
                            placeholder="Enter privacy policy content..."
                        />
                    </div>

                    {/* Editor Footer */}
                    <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 italic">
                            Last updated: {initialPrivacy.lastUpdated}
                        </p>
                        <button
                            onClick={() => handleSave('privacy')}
                            disabled={isSaving.privacy}
                            className={cn(
                                "flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-all duration-200",
                                isSaving.privacy
                                    ? "bg-gray-400 text-white cursor-not-allowed"
                                    : "bg-brand-orange-500 text-white hover:bg-brand-orange-600 transform hover:scale-[1.02] active:scale-[0.98]"
                            )}
                        >
                            <Save className="w-4 h-4" />
                            {isSaving.privacy ? 'Saving...' : 'Save Privacy'}
                        </button>
                    </div>
                </div>

                {/* Event Agreement Section */}
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
                    {/* Editor Header */}
                    <div className="text-xl font-semibold text-brand-navy-900 mb-4 leading-tight">
                        Event Agreement
                    </div>

                    {/* Editor Toolbar */}
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-2 mb-4 flex gap-1">
                        <button className="w-8 h-8 border border-transparent rounded flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-orange-500 transition-colors duration-200">
                            <Bold className="w-4 h-4" />
                        </button>
                        <button className="w-8 h-8 border border-transparent rounded flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-orange-500 transition-colors duration-200">
                            <Italic className="w-4 h-4" />
                        </button>
                        <button className="w-8 h-8 border border-transparent rounded flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-orange-500 transition-colors duration-200">
                            <Link className="w-4 h-4" />
                        </button>
                        <button className="w-8 h-8 border border-transparent rounded flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-orange-500 transition-colors duration-200">
                            <List className="w-4 h-4" />
                        </button>
                        <button className="w-8 h-8 border border-transparent rounded flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-orange-500 transition-colors duration-200">
                            <ListOrdered className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Status Message */}
                    {status.eventAgreement && (
                        <div className={cn(
                            "mb-4 p-3 rounded-lg flex items-center gap-2 text-sm",
                            status.eventAgreement.includes('successfully') ? "bg-green-50 text-green-700 border border-green-100" : "bg-red-50 text-red-700 border border-red-100"
                        )}>
                            {status.eventAgreement.includes('successfully') ? <CheckCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                            {status.eventAgreement}
                        </div>
                    )}

                    {/* Editor Content */}
                    <div className="min-h-[320px] border border-gray-200 rounded-lg p-4 mb-4">
                        <RichTextEditor
                            content={eventAgreement}
                            onChange={setEventAgreement}
                            placeholder="Enter event agreement content..."
                        />
                    </div>

                    {/* Editor Footer */}
                    <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 italic">
                            Last updated: {initialEventAgreement.lastUpdated}
                        </p>
                        <button
                            onClick={() => handleSave('event-agreement')}
                            disabled={isSaving.eventAgreement}
                            className={cn(
                                "flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-all duration-200",
                                isSaving.eventAgreement
                                    ? "bg-gray-400 text-white cursor-not-allowed"
                                    : "bg-brand-orange-500 text-white hover:bg-brand-orange-600 transform hover:scale-[1.02] active:scale-[0.98]"
                            )}
                        >
                            <Save className="w-4 h-4" />
                            {isSaving.eventAgreement ? 'Saving...' : 'Save Event Agreement'}
                        </button>
                    </div>
                </div>

                {/* Code of Conduct Section */}
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
                    {/* Editor Header */}
                    <div className="text-xl font-semibold text-brand-navy-900 mb-4 leading-tight">
                        Code of Conduct
                    </div>

                    {/* Editor Toolbar */}
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-2 mb-4 flex gap-1">
                        <button className="w-8 h-8 border border-transparent rounded flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-orange-500 transition-colors duration-200">
                            <Bold className="w-4 h-4" />
                        </button>
                        <button className="w-8 h-8 border border-transparent rounded flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-orange-500 transition-colors duration-200">
                            <Italic className="w-4 h-4" />
                        </button>
                        <button className="w-8 h-8 border border-transparent rounded flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-orange-500 transition-colors duration-200">
                            <Link className="w-4 h-4" />
                        </button>
                        <button className="w-8 h-8 border border-transparent rounded flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-orange-500 transition-colors duration-200">
                            <List className="w-4 h-4" />
                        </button>
                        <button className="w-8 h-8 border border-transparent rounded flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-orange-500 transition-colors duration-200">
                            <ListOrdered className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Status Message */}
                    {status.codeOfConduct && (
                        <div className={cn(
                            "mb-4 p-3 rounded-lg flex items-center gap-2 text-sm",
                            status.codeOfConduct.includes('successfully') ? "bg-green-50 text-green-700 border border-green-100" : "bg-red-50 text-red-700 border border-red-100"
                        )}>
                            {status.codeOfConduct.includes('successfully') ? <CheckCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                            {status.codeOfConduct}
                        </div>
                    )}

                    {/* Editor Content */}
                    <div className="min-h-[320px] border border-gray-200 rounded-lg p-4 mb-4">
                        <RichTextEditor
                            content={codeOfConduct}
                            onChange={setCodeOfConduct}
                            placeholder="Enter code of conduct content..."
                        />
                    </div>

                    {/* Editor Footer */}
                    <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 italic">
                            Last updated: {initialCodeOfConduct.lastUpdated}
                        </p>
                        <button
                            onClick={() => handleSave('code-of-conduct')}
                            disabled={isSaving.codeOfConduct}
                            className={cn(
                                "flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-all duration-200",
                                isSaving.codeOfConduct
                                    ? "bg-gray-400 text-white cursor-not-allowed"
                                    : "bg-brand-orange-500 text-white hover:bg-brand-orange-600 transform hover:scale-[1.02] active:scale-[0.98]"
                            )}
                        >
                            <Save className="w-4 h-4" />
                            {isSaving.codeOfConduct ? 'Saving...' : 'Save Code of Conduct'}
                        </button>
                    </div>
                </div>
            </div>
            {/* Second Row for Event Agreement and Code of Conduct */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
                {/* Event Agreement and Code of Conduct are already included above */}
            </div>
        </div>
    );
};

export default LegalManagementClient;
