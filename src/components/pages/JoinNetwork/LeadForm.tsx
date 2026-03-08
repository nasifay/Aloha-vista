'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  ArrowRight,
  Loader2,
  Check,
  MessageSquare,
  ClipboardList,
  Monitor,
  Zap,
  BarChart3,
  HelpCircle,
  ShieldCheck,
  Lock,
  Clock,
  ChevronDown,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { PILOT_INDUSTRIES, PILOT_SERVICES } from '@/lib/pilot-form-constants';

const STEPS = [
  { label: 'YOUR NEEDS', number: 1, description: 'Service scope' },
  { label: 'YOUR BUSINESS', number: 2, description: 'Scale & Industry' },
  { label: 'YOUR DETAILS', number: 3, description: 'Contact info' },
];

const SERVICE_OPTIONS = [
  { ...PILOT_SERVICES[0], icon: <MessageSquare className="w-4 h-4 text-blue-400" /> },
  { ...PILOT_SERVICES[1], icon: <ClipboardList className="w-4 h-4 text-orange-400" /> },
  { ...PILOT_SERVICES[2], icon: <Monitor className="w-4 h-4 text-purple-400" /> },
  { ...PILOT_SERVICES[3], icon: <Zap className="w-4 h-4 text-yellow-400" /> },
  { ...PILOT_SERVICES[4], icon: <BarChart3 className="w-4 h-4 text-emerald-400" /> },
  { ...PILOT_SERVICES[5], icon: <HelpCircle className="w-4 h-4 text-slate-400" /> },
];

const COMPANY_SIZES = ['1–10', '11–50', '51–200', '200+'];

const INDUSTRIES = PILOT_INDUSTRIES;

const SOURCES = [
  'Google Search',
  'LinkedIn',
  'Referral',
  'Article / Blog',
  'Social Media',
  'Other',
];

const formSchema = z.object({
  services: z.array(z.string()).min(1, 'Select at least one'),
  challenge: z.string().optional(),
  companySize: z.string().min(1, 'Required'),
  industry: z.string().min(1, 'Required'),
  source: z.string().optional(),
  fullName: z.string().min(1, 'Required'),
  email: z.string().email('Enter a valid email'),
  companyName: z.string().min(1, 'Required'),
  role: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const stepFields: Record<number, Array<keyof FormValues>> = {
  1: ['services', 'challenge'],
  2: ['companySize', 'industry', 'source'],
  3: ['fullName', 'email', 'companyName', 'role'],
};

const LeadForm = () => {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [direction, setDirection] = useState(0);
  const [submitError, setSubmitError] = useState('');
  const submittedKey = 'blihops_pilot_submitted';

  const {
    control,
    register,
    setValue,
    getValues,
    trigger,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      services: [],
      challenge: '',
      companySize: '',
      industry: '',
      source: '',
      fullName: '',
      email: '',
      companyName: '',
      role: '',
    },
    mode: 'onBlur',
  });

  const servicesValue = watch('services');
  const companySizeValue = watch('companySize');
  const industryValue = watch('industry');

  const selectedServiceLabels = useMemo(() => {
    if (!servicesValue?.length) return '';
    return servicesValue
      .map((id) => SERVICE_OPTIONS.find((s) => s.id === id)?.label)
      .filter(Boolean)
      .join(', ');
  }, [servicesValue]);

  const toggleService = (id: string) => {
    const current = getValues('services');
    const next = current.includes(id)
      ? current.filter((s) => s !== id)
      : [...current, id];
    setValue('services', next, { shouldValidate: true });
  };

  const goNext = async () => {
    const fields = stepFields[step];
    const isValid = await trigger(fields, { shouldFocus: true });
    if (!isValid) return;
    setDirection(1);
    setStep((s) => Math.min(s + 1, 3));
  };

  const goBack = () => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 1));
  };

  const handleFinalSubmit = async () => {
    const isValid = await trigger(stepFields[3], { shouldFocus: true });
    if (!isValid) return;
    setIsSubmitting(true);
    setSubmitError('');
    try {
      const payload = getValues();
      const res = await fetch('/api/pilot-submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        throw new Error('Request failed');
      }
      if (typeof window !== 'undefined') {
        window.sessionStorage.setItem(submittedKey, 'true');
      }
      setSubmitted(true);
    } catch {
      setSubmitError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const cached = window.sessionStorage.getItem(submittedKey);
    if (cached === 'true') {
      setSubmitted(true);
    }
  }, []);

  if (submitted) {
    return (
      <section className="relative w-full py-16 bg-[#020617] overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-primary-500/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="section-container relative z-10">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative overflow-hidden border border-white/10 bg-white/[0.02] backdrop-blur-3xl p-6 md:p-10 rounded-[2rem] text-center"
            >
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 flex items-center justify-center text-xl mx-auto mb-5">
                <Check className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">You&apos;re In.</h2>
              <p className="text-sm text-slate-400 leading-relaxed mb-6">
                We&apos;ll reach out within <span className="text-white font-medium">48 hours</span> to schedule your discovery call. Check your inbox for a confirmation.
              </p>
              
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-5 text-left mb-6">
                <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-2.5">What happens next</h4>
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-start gap-3 text-xs text-slate-300">
                    <span className="w-4 h-4 rounded-full bg-brand-primary-500/20 flex items-center justify-center text-[9px] text-brand-primary-400 font-bold shrink-0 mt-0.5">1</span>
                    30-min discovery call to align goals
                  </div>
                  <div className="flex items-start gap-3 text-xs text-slate-300">
                    <span className="w-4 h-4 rounded-full bg-brand-primary-500/20 flex items-center justify-center text-[9px] text-brand-primary-400 font-bold shrink-0 mt-0.5">2</span>
                    Custom pilot scope & team matching
                  </div>
                  <div className="flex items-start gap-3 text-xs text-slate-300">
                    <span className="w-4 h-4 rounded-full bg-brand-primary-500/20 flex items-center justify-center text-[9px] text-brand-primary-400 font-bold shrink-0 mt-0.5">3</span>
                    Go-live in 5–7 days
                  </div>
                </div>
              </div>
              <p className="text-[10px] text-slate-600">Outsourcing, Intelligently.</p>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative w-full py-16 bg-[#020617] overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-brand-primary-500/[0.01] rounded-full blur-[140px] pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="relative overflow-hidden border border-white/10 bg-[#0a0f1c]/80 backdrop-blur-3xl rounded-[2rem] shadow-2xl flex flex-col lg:flex-row min-h-[500px]">
            
            {/* Left Panel: Navigation & Context */}
            <div className="lg:w-[280px] bg-white/[0.02] border-b lg:border-b-0 lg:border-r border-white/10 p-6 lg:p-8 flex flex-col shrink-0">
              <div className="mb-8">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand-primary-500/10 border border-brand-primary-500/20 text-[9px] font-bold text-brand-primary-400 tracking-widest uppercase mb-4">
                  <Sparkles className="w-2.5 h-2.5" /> Free Pilot
                </div>
                <h2 className="text-xl font-bold text-white mb-2 leading-tight">Start Your <span className="text-brand-primary-400">7-Day</span> Pilot</h2>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Tailor your outsourcing experience. Our pilot gives you full access with zero commitment.
                </p>
              </div>

              {/* Vertical Stepper */}
              <div className="relative flex lg:flex-col justify-between lg:justify-start lg:gap-8 mb-8">
                <div className="hidden lg:block absolute left-[13px] top-3 bottom-3 w-[1px] bg-white/10 z-0" />
                
                {STEPS.map((s) => {
                  const isActive = step === s.number;
                  const isCompleted = step > s.number;
                  return (
                    <div key={s.number} className="flex lg:flex-row flex-col items-center lg:items-start gap-3 lg:gap-4 relative z-10">
                      <div className={cn(
                        "w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold transition-all duration-300 border-2 shrink-0",
                        isActive ? "bg-brand-primary-500 border-brand-primary-500 text-white shadow-[0_0_12px_rgba(59,130,246,0.3)]" : 
                        isCompleted ? "bg-emerald-500 border-emerald-500 text-white" : 
                        "bg-[#0a0f1c] border-white/10 text-slate-500"
                      )}>
                        {isCompleted ? <Check className="w-3.5 h-3.5" /> : s.number}
                      </div>
                      <div className="hidden lg:block">
                        <span className={cn(
                          "block text-[9px] font-bold tracking-widest transition-colors duration-300",
                          isActive ? "text-white" : "text-slate-600"
                        )}>
                          {s.label}
                        </span>
                        <span className="text-[10px] text-slate-500 mt-0.5 block">{s.description}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Trust Icons */}
              <div className="mt-auto hidden lg:flex flex-col gap-3.5 pt-8 border-t border-white/5">
                <div className="flex items-center gap-3 text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                  <div className="w-6 h-6 rounded-md bg-white/5 flex items-center justify-center">
                    <ShieldCheck className="w-3 h-3 text-emerald-500/60" />
                  </div>
                  ISO 27001
                </div>
                <div className="flex items-center gap-3 text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                   <div className="w-6 h-6 rounded-md bg-white/5 flex items-center justify-center">
                    <Lock className="w-3 h-3 text-blue-500/60" />
                  </div>
                  GDPR Ready
                </div>
                <div className="flex items-center gap-3 text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                   <div className="w-6 h-6 rounded-md bg-white/5 flex items-center justify-center">
                    <Clock className="w-3 h-3 text-orange-500/60" />
                  </div>
                  48h Response
                </div>
              </div>
            </div>

            {/* Right Panel: Form Fields */}
            <div className="flex-1 p-6 lg:p-10 flex flex-col">
              <div className="flex-1">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={step}
                    custom={direction}
                    initial={{ opacity: 0, x: direction > 0 ? 15 : -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction > 0 ? -15 : 15 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="h-full"
                  >
                    {step === 1 && (
                      <div className="flex flex-col h-full space-y-6">
                        <div className="space-y-4">
                          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex justify-between items-center">
                            <span>Operations focus <span className="text-brand-primary-500">*</span></span>
                            <span className="text-slate-500 text-[9px] font-normal lowercase tracking-normal italic">Select all that apply</span>
                          </label>
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                            {SERVICE_OPTIONS.map((opt) => {
                              const selected = servicesValue?.includes(opt.id);
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => toggleService(opt.id)}
                                  className={cn(
                                    "relative flex flex-col items-start gap-3 p-4 rounded-xl border transition-all duration-300 text-left bg-white/[0.01]",
                                    selected
                                      ? "border-brand-primary-500/50 bg-brand-primary-500/5 shadow-[0_4px_15px_rgba(59,130,246,0.06)]"
                                      : "border-white/5 hover:border-white/10 hover:bg-white/[0.02]"
                                  )}
                                >
                                  <div className="p-2 rounded-lg bg-white/5">
                                    {opt.icon}
                                  </div>
                                  <span className="text-[10px] font-bold text-slate-300 uppercase tracking-tight">{opt.label}</span>
                                  {selected && (
                                    <div className="absolute top-3 right-3 w-4 h-4 rounded-full bg-brand-primary-500 flex items-center justify-center">
                                      <Check className="w-2.5 h-2.5 text-white" />
                                    </div>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                          {errors.services && (
                            <p className="text-[10px] text-red-400 font-medium">{errors.services.message}</p>
                          )}
                        </div>

                        <div className="flex-1 flex flex-col space-y-3">
                          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                            Operations challenge
                            <span className="text-slate-500 text-[9px] ml-2 font-normal lowercase tracking-normal">(optional)</span>
                          </label>
                          <textarea
                            placeholder="E.g., We spend 20 hours/week on data entry..."
                            className="w-full flex-1 min-h-[120px] px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-xs text-white placeholder:text-slate-600 focus:border-brand-primary-500/50 focus:outline-none focus:ring-1 focus:ring-brand-primary-500/50 resize-none transition-all"
                            {...register('challenge')}
                          />
                        </div>
                      </div>
                    )}

                    {step === 2 && (
                      <div className="space-y-8 h-full flex flex-col justify-center">
                        <div className="space-y-4">
                          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                            Organization size <span className="text-brand-primary-500">*</span>
                          </label>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                            {COMPANY_SIZES.map((size) => (
                              <button
                                key={size}
                                type="button"
                                onClick={() => setValue('companySize', size, { shouldValidate: true })}
                                className={cn(
                                  "px-3 py-3 rounded-xl border text-[10px] font-bold uppercase tracking-widest transition-all text-center",
                                  companySizeValue === size
                                    ? "bg-brand-primary-500/10 border-brand-primary-500/50 text-white"
                                    : "bg-white/[0.02] border-white/5 text-slate-500 hover:border-white/10 hover:text-slate-300"
                                )}
                              >
                                {size}
                              </button>
                            ))}
                          </div>
                          {errors.companySize && (
                            <p className="text-[10px] text-red-400 font-medium">{errors.companySize.message}</p>
                          )}
                        </div>

                        <div className="space-y-4">
                          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                            Industry <span className="text-brand-primary-500">*</span>
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {INDUSTRIES.map((ind) => (
                              <button
                                key={ind}
                                type="button"
                                onClick={() => setValue('industry', ind, { shouldValidate: true })}
                                className={cn(
                                  "px-4 py-2.5 rounded-xl border text-[9px] font-bold uppercase tracking-widest transition-all",
                                  industryValue === ind
                                    ? "bg-brand-primary-500/10 border-brand-primary-500/50 text-white"
                                    : "bg-white/[0.02] border-white/5 text-slate-500 hover:border-white/10 hover:text-slate-300"
                                )}
                              >
                                {ind}
                              </button>
                            ))}
                          </div>
                          {errors.industry && (
                            <p className="text-[10px] text-red-400 font-medium">{errors.industry.message}</p>
                          )}
                        </div>

                        <div className="space-y-4 max-w-sm">
                          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                            Source
                          </label>
                          <Controller
                            name="source"
                            control={control}
                            render={({ field }) => (
                              <Select value={field.value || ''} onValueChange={field.onChange}>
                                <SelectTrigger className="bg-white/[0.03] border-white/10 text-slate-300 focus:border-brand-primary-500/50 h-11 rounded-xl px-4 text-xs">
                                  <SelectValue placeholder="How did you find us?" />
                                  <ChevronDown className="h-3.5 w-3.5 opacity-50" />
                                </SelectTrigger>
                                <SelectContent className="bg-[#0a0f1c] border-white/10 text-slate-300">
                                  {SOURCES.map((s) => (
                                    <SelectItem key={s} value={s}>{s}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            )}
                          />
                        </div>
                      </div>
                    )}

                    {step === 3 && (
                      <div className="space-y-8 h-full flex flex-col justify-center">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <div className="space-y-2">
                            <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Full Name *</label>
                            <Input
                              placeholder="Jane Doe"
                              className="bg-white/[0.03] border-white/10 text-white h-11 rounded-xl focus:ring-brand-primary-500/50 px-4 text-xs"
                              {...register('fullName')}
                            />
                            {errors.fullName && (
                              <p className="text-[10px] text-red-400 font-medium">{errors.fullName.message}</p>
                            )}
                          </div>
                          <div className="space-y-2">
                            <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Work Email *</label>
                            <Input
                              type="email"
                              placeholder="jane@company.com"
                              className="bg-white/[0.03] border-white/10 text-white h-11 rounded-xl focus:ring-brand-primary-500/50 px-4 text-xs"
                              {...register('email')}
                            />
                            {errors.email && (
                              <p className="text-[10px] text-red-400 font-medium">{errors.email.message}</p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <div className="space-y-2">
                            <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Company Name *</label>
                            <Input
                              placeholder="Acme Inc."
                              className="bg-white/[0.03] border-white/10 text-white h-11 rounded-xl focus:ring-brand-primary-500/50 px-4 text-xs"
                              {...register('companyName')}
                            />
                            {errors.companyName && (
                              <p className="text-[10px] text-red-400 font-medium">{errors.companyName.message}</p>
                            )}
                          </div>
                          <div className="space-y-2">
                            <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Your Role</label>
                            <Input
                              placeholder="COO, Head of Ops..."
                              className="bg-white/[0.03] border-white/10 text-white h-11 rounded-xl focus:ring-brand-primary-500/50 px-4 text-xs"
                              {...register('role')}
                            />
                          </div>
                        </div>

                        <div className="mt-4 bg-brand-primary-500/[0.03] border border-brand-primary-500/20 rounded-2xl p-6 lg:p-7">
                          <h4 className="text-[9px] font-bold text-brand-primary-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                             Pilot Request Summary
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">
                            <div className="space-y-1">
                              <span className="text-[9px] text-slate-600 font-bold uppercase tracking-wider">Services</span>
                              <span className="block text-xs text-slate-200 font-semibold leading-relaxed line-clamp-1">{selectedServiceLabels || '—'}</span>
                            </div>
                            <div className="space-y-1">
                              <span className="text-[9px] text-slate-600 font-bold uppercase tracking-wider">Business</span>
                              <span className="block text-xs text-slate-200 font-semibold">{companySizeValue ? `${companySizeValue} people` : '—'} · {industryValue || '—'}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Navigation */}
              <div className="mt-10 pt-6 border-t border-white/5 flex items-center justify-between">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={goBack}
                    className="group text-slate-500 hover:text-white transition-all text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5"
                  >
                    <ArrowRight className="w-3.5 h-3.5 rotate-180 transition-transform group-hover:-translate-x-0.5" /> Back
                  </button>
                ) : (
                  <div />
                )}

                <div className="flex items-center gap-6">
                  <div className="hidden sm:flex flex-col items-end gap-0.5">
                     <span className="text-[9px] text-slate-600 font-bold uppercase tracking-widest">{Math.round((step/3)*100)}% Complete</span>
                  </div>
                  
                  {step < 3 ? (
                    <Button
                      type="button"
                      onClick={goNext}
                      className="bg-blue-600 hover:bg-blue-500 text-white px-7 py-5 rounded-xl font-bold uppercase tracking-widest text-[10px] shadow-[0_6px_20px_rgba(37,99,235,0.25)] transition-all hover:translate-y-[-1px] active:translate-y-0"
                    >
                      Continue <ArrowRight className="w-3.5 h-3.5 ml-2" />
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      onClick={handleFinalSubmit}
                      disabled={isSubmitting}
                      className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-8 py-5 rounded-xl font-bold uppercase tracking-widest text-[10px] shadow-[0_6px_25px_rgba(37,99,235,0.3)] transition-all hover:translate-y-[-1px] active:translate-y-0"
                    >
                      {isSubmitting ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <>Start My Pilot <ArrowRight className="w-3.5 h-3.5 ml-2" /></>
                      )}
                    </Button>
                  )}
                </div>
              </div>

              {submitError ? (
                <p className="mt-3 text-center text-[10px] text-red-400 font-medium">
                  {submitError}
                </p>
              ) : null}
            </div>
          </div>
          
          {/* Tablet/Mobile Trust Indicators */}
          <div className="mt-8 lg:hidden flex flex-wrap justify-center gap-x-8 gap-y-4 text-[9px] font-bold text-slate-600 uppercase tracking-[0.2em]">
            <div className="flex items-center gap-1.5"><ShieldCheck className="w-3 h-3" /> ISO 27001</div>
            <div className="flex items-center gap-1.5"><Lock className="w-3 h-3" /> GDPR Ready</div>
            <div className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> 48h Response</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadForm;
