import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Printer, Download } from 'lucide-react';
import { generateApplicationPDF } from '@/utils/generateApplicationPDF';

interface ThankYouModalProps {
    isOpen: boolean;
    onClose: () => void;
    applicationId?: string;
    formData?: any; // Form data to display in print view
}

const ThankYouModal = ({ isOpen, onClose, applicationId, formData }: ThankYouModalProps) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    {/* Modal Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                        onClick={onClose}
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        transition={{
                            duration: 0.3,
                            ease: [0.68, -0.55, 0.265, 1.55]
                        }}
                        className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 relative z-10 shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1)] no-print"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Success Icon Container */}
                        <motion.div
                            className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                        >
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.4, duration: 0.5 }}
                            >
                                <CheckCircle className="w-8 h-8 text-green-600" />
                            </motion.div>
                        </motion.div>

                        {/* Modal Content */}
                        <motion.div
                            className="text-center"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.4 }}
                        >
                            <h2 className="text-2xl font-bold text-brand-navy-900 mb-4 leading-tight">
                                Investor Application Submitted Successfully!
                            </h2>
                            <p className="text-base text-brand-navy-700 leading-relaxed mb-6">
                                Your investor application has been successfully submitted.
                                We'll review your application and get back to you within 3-5 business days.
                            </p>

                            {/* Application Info */}
                            {applicationId && (
                                <motion.div
                                    className="bg-brand-navy-50 rounded-lg p-4 mb-6"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.5, duration: 0.3 }}
                                >
                                    <p className="text-sm text-brand-navy-600 leading-relaxed">
                                        Application ID: <span className="font-mono font-bold text-brand-navy-900">#{applicationId}</span>
                                    </p>
                                    <p className="text-sm text-brand-navy-600 mt-1">
                                        Submitted: {new Date().toLocaleDateString()}
                                    </p>
                                </motion.div>
                            )}

                            {/* Action Buttons */}
                            <motion.div
                                className="space-y-3"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4, duration: 0.4 }}
                            >
                                <button
                                    onClick={onClose}
                                    className="w-full bg-brand-orange-500 text-white py-3 rounded-lg font-medium hover:bg-brand-orange-600 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
                                >
                                    Continue to Homepage
                                </button>
                                <button
                                    onClick={() => {
                                        if (formData) {
                                            generateApplicationPDF(formData, applicationId);
                                        }
                                    }}
                                    className="w-full bg-white text-brand-navy-600 border border-brand-navy-200 py-3 rounded-lg font-medium hover:bg-brand-navy-50 transition-all duration-200 flex items-center justify-center gap-2 transform hover:scale-[1.02] active:scale-[0.98]"
                                >
                                    <Download className="w-4 h-4" />
                                    Download Confirmation PDF
                                </button>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default ThankYouModal;
