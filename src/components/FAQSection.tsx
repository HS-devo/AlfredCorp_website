import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

interface FAQItemProps {
  key?: React.Key;
  question: string;
  answer: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
}

function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
  return (
    <div
      className={`border rounded-xl bg-white overflow-hidden transition-all ${
        isOpen ? 'border-zinc-300 shadow-xs' : 'border-zinc-200 hover:border-zinc-300'
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 text-left focus:outline-none cursor-pointer"
        aria-expanded={isOpen}
      >
        <span className="text-sm sm:text-base font-semibold text-zinc-900 pr-4">
          {question}
        </span>
        <div
          className={`p-1 rounded-md border shrink-0 transition-colors ${
            isOpen
              ? 'bg-zinc-900 border-zinc-900 text-white'
              : 'bg-zinc-50 border-zinc-200 text-zinc-500'
          }`}
        >
          {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
          >
            <div className="px-5 pb-5 text-sm text-zinc-500 leading-relaxed border-t border-zinc-100 pt-3">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface FAQSectionProps {
  onContactClick?: () => void;
}

export function FAQSection({ onContactClick }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const questions = [
    {
      question: 'What is Desk by AlfredCorp?',
      answer:
        'Desk by AlfredCorp is a secure client document portal for small businesses, consultants, and advisory practices. Share a private upload link with each client, preview incoming files in-browser, and verify or request replacements in one click.',
    },
    {
      question: 'How much does Desk cost to start?',
      answer: (
        <span>
          Desk is free to start with no credit card required. The Free tier includes up to 3 active client workspaces and up to 25 files per workspace (10 MB per file; PDF, PNG, JPG, XLSX, and CSV).{' '}
          <a
            href="https://desk.alfredcorp.com/signup"
            className="text-zinc-900 font-medium underline underline-offset-2"
          >
            Create your free account here
          </a>
          .
        </span>
      ),
    },
    {
      question: 'Do my clients need to create an account to upload files?',
      answer:
        'No. Each client receives a dedicated, private upload link. They drop files straight into the workspace from their browser with no signup or password friction.',
    },
    {
      question: 'How is data protected?',
      answer:
        'Each client gets an isolated workspace with role-based staff access. Data is encrypted in transit (TLS) and at rest on Cloudflare (R2/D1), aligned with Canadian PIPEDA privacy principles. You can download your files anytime with zero vendor lock-in.',
    },
    {
      question: 'Which Canadian cities and industries do you support?',
      answer:
        'Desk is built for Canadian small businesses, OHS safety consultants, accounting practices, and professional service firms across Toronto, Vancouver, Calgary, Ottawa, Montreal, Edmonton, Winnipeg, Halifax, and nationwide.',
    },
    {
      question: 'How does Desk connect to Alfred Corp’s AI automation goal?',
      answer: (
        <span>
          Desk is step one: clean, verified client documents. Next on the roadmap are cloud storage sync (Google Drive, Dropbox, OneDrive) and supervised AI playbooks that draft audits, checklists, and reports for human sign-off. Need a custom workflow now?{' '}
          <button
            type="button"
            onClick={() => onContactClick?.()}
            className="text-zinc-900 font-medium underline underline-offset-2 cursor-pointer"
          >
            Contact our team
          </button>
          .
        </span>
      ),
    },
  ];

  return (
    <section id="faq" className="py-16 sm:py-20 bg-white border-b border-zinc-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-3">
            FAQ
          </p>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-zinc-900 tracking-tight">
            Common questions
          </h2>
        </div>

        <div className="space-y-3">
          {questions.map((item, index) => (
            <FAQItem
              key={index}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
