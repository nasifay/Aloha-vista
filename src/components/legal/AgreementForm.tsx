'use client';

import { useState } from 'react';
import Checkbox from '@/components/ui/Checkbox';
import { Button } from '@/components/ui/button';

interface AgreementFormProps {
    action: () => Promise<{ success: boolean }>;
    documentType?: 'privacy' | 'terms' | 'code-of-conduct' | 'event-agreement';
}

export default function AgreementForm({ action, documentType = 'event-agreement' }: AgreementFormProps) {
    const [hasAgreed, setHasAgreed] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const getDocumentLabel = () => {
        switch (documentType) {
            case 'privacy':
                return 'Privacy Policy';
            case 'terms':
                return 'Terms of Service';
            case 'code-of-conduct':
                return 'Code of Conduct';
            case 'event-agreement':
            default:
                return 'Event Participation Agreement';
        }
    };

    const getAgreementText = () => {
        switch (documentType) {
            case 'privacy':
                return `I have read, understood, and agree to the ${getDocumentLabel()} terms and conditions.`;
            case 'terms':
                return `I have read, understood, and agree to the ${getDocumentLabel()} terms and conditions.`;
            case 'code-of-conduct':
                return `I have read, understood, and agree to abide by the ${getDocumentLabel()} guidelines.`;
            case 'event-agreement':
            default:
                return `I have read, understood, and agree to the ${getDocumentLabel()} terms and conditions.`;
        }
    };

    const getRequirementText = () => {
        switch (documentType) {
            case 'privacy':
                return 'Your agreement is required to use our services.';
            case 'terms':
                return 'Your agreement is required to use our platform.';
            case 'code-of-conduct':
                return 'Your agreement is required to participate in our community.';
            case 'event-agreement':
            default:
                return 'Your agreement is required to participate in Aloha Vista events.';
        }
    };

    const getSuccessMessage = () => {
        switch (documentType) {
            case 'privacy':
                return 'Thank you for agreeing to our Privacy Policy!';
            case 'terms':
                return 'Thank you for agreeing to our Terms of Service!';
            case 'code-of-conduct':
                return 'Thank you for agreeing to our Code of Conduct!';
            case 'event-agreement':
            default:
                return 'Thank you for agreeing to the Event Participation Agreement!';
        }
    };

    const handleSubmit = async (formData: FormData) => {
        if (!hasAgreed) return;
        
        setIsSubmitting(true);
        try {
            const result = await action();
            if (result.success) {
                alert(getSuccessMessage());
            }
        } catch (error) {
            alert('An error occurred. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form action={handleSubmit} className="mt-16 p-8 bg-gradient-to-r from-brand-orange-50 to-brand-navy-50 rounded-2xl border border-brand-navy-100">
            <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-brand-orange-500 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-brand-navy-900">
                        {documentType === 'event-agreement' ? 'Agreement Confirmation' : 'Document Confirmation'}
                    </h3>
                </div>
                
                <Checkbox
                    label={getAgreementText()}
                    name="agreement"
                    checked={hasAgreed}
                    onChange={setHasAgreed}
                    required
                />
                
                <div className="flex items-center justify-between pt-4">
                    <p className="text-sm text-brand-navy-600">
                        {getRequirementText()}
                    </p>
                    <Button
                        type="submit"
                        variant="accent"
                        size="lg"
                        disabled={!hasAgreed || isSubmitting}
                        className="px-8 py-3 text-base font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                    >
                        {isSubmitting ? (
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                Submitting...
                            </div>
                        ) : (
                            'I Agree & Continue'
                        )}
                    </Button>
                </div>
            </div>
        </form>
    );
}
