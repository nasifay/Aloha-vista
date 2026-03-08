import React from 'react';
import { User, Building, Target, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface FormProgressProps {
    currentStep: number;
    totalSteps: number;
    completedPercentage: number;
}

const FormProgress = ({ currentStep, totalSteps, completedPercentage }: FormProgressProps) => {
    const steps = [
        { id: 1, name: 'Personal Info', icon: User },
        { id: 2, name: 'Business Details', icon: Building },
        { id: 3, name: 'Interests', icon: Target },
        { id: 4, name: 'Agreement', icon: FileText },
    ];

    return (
        <div className="sticky top-20 z-40 bg-white border-b border-brand-navy-200 shadow-[0_2px_8px_rgba(0,0,0,0.1)]">
            <div className="max-w-4xl mx-auto px-4 py-2 md:py-3">
                {/* Progress Bar Label and Percentage */}
                <div className="mb-3">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-brand-navy-700">
                            Application Progress
                        </span>
                        <motion.span
                            key={completedPercentage}
                            className="text-sm font-bold text-brand-orange-500"
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            {completedPercentage}%
                        </motion.span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                        <motion.div
                            className="bg-gradient-to-r from-brand-navy-500 to-brand-orange-500 h-1.5 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${completedPercentage}%` }}
                            transition={{ duration: 0.5, ease: "easeInOut" }}
                        />
                    </div>
                </div>

                {/* Step Indicators */}
                <div className="flex justify-between gap-2 md:gap-4">
                    {steps.map((step, index) => {
                        const isCompleted = currentStep > step.id;
                        const isActive = currentStep === step.id;

                        return (
                            <div
                                key={step.id}
                                className="flex flex-col items-center flex-1 transition-all duration-300"
                            >
                                <motion.div
                                    className={cn(
                                        "w-8 h-8 rounded-full flex items-center justify-center mb-1.5 transition-all duration-300",
                                        isCompleted
                                            ? "bg-brand-navy-500 text-white shadow-[0_2px_8px_rgba(30,58,138,0.2)]"
                                            : isActive
                                                ? "bg-brand-orange-500 text-white shadow-[0_4px_12px_rgba(244,141,96,0.3)]"
                                                : "bg-gray-200 text-gray-400"
                                    )}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <step.icon className="w-4 h-4" strokeWidth={2} />
                                </motion.div>
                                <span
                                    className={cn(
                                        "text-[9px] md:text-[10px] font-medium hidden md:block text-center max-w-14 transition-colors duration-300",
                                        isCompleted ? "text-brand-navy-500" : isActive ? "text-brand-orange-500" : "text-gray-400"
                                    )}
                                >
                                    {step.name}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default FormProgress;
