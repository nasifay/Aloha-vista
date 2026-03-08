'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ShinyButton from '@/components/ui/ShinyButton';
import Link from 'next/link';
import Image from 'next/image';
import {
    MapPin,
    Mail,
    Phone,
    MessageSquare,
    Clock,
    CheckCircle,
    Calendar,
    Users,
    Handshake,
    HelpCircle
} from 'lucide-react';
import type { SectionContent } from '@/lib/page-content-schema';
import { cn } from '@/lib/utils';
import ContactInfoCard from '@/components/contact/ContactInfoCard';
import ContactSuccessModal from '@/components/contact/ContactSuccessModal';

import { submitContactForm } from './actions';

interface ContactClientProps {
    sections: Record<string, SectionContent>;
}

const ContactClient = ({ sections }: ContactClientProps) => {
    const heroContent = sections['hero'];
    const infoContent = sections['contact-info'];
    const ctaContent = sections['cta'];
    
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        subject: '',
        message: '',
        membershipInterest: false,
        eventInquiry: false,
        partnershipInquiry: false,
        priority: 'normal'
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    const contactReasons = [
        { value: 'event', label: 'Event Information', icon: <Calendar className="w-4 h-4" /> },
        { value: 'membership', label: 'Membership Inquiry', icon: <Users className="w-4 h-4" /> },
        { value: 'partnership', label: 'Partnership Opportunity', icon: <Handshake className="w-4 h-4" /> },
        { value: 'general', label: 'General Question', icon: <MessageSquare className="w-4 h-4" /> },
        { value: 'support', label: 'Support Request', icon: <HelpCircle className="w-4 h-4" /> },
    ];

    const priorityLevels = [
        { value: 'low', label: 'Low', color: 'green' },
        { value: 'normal', label: 'Normal', color: 'blue' },
        { value: 'high', label: 'High', color: 'orange' },
        { value: 'urgent', label: 'Urgent', color: 'red' },
    ];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitError(null);

        try {
            const result = await submitContactForm(formData);

            if (result.success) {
                setIsSuccessModalOpen(true);
                // Optional: reset form
                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    company: '',
                    subject: '',
                    message: '',
                    membershipInterest: false,
                    eventInquiry: false,
                    partnershipInquiry: false,
                    priority: 'normal'
                });
            } else {
                setSubmitError(result.message);
            }
        } catch (err) {
            setSubmitError('Failed to submit form. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleInputChange = (field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <main className="w-full min-h-screen bg-white relative">
            {/* Hero Section */}
            <section className="relative min-h-[80vh] w-full flex items-center justify-center pt-28 md:pt-32 overflow-hidden">
                {/* Use CMS image if available, otherwise fallback to default */}
                {heroContent?.imageUrl ? (
                    <Image
                        src={heroContent.imageUrl}
                        alt={heroContent.imageAlt || 'Contact us background'}
                        fill
                        priority
                        className="object-cover object-center"
                    />
                ) : (
                    <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        className="absolute inset-0 w-full h-full object-cover -z-10"
                    >
                        <source src="/videos/about-hero-video.mp4" type="video/mp4" />
                    </video>
                )}

                {/* Video Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#0F6F73]/80 via-[#0F6F73]/60 to-[#0F6F73]/95" />

                {/* Content */}
                <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-20 pb-20 lg:pb-32">
                    <motion.div
                        className="flex flex-col gap-8 text-center max-w-4xl mx-auto"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <motion.div
                            className="inline-flex items-center gap-4 justify-center mb-4"
                            variants={itemVariants}
                        >
                            <div className="w-14 h-14 bg-brand-orange-500/20 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/20">
                                <MessageSquare className="w-7 h-7 text-brand-orange-400" />
                            </div>
                            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight">
                                Get in <span className="text-brand-orange-400">Touch</span>
                            </h1>
                        </motion.div>

                        <motion.p
                            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed"
                            variants={itemVariants}
                        >
                            {heroContent?.description ?? 'Have questions about our networking events, membership program, or partnership opportunities? Our team is here to help you connect with the right people and resources for your business growth.'}
                        </motion.p>

                    </motion.div>
                </div>

                {/* Floating Elements */}
                <div className="absolute top-40 left-10 w-32 h-32 bg-brand-orange-400/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-40 right-10 w-48 h-48 bg-[#0F6F73]/20 rounded-full blur-3xl animate-pulse delay-1000" />
            </section>

            {/* Contact Form Section */}
            <section id="contact-form" className="relative w-full py-32 bg-gradient-to-br from-[#0F6F73]/10 to-white overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#0F6F73] to-transparent opacity-10" />

                <div className="max-w-7xl mx-auto px-6 lg:px-20 relative z-10">
                    <motion.div
                        className="text-center mb-20"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-[#0F6F73] mb-6">
                            Contact <span className="text-brand-orange-400">Our Team</span>
                        </h2>
                        <p className="text-xl text-[#0F6F73] max-w-3xl mx-auto font-medium">
                            Reach out to us for event inquiries, membership information, or partnership opportunities.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
                        {/* Contact Form Card */}
                        <motion.div
                            className="lg:col-span-2"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <div className="bg-white/80 backdrop-blur-xl border border-[#0F6F73]/20 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange-400/5 rounded-full blur-3xl -mr-32 -mt-32 transition-transform duration-1000 group-hover:scale-110" />

                                <div className="relative z-10">
                                    <div className="flex items-center gap-4 mb-10">
                                        <div className="w-12 h-12 bg-brand-orange-100 rounded-xl flex items-center justify-center">
                                            <Mail className="w-6 h-6 text-brand-orange-600" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-[#0F6F73]">
                                            Send us a <span className="text-brand-orange-400">Message</span>
                                        </h3>
                                    </div>

                                    <form onSubmit={handleSubmit} className="space-y-8">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-[#0F6F73] uppercase tracking-wider ml-1">
                                                    Full Name <span className="text-brand-orange-500">*</span>
                                                </label>
                                                <input
                                                    type="text"
                                                    value={formData.name}
                                                    onChange={(e) => handleInputChange('name', e.target.value)}
                                                    className="w-full px-5 py-4 bg-[#0F6F73]/10 border border-[#0F6F73]/20 rounded-xl focus:ring-2 focus:ring-brand-orange-500 focus:bg-white outline-none transition-all font-medium"
                                                    placeholder="Sarah Johnson"
                                                    required
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-[#0F6F73] uppercase tracking-wider ml-1">
                                                    Email Address <span className="text-brand-orange-500">*</span>
                                                </label>
                                                <input
                                                    type="email"
                                                    value={formData.email}
                                                    onChange={(e) => handleInputChange('email', e.target.value)}
                                                    className="w-full px-5 py-4 bg-[#0F6F73]/10 border border-[#0F6F73]/20 rounded-xl focus:ring-2 focus:ring-brand-orange-500 focus:bg-white outline-none transition-all font-medium"
                                                    placeholder="sarah@company.com"
                                                    required
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-[#0F6F73] uppercase tracking-wider ml-1">
                                                    Phone Number
                                                </label>
                                                <input
                                                    type="tel"
                                                    value={formData.phone}
                                                    onChange={(e) => handleInputChange('phone', e.target.value)}
                                                    className="w-full px-5 py-4 bg-[#0F6F73]/10 border border-[#0F6F73]/20 rounded-xl focus:ring-2 focus:ring-brand-orange-500 focus:bg-white outline-none transition-all font-medium"
                                                    placeholder="+251 911 123 456"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-[#0F6F73] uppercase tracking-wider ml-1">
                                                    Company
                                                </label>
                                                <input
                                                    type="text"
                                                    value={formData.company}
                                                    onChange={(e) => handleInputChange('company', e.target.value)}
                                                    className="w-full px-5 py-4 bg-[#0F6F73]/10 border border-[#0F6F73]/20 rounded-xl focus:ring-2 focus:ring-brand-orange-500 focus:bg-white outline-none transition-all font-medium"
                                                    placeholder="Tech Solutions Ltd"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-6">
                                            <div className="relative">
                                                <select
                                                    value={formData.subject}
                                                    onChange={(e) => handleInputChange('subject', e.target.value)}
                                                    className="w-full px-5 py-4 pl-12 bg-white border-2 border-[#0F6F73]/20 rounded-xl focus:ring-2 focus:ring-[#0F6F73]/30 focus:border-[#0F6F73] outline-none transition-all font-medium appearance-none cursor-pointer hover:border-[#0F6F73]/30"
                                                    required
                                                >
                                                    <option value="" className="text-gray-400">Select a reason for contact</option>
                                                    {contactReasons.map(reason => (
                                                        <option key={reason.value} value={reason.value} className="text-gray-700">
                                                            {reason.label}
                                                        </option>
                                                    ))}
                                                </select>
                                                <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                                    <MessageSquare className="w-5 h-5 text-[#0F6F73]" />
                                                </div>
                                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                                    <svg className="w-5 h-5 text-[#0F6F73]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                </div>
                                            </div>

                                            <div className="space-y-4">
                                                <label className="text-sm font-bold text-brand-navy-800 uppercase tracking-wider ml-1 block">
                                                    Priority Level
                                                </label>
                                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                                    {priorityLevels.map(p => (
                                                        <button
                                                            key={p.value}
                                                            type="button"
                                                            onClick={() => handleInputChange('priority', p.value)}
                                                            className={cn(
                                                                "px-4 py-3 rounded-xl border-2 font-bold transition-all text-sm",
                                                                formData.priority === p.value
                                                                    ? "border-brand-orange-500 bg-brand-orange-50 text-brand-orange-600"
                                                                    : "border-brand-navy-50 bg-brand-navy-50/50 text-brand-navy-500 hover:border-brand-navy-200"
                                                            )}
                                                        >
                                                            {p.label}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-brand-navy-800 uppercase tracking-wider ml-1">
                                                Your Message <span className="text-brand-orange-500">*</span>
                                            </label>
                                            <textarea
                                                value={formData.message}
                                                onChange={(e) => handleInputChange('message', e.target.value)}
                                                rows={5}
                                                className="w-full px-5 py-4 bg-brand-navy-50/50 border border-brand-navy-100 rounded-xl focus:ring-2 focus:ring-brand-orange-500 focus:bg-white outline-none transition-all font-medium resize-none"
                                                placeholder="Tell us more about your inquiry..."
                                                required
                                            />
                                        </div>

                                        <div className="flex flex-col gap-4">
                                            <label className="group flex items-center gap-4 cursor-pointer">
                                                <div className={cn(
                                                    "w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all",
                                                    formData.membershipInterest ? "bg-brand-orange-500 border-brand-orange-500" : "border-brand-navy-200 group-hover:border-brand-orange-400"
                                                )}>
                                                    {formData.membershipInterest && <CheckCircle className="w-4 h-4 text-white" />}
                                                </div>
                                                <input
                                                    type="checkbox"
                                                    checked={formData.membershipInterest}
                                                    onChange={(e) => handleInputChange('membershipInterest', e.target.checked)}
                                                    className="sr-only"
                                                />
                                                <span className="text-brand-navy-700 font-medium select-none">Interested in Membership Information</span>
                                            </label>
                                            {/* Other checkboxes can follow same pattern */}
                                        </div>

                                        <ShinyButton
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="w-full py-5 text-lg font-bold"
                                        >
                                            {isSubmitting ? 'Sending Message...' : 'Send Message Now'}
                                        </ShinyButton>
                                    </form>
                                </div>
                            </div>
                        </motion.div>

                        {/* Contact Info Sidebar */}
                        <motion.div
                            className="space-y-6"
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            viewport={{ once: true }}
                        >
                            {/* Dynamic Contact Items from CMS */}
                            {infoContent?.contactItems?.map((item, index) => {
                                const getIcon = (type: string) => {
                                    switch (type?.toLowerCase()) {
                                        case 'email':
                                        case 'mail':
                                            return <Mail />;
                                        case 'phone':
                                        case 'telephone':
                                            return <Phone />;
                                        case 'location':
                                        case 'address':
                                        case 'office':
                                            return <MapPin />;
                                        case 'hours':
                                        case 'time':
                                            return <Clock />;
                                        default:
                                            return <MessageSquare />;
                                    }
                                };

                                return (
                                    <ContactInfoCard
                                        key={index}
                                        icon={getIcon(item.type || '')}
                                        title={item.label || 'Contact Information'}
                                        content={
                                            <div className="space-y-1">
                                                <p className="font-bold whitespace-pre-line">{item.value}</p>
                                                {(item.type === 'phone' || item.type === 'telephone') && (item as any).phoneNumber && (
                                                    <p className="text-sm font-bold">{(item as any).phoneNumber}</p>
                                                )}
                                                {/* {(item.type === 'location' || item.type === 'address' || item.type === 'office') && item.latitude && item.longitude && (
                                                    <div className="mt-2">
                                                        <a
                                                            href={`https://www.google.com/maps?q=${item.latitude},${item.longitude}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="text-sm text-brand-orange-500 hover:text-brand-orange-600 underline flex items-center gap-1"
                                                        >
                                                            <MapPin className="w-3 h-3" />
                                                            View on Google Maps
                                                        </a>
                                                    </div>
                                                )} */}
                                            </div>
                                        }
                                    />
                                );
                            })}

                            {/* Fallback to hardcoded contact info if no CMS data */}
                            {(!infoContent?.contactItems || infoContent.contactItems.length === 0) && (
                                <>
                                    <ContactInfoCard
                                        icon={<MapPin />}
                                        title="Office Location"
                                        content={
                                            <div className="space-y-1">
                                                <p className="font-bold">Addis Ababa, Ethiopia</p>
                                                {/* <p>Nairobi, Kenya • Dubai, UAE</p> */}
                                            </div>
                                        }
                                    />
                                    <ContactInfoCard
                                        icon={<Mail />}
                                        title="Email Support"
                                        content={
                                            <div className="space-y-1">
                                                <p className="font-bold">info@alohavista.com</p>
                                                <p className="text-sm opacity-80">Response within 24 hours</p>
                                            </div>
                                        }
                                    />
                                    <ContactInfoCard
                                        icon={<Phone />}
                                        title="Phone Support"
                                        content={
                                            <div className="space-y-1">
                                                <p className="font-bold">+251 123 4567</p>
                                                <p className="text-sm opacity-80">Mon-Fri, 9am - 6pm EAT</p>
                                            </div>
                                        }
                                    />
                                </>
                            )}

                            {/* Dynamic Map Integration */}
                            {/* infoContent?.contactItems?.some(item => (item.type === 'location' || item.type === 'address' || item.type === 'office') && item.latitude && item.longitude) && (
                                <div className="bg-white/80 backdrop-blur-xl border border-brand-navy-100 rounded-3xl p-6 shadow-xl">
                                    <h4 className="text-lg font-bold text-brand-navy-900 mb-4 flex items-center gap-2">
                                        <MapPin className="w-5 h-5 text-brand-orange-500" />
                                        Find Our Locations
                                    </h4>
                                    <div className="space-y-3">
                                        {infoContent.contactItems
                                            .filter(item => (item.type === 'location' || item.type === 'address' || item.type === 'office') && item.latitude && item.longitude)
                                            .map((item, index) => (
                                                <div key={index} className="aspect-[4/3] bg-brand-navy-50 rounded-2xl overflow-hidden border border-brand-navy-100">
                                                    <iframe
                                                        src={`https://www.google.com/maps?q=${item.latitude},${item.longitude}&z=15&output=embed`}
                                                        className="w-full h-full grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                                                        allowFullScreen
                                                        loading="lazy"
                                                        title={`Map for ${item.label}`}
                                                    />
                                                </div>
                                            ))}
                                    </div>
                                </div>
                            ) */}

                            {/* Fallback Map if no geolocation data */}
                            {/* (!infoContent?.contactItems || !infoContent.contactItems.some(item => item.latitude && item.longitude)) && (
                                <div className="bg-white/80 backdrop-blur-xl border border-brand-navy-100 rounded-3xl p-6 shadow-xl">
                                    <h4 className="text-lg font-bold text-brand-navy-900 mb-4 flex items-center gap-2">
                                        <MapPin className="w-5 h-5 text-brand-orange-500" />
                                        Find Us
                                    </h4>
                                    <div className="aspect-[4/3] bg-brand-navy-50 rounded-2xl overflow-hidden border border-brand-navy-100">
                                        <iframe
                                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126115.11527503794!2d38.704267497265625!3d9.0107934!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85cef5ab402d%3A0x8467b6b037a24c49!2sAddis%20Ababa!5e0!3m2!1sen!2set!4v1700000000000!5m2!1sen!2set"
                                            className="w-full h-full grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                                            allowFullScreen
                                            loading="lazy"
                                        />
                                    </div>
                                </div>
                            ) */}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="relative w-full py-32 bg-[#0F6F73] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#0F6F73] via-[#0d5a5d] to-[#0F6F73]" />

                <div className="section-container relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-4xl mx-auto"
                    >
                        <h2 className="text-3xl md:text-6xl font-bold text-white mb-8">
                            Ready to <span className="text-brand-orange-400">Connect?</span>
                        </h2>
                        <p className="text-xl text-brand-navy-200 mb-12 max-w-2xl mx-auto leading-relaxed">
                            {ctaContent?.description ?? 'Join our network of professionals and discover opportunities that can transform your business. Start your journey to strategic connections today.'}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                            <Link href="/membership" className="w-full sm:w-auto">
                                <ShinyButton className="bg-brand-orange-500 hover:bg-brand-orange-600 text-lg px-12 py-5 w-full">
                                    Join Network
                                </ShinyButton>
                            </Link>
                            <Link
                                href="/events"
                                className="inline-flex items-center justify-center gap-3 bg-white/5 backdrop-blur-md border border-white/20 text-white px-12 py-5 rounded-full font-bold hover:bg-white/10 transition-all w-full sm:w-auto text-lg"
                            >
                                View Events
                                <CheckCircle className="w-5 h-5 text-brand-orange-400" />
                            </Link>
                        </div>

                        {/* Trust Badges */}
                        <div className="mt-16 flex flex-wrap justify-center gap-8 text-white/40 text-sm font-bold uppercase tracking-widest">
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-brand-orange-500" />
                                Professional Network
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-brand-orange-500" />
                                Growth Focused
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-brand-orange-500" />
                                Expert Support
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Success Modal */}
            <ContactSuccessModal
                isOpen={isSuccessModalOpen}
                onClose={() => setIsSuccessModalOpen(false)}
                formData={formData}
            />
        </main>
    );
};

export default ContactClient;
