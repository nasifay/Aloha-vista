'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import GlassPanel from '@/components/ui/GlassPanel';
import ShinyButton from '@/components/ui/ShinyButton';
import { registerForEventAction } from '@/app/(client)/events/actions';

interface RegistrationModalProps {
    isOpen: boolean;
    onClose: () => void;
    event: {
        id: string | number;
        title: string;
    } | null;
}

const RegistrationModal = ({ isOpen, onClose, event }: RegistrationModalProps) => {
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!event) return;

        setStatus('loading');
        const formData = new FormData(e.currentTarget);
        formData.append('eventId', event.id.toString());

        const result = await registerForEventAction(formData);

        if (result.success) {
            setStatus('success');
            setTimeout(() => {
                onClose();
                setStatus('idle');
            }, 3000);
        } else {
            setStatus('error');
            setErrorMessage(result.error || 'Something went wrong');
            setTimeout(() => setStatus('idle'), 3000);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-[#04f3fc]/20 backdrop-blur-sm"
                        onClick={onClose}
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-lg z-10"
                    >
                        <GlassPanel variant="light" accented className="p-8 md:p-10 shadow-3xl">
                            <button
                                onClick={onClose}
                                className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 transition-colors"
                            >
                                <X className="w-5 h-5 text-slate-400" />
                            </button>

                            {status === 'success' ? (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-center py-10"
                                >
                                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle2 className="w-10 h-10 text-green-500" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-[#04f3fc] mb-2">Registration Confirmed!</h3>
                                    <p className="text-slate-500">You're all set for <strong>{event?.title}</strong>. We've sent the details to your email.</p>
                                </motion.div>
                            ) : (
                                <>
                                    <div className="flex items-center gap-3 mb-8">
                                        <div className="w-10 h-10 rounded-xl bg-[#f48d60]/10 flex items-center justify-center">
                                            <Sparkles className="w-5 h-5 text-[#f48d60]" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-[#04f3fc]">Event Registration</h3>
                                            <p className="text-sm text-slate-500 truncate max-w-[280px]">{event?.title}</p>
                                        </div>
                                    </div>

                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Full Name</label>
                                            <input
                                                required
                                                name="name"
                                                type="text"
                                                placeholder="John Doe"
                                                className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:bg-white focus:border-[#f48d60]/50 outline-none transition-all"
                                            />
                                        </div>

                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Email Address</label>
                                            <input
                                                required
                                                name="email"
                                                type="email"
                                                placeholder="john@example.com"
                                                className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:bg-white focus:border-[#f48d60]/50 outline-none transition-all"
                                            />
                                        </div>

                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Organization</label>
                                            <input
                                                required
                                                name="organization"
                                                type="text"
                                                placeholder="Company Name"
                                                className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:bg-white focus:border-[#f48d60]/50 outline-none transition-all"
                                            />
                                        </div>

                                        {status === 'error' && (
                                            <p className="text-xs font-medium text-red-500 text-center">{errorMessage}</p>
                                        )}

                                        <div className="pt-4">
                                            <ShinyButton
                                                type="submit"
                                                disabled={status === 'loading'}
                                                className="w-full py-4 text-base"
                                            >
                                                {status === 'loading' ? (
                                                    <span className="flex items-center justify-center gap-2">
                                                        <Loader2 className="w-4 h-4 animate-spin" />
                                                        Processing...
                                                    </span>
                                                ) : (
                                                    'Complete Registration'
                                                )}
                                            </ShinyButton>
                                        </div>
                                        <p className="text-center text-[10px] text-slate-400 uppercase tracking-widest">
                                            Secure & Private Registration
                                        </p>
                                    </form>
                                </>
                            )}
                        </GlassPanel>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default RegistrationModal;
