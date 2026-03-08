import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

interface ContactSuccessModalProps {
    isOpen: boolean;
    onClose: () => void;
    formData: {
        email: string;
    };
}

const ContactSuccessModal = ({ isOpen, onClose, formData }: ContactSuccessModalProps) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        transition={{ type: "spring", damping: 20 }}
                        className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Success Icon */}
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle className="w-8 h-8 text-green-600" />
                        </div>

                        {/* Content */}
                        <div className="text-center">
                            <h2 className="text-2xl font-bold text-brand-navy-900 mb-4">
                                Message Sent Successfully!
                            </h2>
                            <p className="text-brand-navy-700 mb-6 font-medium">
                                Thank you for reaching out! We've received your message and will get back to you within 24-48 hours.
                            </p>

                            <div className="bg-brand-navy-50 p-4 rounded-lg mb-6">
                                <p className="text-sm text-brand-navy-600">
                                    Reference ID: <span className="font-mono font-bold">#{Math.random().toString(36).substring(2, 11).toUpperCase()}</span>
                                </p>
                                <p className="text-sm text-brand-navy-600 mt-1">
                                    Confirmation sent to: <span className="font-semibold text-brand-navy-800">{formData.email}</span>
                                </p>
                            </div>

                            <div className="space-y-3">
                                <button
                                    onClick={onClose}
                                    className="w-full bg-brand-orange-500 text-white py-3 rounded-lg font-bold hover:bg-brand-orange-600 transition-colors duration-300"
                                >
                                    Continue Browsing
                                </button>
                                <button
                                    onClick={() => window.location.href = '/events'}
                                    className="w-full bg-white text-brand-navy-600 border border-brand-navy-200 py-3 rounded-lg font-bold hover:bg-brand-navy-50 transition-colors duration-300"
                                >
                                    View Upcoming Events
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ContactSuccessModal;
