'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { motion } from 'framer-motion';
import ShinyButton from '@/components/ui/ShinyButton';
import Image from 'next/image';
import Link from 'next/link';

import { signIn } from '@/app/(admin)/admin/auth/actions';

const signInSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

type SignInValues = z.infer<typeof signInSchema>;

function SignInForm() {
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: SignInValues) => {
    setFormError(null);
    try {
      await signIn(data.email, data.password);
    } catch (error) {
      const digest = (error as { digest?: string } | null)?.digest;
      if (digest?.startsWith('NEXT_REDIRECT')) {
        return;
      }
      if (error instanceof Error) {
        setFormError(error.message);
      } else {
        setFormError('Unable to sign in');
      }
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-brand-primary-700 ml-1">
          Email Address
        </label>
        <input
          type="email"
          autoComplete="email"
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-brand-primary-500 focus:outline-none focus:ring-1 focus:ring-brand-primary-500 transition-all outline-none"
          placeholder="admin@alohavista.events"
          {...register('email')}
        />
        {errors.email && (
          <p className="text-[10px] text-brand-error mt-1 ml-1 font-medium">
            {errors.email.message}
          </p>
        )}
      </div>
      <div className="space-y-1.5">
        <div className="flex justify-between items-center ml-1">
          <label className="text-xs font-medium text-brand-primary-700">
            Password
          </label>
        </div>
        <input
          type="password"
          autoComplete="current-password"
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-brand-primary-500 focus:outline-none focus:ring-1 focus:ring-brand-primary-500 transition-all outline-none"
          placeholder="••••••••"
          {...register('password')}
        />
        {errors.password && (
          <p className="text-[10px] text-brand-error mt-1 ml-1 font-medium">
            {errors.password.message}
          </p>
        )}
      </div>
      <div className="pt-2">
        <ShinyButton
          className="w-full py-2.5 h-auto text-sm"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Verifying...' : 'Sign In'}
        </ShinyButton>
      </div>
      {formError && (
        <p className="text-[10px] text-brand-error mt-1 ml-1 font-medium text-center">
          {formError}
        </p>
      )}
    </form>
  );
}

export default function AdminSignInPage() {
  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center bg-white relative z-50 overflow-hidden px-6">
      {/* Background and Animated Glows */}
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
        <div className="rounded-3xl border border-brand-primary-100 bg-white/80 p-6 md:p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden group">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-brand-primary-500/5 to-transparent pointer-events-none" />

          <div className="relative z-10 space-y-6">
            <div className="space-y-1 text-center">
              <h2 className="text-xl font-bold text-brand-primary-900 tracking-tight">
                Admin Portal
              </h2>
              <p className="text-brand-primary-600/60 text-xs">
                Sign in to access the admin portal.
              </p>
            </div>

            <SignInForm />
          </div>
        </div>
      </motion.div>
    </main>
  );
}
