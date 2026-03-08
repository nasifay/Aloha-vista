'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What does the free pilot include?',
    answer:
      "A dedicated team of 2-3 trained professionals working on a defined scope for 2 weeks — with SOPs, SLA tracking, AI integration where applicable, daily check-ins, and a full performance report at the end. It's a complete managed outsourcing experience, not a simulation.",
  },
  {
    question: 'How much does outsourcing cost with Blih Ops?',
    answer:
      'The pilot is completely free. For ongoing engagements, pricing depends on service type, scope, and volume. As an AI-powered outsourcing company based in Ethiopia, our rates are typically 40-60% lower than European or North American alternatives — and our AI integration means you often need fewer hours to achieve better results.',
  },
  {
    question: 'What services can the pilot cover?',
    answer:
      'Customer support outsourcing, back-office operations, data entry and processing, software development, QA testing, AI automation setup, or a combination. We\'ll recommend the highest-impact area during the discovery call.',
  },
  {
    question: 'Where is your team based?',
    answer:
      'Our headquarters and operations center are in Addis Ababa, Ethiopia (GMT+3). We overlap directly with European and Middle Eastern business hours — no midnight shifts, no delayed responses.',
  },
  {
    question: 'How is Blih Ops different from a traditional BPO company?',
    answer:
      'We integrate AI and automation into every service we deliver — making operations faster, smarter, and more affordable. We also cover IT and software outsourcing alongside traditional BPO services, so you get one intelligent operations partner instead of multiple vendors. That\'s what "Outsourcing, Intelligently" means.',
  },
  {
    question: 'Can you handle 24/7 support?',
    answer:
      'Yes. We offer 24/7 customer support services through structured shift scheduling. Whether you need extended hours or true round-the-clock coverage, we build the schedule around your requirements.',
  },
  {
    question: 'What about data security and GDPR?',
    answer:
      "We follow ISO 27001-aligned security protocols and implement GDPR-compliant outsourcing practices. Every team member signs NDAs and undergoes security training. Data security and compliance aren't optional for us — they're embedded in our operating model.",
  },
  {
    question: 'How fast can you start?',
    answer:
      "Typically within 5-7 business days after the discovery call. We move fast because we've built a repeatable deployment system. Whether you need to scale your customer support team quickly or launch a new automation workflow, we're built for speed.",
  },
  {
    question: 'Is Blih Ops good for startups and small businesses?',
    answer:
      "We're specifically designed for growing SMEs — not just large enterprises. Our flexible outsourcing model lets you start with a small team and scale as needed. Whether you're a startup looking for affordable BPO services or a scaling company that needs dedicated development teams, the pilot is the fastest way to find out if we're the right fit.",
  },
  {
    question: 'What happens after the pilot?',
    answer:
      'You receive a comprehensive performance report. If you\'re satisfied, we propose a monthly engagement with defined SLAs, KPIs, and transparent pricing. If not, you walk away with zero obligation and a free assessment of your operations. Either way, you win.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
    },
  },
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative w-full py-24 bg-[#020617] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-brand-primary-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="section-label mb-6"
          >
            FAQ
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="h2 text-white"
          >
            Frequently Asked <span className="text-hero-gradient">Questions</span>
          </motion.h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-3xl mx-auto space-y-4"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="border border-white/5 rounded-2xl overflow-hidden bg-white/[0.02] hover:bg-white/[0.03] transition-colors duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/[0.02] transition-colors duration-300"
              >
                <span className="h6 text-white pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-brand-primary-500 shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="px-6 pb-6">
                      <p className="paragraph text-brand-secondary-500/70 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
