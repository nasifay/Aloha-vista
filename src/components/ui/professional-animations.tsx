"use client";

import { motion, HTMLMotionProps, Variants } from 'framer-motion';
import { cn } from '@/lib/utils';

interface AnimationProps extends HTMLMotionProps<'div'> {
    children: React.ReactNode;
    delay?: number;
    duration?: number;
}

const fadeVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
};

export const FadeIn = ({ children, delay = 0, duration = 0.5, className, ...props }: AnimationProps) => (
    <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeVariants}
        transition={{ duration, delay, ease: 'easeOut' }}
        className={cn(className)}
        {...props}
    >
        {children}
    </motion.div>
);

const slideUpVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
};

export const SlideUp = ({ children, delay = 0, duration = 0.6, className, ...props }: AnimationProps) => (
    <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={slideUpVariants}
        transition={{ duration, delay, ease: 'easeOut' }}
        className={cn(className)}
        {...props}
    >
        {children}
    </motion.div>
);

const scaleInVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 },
};

export const ScaleIn = ({ children, delay = 0, duration = 0.5, className, ...props }: AnimationProps) => (
    <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={scaleInVariants}
        transition={{ duration, delay, ease: 'easeOut' }}
        className={cn(className)}
        {...props}
    >
        {children}
    </motion.div>
);

export const Reveal = ({ children, delay = 0, duration = 0.8, className, ...props }: AnimationProps) => (
    <div className={cn("relative overflow-hidden", className)}>
        <motion.div
            initial={{ y: "100%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
            {...props}
        >
            {children}
        </motion.div>
    </div>
);
