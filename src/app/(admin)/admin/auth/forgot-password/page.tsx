'use client';

import { motion } from 'framer-motion';
import { zodResolver } from '@hookform/resolvers/zod';
import Image from 'next/image';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useState } from 'react';

import ShinyButton from '@/components/ui/ShinyButton';
import { requestPasswordReset } from '@/app/(admin)/admin/auth/actions';

const forgotPasswordSchema = z.object({
  email: z.string().email('Enter a valid email'),
});

type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

export default function AdminForgotPasswordPage() {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = async (data: ForgotPasswordValues) => {
    setStatusMessage(null);
    setErrorMessage(null);
    try {
      console.log('Forgot password payload:', data);
      const result = await requestPasswordReset(data.email);
      if (result?.delivered === false) {
        setStatusMessage(
          'Email service is unavailable. Check server logs for a reset link.',
        );
      } else {
        setStatusMessage('If the email exists, a reset link has been sent.');
      }
    } catch (error) {
      setErrorMessage('Unable to send reset email. Please try again.');
    }
  };

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center bg-[#020617] relative z-50 overflow-hidden px-6">
      {/* Solid Background and Animated Glows */}
      <div className="absolute inset-0 z-0 bg-white">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
            x: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-brand-primary-500/10 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.05, 0.15, 0.05],
            x: [0, -30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
          className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-accent-500/10 rounded-full blur-[120px]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      {/* Logo above the card */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 mb-6"
      >
        <Link href="/">
          <Image
            src="/logo.png"
            alt="Aloha Vista Logo"
            width={140}
            height={32}
            className="h-auto w-auto"
            priority
          />
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative z-10 w-full max-w-[400px]"
      >
        <div className="rounded-3xl border border-brand-primary-100 bg-white/80 p-6 md:p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-brand-primary-500/5 to-transparent pointer-events-none" />

          <div className="relative z-10 space-y-6">
            <div className="space-y-1 text-center">
              <h2 className="text-xl font-bold text-brand-primary-900 tracking-tight">
                Reset Password
              </h2>
              <p className="text-brand-primary-600/60 text-xs">
                Enter your email for a secure reset link.
              </p>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-brand-primary-700 ml-1">
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full rounded-xl border border-brand-primary-100 bg-brand-primary-50/50 px-4 py-2.5 text-sm text-brand-primary-900 placeholder:text-brand-primary-400 focus:border-brand-primary-500 focus:outline-none focus:ring-1 focus:ring-brand-primary-500 transition-all outline-none"
                  placeholder="admin@alohavista.events"
                  {...register('email')}
                />
                {errors.email && (
                  <p className="text-[10px] text-brand-error mt-1 ml-1 font-medium">
                    {errors.email.message}
                  </p>
                )}
              </div>
              <div className="pt-2">
                <ShinyButton
                  className="w-full py-2.5 h-auto text-sm"
                  disabled={isSubmitting}
                  type="submit"
                >
                  {isSubmitting ? 'Sending...' : 'Send Reset Link'}
                </ShinyButton>
              </div>
              {statusMessage && (
                <p className="text-[10px] text-brand-primary-600/60 mt-2 text-center font-medium">
                  {statusMessage}
                </p>
              )}
              {errorMessage && (
                <p className="text-[10px] text-brand-error mt-2 text-center font-medium">
                  {errorMessage}
                </p>
              )}
            </form>

            <div className="pt-4 border-t border-brand-primary-100 text-center">
              <Link
                href="/admin/auth/signin"
                className="text-[10px] text-brand-primary-600/60 hover:text-brand-primary-500 transition-colors uppercase tracking-wider font-bold"
              >
                Back to Sign In
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </main>
  );
}
