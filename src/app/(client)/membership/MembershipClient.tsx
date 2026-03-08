'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    User,
    Building,
    Target,
    FileText,
    CheckCircle,
    Upload,
    ChevronLeft,
    ChevronRight,
    ArrowRight
} from 'lucide-react';
import type { SectionContent } from '@/lib/page-content-schema';
import { WORLD_COUNTRIES } from '@/lib/memberships-constants';

import { useUploadThing } from '@/utils/uploadthing';
import { applyMembershipAction } from './actions';
import MembershipHero from '@/components/membership/MembershipHero';
import FormProgress from '@/components/membership/FormProgress';
import FormField from '@/components/ui/FormField';
import ModernSelect from '@/components/ui/ModernSelect';
import FileUpload from '@/components/ui/FileUpload';
import Checkbox from '@/components/ui/Checkbox';
import ThankYouModal from '@/components/membership/ThankYouModal';
import { cn } from '@/lib/utils';
import ShinyButton from '@/components/ui/ShinyButton';

interface MembershipClientProps {
    sections: Record<string, SectionContent>;
}

const businessTypes = [
    'Investor Company',
    'Company Owner',
    'Government Representative',
    'Startup Founder',
    'Corporate Executive',
    'Supplier / Manufacturer',
];

const companySizes = [
    '1-10 employees',
    '11-50 employees', 
    '51-100 employees',
    '101-500 employees',
    '501-1000 employees',
    '1000+ employees',
    'Solo / Freelancer',
];

const yearsInBusinessOptions = [
    'Less than 1 year',
    '1-3 years',
    '4-6 years', 
    '7-10 years',
    '11-15 years',
    '16-20 years',
    'Over 20 years',
];

const interestAreas = [
    'Investment Opportunities',
    'Strategic Partnerships',
    'Import / Export',
    'Technology Collaboration',
    'Market Expansion',
    'Government Projects',
];

const eventPreferences = [
    'Speaking Opportunities',
    'Panel Discussions',
    'Private Investor Meetings',
    'Exhibition Booth',
    'Networking Sessions',
];

const industries = [
    'Technology', 'Finance', 'Energy', 'Real Estate', 'Healthcare', 'Manufacturing', 'Logistics', 'Consulting', 'Other'
];

const FormSection = ({ title, description, icon: Icon, children }: { title: string, description: string, icon: any, children: React.ReactNode }) => (
    <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -50 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="bg-white rounded-[0.75rem] border border-gray-200 p-8 shadow-[0_4px_16px_rgba(0,0,0,0.1)] mb-12"
    >
        <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 bg-[#0F6F73]/10 rounded-lg flex items-center justify-center text-[#0F6F73] flex-shrink-0">
                <Icon className="w-5 h-5" />
            </div>
            <div>
                <h3 className="text-xl font-bold text-[#0F6F73] leading-tight">{title}</h3>
                <p className="text-base text-[#0F6F73] mt-1 leading-relaxed">{description}</p>
            </div>
        </div>
        {children}
    </motion.div>
);

const MembershipClient = ({ sections }: MembershipClientProps) => {
    const [currentStep, setCurrentStep] = useState(1);
    const [completedPercentage, setCompletedPercentage] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [applicationId, setApplicationId] = useState('');
    const [formError, setFormError] = useState<string | null>(null);
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

    const [formData, setFormData] = useState({
        // 1. Personal Information
        fullName: '',
        jobTitle: '',
        companyName: '',
        country: '',
        nationality: '',
        professionalPhoto: null as File | null,

        // 2. Contact Details
        businessEmail: '',
        primaryPhone: '',
        secondaryPhone: '', // WhatsApp
        website: '',

        // 3. Business Information
        industry: '',
        businessType: '',
        yearsInBusiness: '',
        companySize: '',

        // 4. B2B Interest Areas
        interestAreas: [] as string[],
        interestAreasOther: '',

        // 5. Investor Verification
        businessRegistrationNumber: '',
        portfolio: null as File | null,
        invitationCode: '',

        // 6. Event Participation Preferences
        eventPreferences: [] as string[],

        // 7. Additional Information
        professionalBio: '',
        lookingFor: '',
        keyMarkets: '',

        // 8. Agreement
        termsAccepted: false,
        privacyAccepted: false,
        shareProfileConsent: false,
        signature: '',
    });

    const { startUpload: uploadPhoto } = useUploadThing('professionalPhoto');
    const { startUpload: uploadPortfolio } = useUploadThing('membershipPortfolio');

    useEffect(() => {
        const calculateProgress = () => {
            const requiredFields = [
                formData.fullName, formData.jobTitle, formData.companyName, formData.country,
                formData.businessEmail, formData.primaryPhone, formData.industry, formData.businessType,
                formData.termsAccepted, formData.privacyAccepted, formData.signature
            ];
            const filledRequired = requiredFields.filter(field => {
                return field !== undefined && field !== null && field !== '';
            }).length;
            const progress = (filledRequired / requiredFields.length) * 100;
            setCompletedPercentage(Math.round(progress));
        };
        calculateProgress();
    }, [formData]);

    // Email validation function
    const validateEmail = (email: string): boolean => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        
        // Clear field error when user starts typing
        if (fieldErrors[name]) {
            setFieldErrors(prev => ({ ...prev, [name]: '' }));
        }
        
        // Validate email on blur
        if (name === 'businessEmail' && value) {
            if (!validateEmail(value)) {
                setFieldErrors(prev => ({ ...prev, businessEmail: 'Please enter a valid email address' }));
            }
        }
    };

    const handleCheckboxChange = (name: string, value: boolean) => {
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleMultiSelectChange = (field: string, value: string) => {
        setFormData(prev => {
            const current = (prev as any)[field] as string[];
            if (current.includes(value)) {
                return { ...prev, [field]: current.filter(v => v !== value) };
            }
            return { ...prev, [field]: [...current, value] };
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isSubmitting) return;

        setIsSubmitting(true);
        setFormError(null);
        try {
            // 1. Upload files
            let photoUrl = '';
            if (formData.professionalPhoto) {
                const res = await uploadPhoto([formData.professionalPhoto]);
                if (res && res[0]) {
                    photoUrl = res[0].ufsUrl || res[0].url;
                }
            }

            let portfolioUrl = '';
            if (formData.portfolio) {
                const res = await uploadPortfolio([formData.portfolio]);
                if (res && res[0]) {
                    portfolioUrl = res[0].ufsUrl || res[0].url;
                }
            }

            // 2. Prepare FormData
            const submission = new FormData();
            submission.append('professionalPhoto', photoUrl);
            submission.append('companyName', formData.companyName);
            submission.append('fullName', formData.fullName);
            submission.append('contactName', formData.fullName); // legacy support
            submission.append('jobTitle', formData.jobTitle);
            submission.append('email', formData.businessEmail);
            submission.append('phone', formData.primaryPhone);
            submission.append('secondaryPhone', formData.secondaryPhone || '');
            submission.append('website', formData.website || '');
            submission.append('country', formData.country);
            submission.append('nationality', formData.nationality || '');
            submission.append('businessType', formData.businessType);
            submission.append('industry', formData.industry);
            submission.append('yearsInBusiness', formData.yearsInBusiness);
            submission.append('companySize', formData.companySize);
            submission.append('businessRegistrationNumber', formData.businessRegistrationNumber || '');
            submission.append('portfolio', portfolioUrl);
            submission.append('bio', formData.professionalBio || '');
            submission.append('lookingFor', formData.lookingFor || '');
            submission.append('keyMarkets', formData.keyMarkets || '');
            submission.append('invitationCode', formData.invitationCode || '');
            submission.append('directoryConsent', String(formData.shareProfileConsent));
            submission.append('agreementSignature', formData.signature);
            submission.append('agreementDate', new Date().toISOString());
            submission.append('tier', 'VIP');
            submission.append('status', 'pending');
            submission.append('interestAreasOther', formData.interestAreasOther || '');

            formData.interestAreas.forEach(area => submission.append('interestAreas', area));
            formData.eventPreferences.forEach(pref => submission.append('eventPreferences', pref));

            // Debug: Log the form data being submitted
            console.log('Submitting form data:', Object.fromEntries(submission.entries()));

            const result = await applyMembershipAction(submission);

            if (result.success) {
                // Use the generated application ID from server
                setApplicationId(result.id || 'APP-' + Date.now().toString(36).substring(2, 10).toUpperCase());
                setIsModalOpen(true);
            } else {
                // Handle validation errors
                if (result.errors) {
                    const fieldErrors = result.errors.fieldErrors || {};
                    const firstError = Object.values(fieldErrors).flat()[0];
                    setFormError(firstError || result.message || 'Failed to submit application.');
                } else {
                    setFormError(result.message || 'Failed to submit application.');
                }
            }
        } catch (error) {
            console.error('Submission error:', error);
            setFormError('An unexpected error occurred. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const nextStep = () => {
        // Validation per step
        if (currentStep === 1) {
            if (!formData.fullName || !formData.jobTitle || !formData.companyName || !formData.country) {
                setFormError('Please fill in all required fields.');
                return;
            }
        } else if (currentStep === 2) {
            if (!formData.businessEmail || !formData.primaryPhone) {
                setFormError('Please fill in required contact details.');
                return;
            }
            if (!validateEmail(formData.businessEmail)) {
                setFieldErrors(prev => ({ ...prev, businessEmail: 'Please enter a valid email address' }));
                setFormError('Please correct the email address format.');
                return;
            }
        } else if (currentStep === 3) {
            if (!formData.industry || !formData.businessType) {
                setFormError('Please select your industry and business type.');
                return;
            }
        }

        setFormError(null);
        setCurrentStep(prev => Math.min(prev + 1, 8));
        
        // Smooth scroll to form start for better UX
        setTimeout(() => {
            const formElement = document.getElementById('membership-form');
            if (formElement) {
                formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
                // Fallback to top of page if form element not found
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }, 200); // Increased timeout for better reliability
    };

    const prevStep = () => {
        setCurrentStep(prev => Math.max(prev - 1, 1));
        
        // Smooth scroll to form start for better UX
        setTimeout(() => {
            const formElement = document.getElementById('membership-form');
            if (formElement) {
                formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
                // Fallback to top of page if form element not found
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }, 200); // Increased timeout for better reliability
    };

    const heroContent = sections['hero'];

    return (
        <main className="w-full min-h-screen bg-white pb-20">
            <MembershipHero
                title="Investors"
                description={heroContent?.description}
                heroContent={heroContent}
            />

            <div id="membership-form" className="relative -mt-10 z-30">
                <FormProgress
                    currentStep={currentStep}
                    totalSteps={8}
                    completedPercentage={completedPercentage}
                />

                <div className="max-w-4xl mx-auto px-4 md:px-6 py-12 md:py-20">
                    {formError && (
                        <div className="mb-8 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-center text-sm font-medium animate-pulse">
                            {formError}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-8 min-h-[400px]">
                        <AnimatePresence mode="wait" initial={false}>
                            {currentStep === 1 && (
                                <FormSection
                                    key="step1"
                                    title="Personal Information"
                                    description="Basic details about you and your role"
                                    icon={User}
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                        <FormField
                                            label="Full Name"
                                            name="fullName"
                                            required
                                            placeholder="Enter your full name"
                                            value={formData.fullName}
                                            onChange={handleInputChange}
                                        />
                                        <FormField
                                            label="Job Title"
                                            name="jobTitle"
                                            required
                                            placeholder="Your current position"
                                            value={formData.jobTitle}
                                            onChange={handleInputChange}
                                        />
                                        <FormField
                                            label="Company Name"
                                            name="companyName"
                                            required
                                            placeholder="Your company name"
                                            value={formData.companyName}
                                            onChange={handleInputChange}
                                        />
                                        <ModernSelect
                                            label="Country of Residence"
                                            name="country"
                                            options={WORLD_COUNTRIES}
                                            required
                                            value={formData.country}
                                            onChange={(value) => setFormData(prev => ({ ...prev, country: value }))}
                                        />
                                        <FormField
                                            label="Nationality"
                                            name="nationality"
                                            placeholder="Your nationality (optional)"
                                            value={formData.nationality}
                                            onChange={handleInputChange}
                                        />
                                        <FileUpload
                                            label="Professional Photo"
                                            name="professionalPhoto"
                                            accept="image/*"
                                            value={formData.professionalPhoto}
                                            onChange={(file) => setFormData(prev => ({ ...prev, professionalPhoto: file }))}
                                        />
                                    </div>
                                </FormSection>
                            )}

                            {currentStep === 2 && (
                                <FormSection
                                    key="step2"
                                    title="Contact Details"
                                    description="How we and other members can reach you"
                                    icon={FileText}
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                        <FormField
                                            label="Business Email"
                                            name="businessEmail"
                                            type="email"
                                            required
                                            placeholder="your@company.com"
                                            value={formData.businessEmail}
                                            onChange={handleInputChange}
                                            error={fieldErrors.businessEmail}
                                        />
                                        <FormField
                                            label="Phone Number (Primary)"
                                            name="primaryPhone"
                                            type="tel"
                                            required
                                            placeholder="+1 (555) 000-0000"
                                            value={formData.primaryPhone}
                                            onChange={handleInputChange}
                                        />
                                        <FormField
                                            label="WhatsApp / Secondary Phone"
                                            name="secondaryPhone"
                                            type="tel"
                                            placeholder="+1 (555) 000-0000 (optional)"
                                            value={formData.secondaryPhone}
                                            onChange={handleInputChange}
                                        />
                                        <FormField
                                            label="Website or LinkedIn Profile"
                                            name="website"
                                            placeholder="https://linkedin.com/in/yourprofile"
                                            value={formData.website}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </FormSection>
                            )}

                            {currentStep === 3 && (
                                <FormSection
                                    key="step3"
                                    title="Business Information"
                                    description="Help us match you with the right partners"
                                    icon={Building}
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                        <ModernSelect
                                            label="Industry / Sector"
                                            name="industry"
                                            options={industries}
                                            required
                                            value={formData.industry}
                                            onChange={(value) => setFormData(prev => ({ ...prev, industry: value }))}
                                        />
                                        <ModernSelect
                                            label="Type of Business"
                                            name="businessType"
                                            options={businessTypes}
                                            required
                                            value={formData.businessType}
                                            onChange={(value) => setFormData(prev => ({ ...prev, businessType: value }))}
                                        />
                                        <ModernSelect
                                            label="Years in Business"
                                            name="yearsInBusiness"
                                            options={yearsInBusinessOptions}
                                            value={formData.yearsInBusiness}
                                            onChange={(value) => setFormData(prev => ({ ...prev, yearsInBusiness: value }))}
                                        />
                                        <ModernSelect
                                            label="Company Size"
                                            name="companySize"
                                            options={companySizes}
                                            value={formData.companySize}
                                            onChange={(value) => setFormData(prev => ({ ...prev, companySize: value }))}
                                        />
                                    </div>
                                </FormSection>
                            )}

                            {currentStep === 4 && (
                                <FormSection
                                    key="step4"
                                    title="B2B Interest Areas"
                                    description="Select what you are looking for from the platform"
                                    icon={Target}
                                >
                                    <div className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {interestAreas.map(area => (
                                                <Checkbox
                                                    key={area}
                                                    label={area}
                                                    name="interestAreas"
                                                    checked={formData.interestAreas.includes(area)}
                                                    onChange={() => handleMultiSelectChange('interestAreas', area)}
                                                />
                                            ))}
                                        </div>
                                        <div className="pt-4">
                                            <FormField
                                                label="Other Interests"
                                                name="interestAreasOther"
                                                placeholder="Write any other interests here..."
                                                value={formData.interestAreasOther}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    </div>
                                </FormSection>
                            )}

                            {currentStep === 5 && (
                                <FormSection
                                    key="step5"
                                    title="Investor Verification"
                                    description="Verification details for high-level investor"
                                    icon={CheckCircle}
                                >
                                    <div className="grid grid-cols-1 gap-6">
                                        <FormField
                                            label="Business Registration Number"
                                            name="businessRegistrationNumber"
                                            placeholder="Enter your registration number"
                                            value={formData.businessRegistrationNumber}
                                            onChange={handleInputChange}
                                        />
                                        <FileUpload
                                            label="Company Profile or Portfolio Upload (PDF)"
                                            name="portfolio"
                                            accept=".pdf"
                                            value={formData.portfolio}
                                            onChange={(file) => setFormData(prev => ({ ...prev, portfolio: file }))}
                                        />
                                        <FormField
                                            label="Reference / Invitation Code"
                                            name="invitationCode"
                                            placeholder="Enter code (if applicable)"
                                            value={formData.invitationCode}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </FormSection>
                            )}

                            {currentStep === 6 && (
                                <FormSection
                                    key="step6"
                                    title="Event Participation Preferences"
                                    description="Which event activities are you interested in?"
                                    icon={Target}
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {eventPreferences.map(pref => (
                                            <Checkbox
                                                key={pref}
                                                label={pref}
                                                name="eventPreferences"
                                                checked={formData.eventPreferences.includes(pref)}
                                                onChange={() => handleMultiSelectChange('eventPreferences', pref)}
                                            />
                                        ))}
                                    </div>
                                </FormSection>
                            )}

                            {currentStep === 7 && (
                                <FormSection
                                    key="step7"
                                    title="Additional Information"
                                    description="Give us more context to better help you"
                                    icon={FileText}
                                >
                                    <div className="space-y-6">
                                        <FormField
                                            label="Short Professional Bio (2–3 sentences)"
                                            name="professionalBio"
                                            type="textarea"
                                            placeholder="Write a brief professional summary..."
                                            value={formData.professionalBio}
                                            onChange={handleInputChange}
                                        />
                                        <FormField
                                            label="What are you looking for at the event?"
                                            name="lookingFor"
                                            type="textarea"
                                            placeholder="Specific goals or requirements..."
                                            value={formData.lookingFor}
                                            onChange={handleInputChange}
                                        />
                                        <FormField
                                            label="Key markets or countries of interest"
                                            name="keyMarkets"
                                            placeholder="e.g. Ethiopia, UAE, Germany"
                                            value={formData.keyMarkets}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </FormSection>
                            )}

                            {currentStep === 8 && (
                                <FormSection
                                    key="step8"
                                    title="Agreement & Confirmation"
                                    description="Review and sign your application"
                                    icon={CheckCircle}
                                >
                                    <div className="space-y-8">
                                        <div className="bg-[#0F6F73]/10 p-6 rounded-xl border border-[#0F6F73]/20 flex flex-col gap-4">
                                            <Checkbox
                                                label={<>I accept the <a href="/terms-of-service" className="text-brand-orange-500 hover:underline">Terms of Service</a></>}
                                                name="termsAccepted"
                                                checked={formData.termsAccepted}
                                                onChange={(val) => handleCheckboxChange('termsAccepted', val)}
                                                required
                                            />
                                            <Checkbox
                                                label={<>I accept the <a href="/privacy" className="text-brand-orange-500 hover:underline">Privacy Policy</a></>}
                                                name="privacyAccepted"
                                                checked={formData.privacyAccepted}
                                                onChange={(val) => handleCheckboxChange('privacyAccepted', val)}
                                                required
                                            />
                                            <Checkbox
                                                label="I consent to share my profile with other members directory"
                                                name="shareProfileConsent"
                                                checked={formData.shareProfileConsent}
                                                onChange={(val) => handleCheckboxChange('shareProfileConsent', val)}
                                            />
                                        </div>

                                        <div className="space-y-4">
                                            <FormField
                                                label="Signature / Digital Confirmation"
                                                name="signature"
                                                required
                                                placeholder="Type your full name to sign"
                                                value={formData.signature}
                                                onChange={handleInputChange}
                                            />
                                            <p className="text-[10px] text-[#0F6F73]/60 italic">
                                                By typing your name, you are providing a digital signature equivalent to a handwritten one.
                                            </p>
                                        </div>
                                    </div>
                                </FormSection>
                            )}
                        </AnimatePresence>

                        {/* Navigation Buttons */}
                        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 gap-4">
                            <button
                                type="button"
                                onClick={prevStep}
                                disabled={currentStep === 1 || isSubmitting}
                                className={cn(
                                    "flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 order-2 sm:order-1",
                                    currentStep === 1
                                        ? "opacity-0 pointer-events-none"
                                        : "bg-white text-[#0F6F73] border border-[#0F6F73]/20 hover:bg-[#0F6F73]/10 w-full sm:w-auto"
                                )}
                            >
                                <ChevronLeft className="w-5 h-5" />
                                Previous
                            </button>

                            {currentStep < 8 ? (
                                <button
                                    type="button"
                                    onClick={nextStep}
                                    className="flex items-center gap-2 bg-brand-orange-500 text-white px-8 py-3 rounded-xl font-medium hover:bg-brand-orange-600 transition-all duration-300 shadow-orange order-1 sm:order-2 w-full sm:w-auto justify-center"
                                >
                                    Next Step
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            ) : (
                                <ShinyButton
                                    type="submit"
                                    disabled={isSubmitting || !formData.termsAccepted || !formData.privacyAccepted || !formData.signature}
                                    className="px-10 py-3 text-lg order-1 sm:order-2 w-full sm:w-auto"
                                >
                                    {isSubmitting ? 'Submitting...' : 'Submit Application'}
                                </ShinyButton>
                            )}
                        </div>
                    </form>
                </div>
            </div>

            <ThankYouModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    window.location.href = '/';
                }}
                applicationId={applicationId}
                formData={formData}
            />
        </main>
    );
};

export default MembershipClient;
