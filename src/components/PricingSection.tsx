import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const DESK_SIGNUP_URL = 'https://desk.alfredcorp.com/signup';

export function PricingSection({ onContactUs }: { onContactUs?: () => void }) {
  return (
    <section id="pricing" className="py-16 sm:py-24 bg-zinc-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-3">
            Simple pricing
          </p>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-zinc-900 tracking-tight mb-3">
            Start free. Scale when you need more.
          </h2>
          <p className="text-sm sm:text-base text-zinc-500">
            No credit card required, no per-token surprises, and zero vendor lock-in.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 items-stretch">
          {/* Free Tier — Live */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-7 border-2 border-zinc-900 shadow-sm flex flex-col"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                Free
              </span>
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                Live now
              </span>
            </div>
            <div className="mb-2">
              <span className="text-3xl font-heading font-extrabold text-zinc-900">$0</span>
              <span className="text-sm text-zinc-500 ml-1">/ month</span>
            </div>
            <p className="text-sm text-zinc-500 mb-6">
              Everything you need to replace email attachment chasing. No credit card required.
            </p>

            <ul className="space-y-2.5 text-sm text-zinc-700 mb-8 flex-1">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>Up to 3 active client workspaces</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>Private upload links (no client account)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>25 files per workspace (up to 10 MB each)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>1-click verify or request replacement</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>Download files anytime (zero lock-in)</span>
              </li>
            </ul>

            <a
              href={DESK_SIGNUP_URL}
              className="w-full btn-primary px-5 py-3 rounded-xl text-sm font-medium inline-flex items-center justify-center gap-2 mt-auto"
            >
              Create free account
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Paid Basic — Coming Soon */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="bg-white rounded-2xl p-7 border border-zinc-200 shadow-xs flex flex-col"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                Basic
              </span>
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-600 border border-zinc-200">
                Coming soon
              </span>
            </div>
            <div className="mb-2">
              <span className="text-2xl font-heading font-bold text-zinc-900">Per active client</span>
            </div>
            <p className="text-sm text-zinc-500 mb-6">
              For growing Canadian practices syncing client files to their own cloud storage.
            </p>

            <ul className="space-y-2.5 text-sm text-zinc-600 mb-8 flex-1">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-zinc-400 mt-0.5 shrink-0" />
                <span>Everything in Free</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-zinc-400 mt-0.5 shrink-0" />
                <span>More than 3 active client workspaces</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-zinc-400 mt-0.5 shrink-0" />
                <span>Google Drive, Dropbox &amp; OneDrive sync</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-zinc-400 mt-0.5 shrink-0" />
                <span>Automated review &amp; status notices</span>
              </li>
            </ul>

            <a
              href={DESK_SIGNUP_URL}
              className="w-full btn-ghost px-5 py-3 rounded-xl text-sm font-medium inline-flex items-center justify-center gap-2 mt-auto"
            >
              Start free to reserve
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Paid Plus — AI Playbooks / Custom */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16 }}
            className="bg-white rounded-2xl p-7 border border-zinc-200 shadow-xs flex flex-col"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                Plus &amp; Custom
              </span>
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-600 border border-zinc-200">
                Roadmap
              </span>
            </div>
            <div className="mb-2">
              <span className="text-2xl font-heading font-bold text-zinc-900">Workflow pricing</span>
            </div>
            <p className="text-sm text-zinc-500 mb-6">
              Automated AI playbooks with qualified human verification for compliance-heavy work.
            </p>

            <ul className="space-y-2.5 text-sm text-zinc-600 mb-8 flex-1">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-zinc-400 mt-0.5 shrink-0" />
                <span>Everything in Basic</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-zinc-400 mt-0.5 shrink-0" />
                <span>Automated completeness &amp; expiry checks</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-zinc-400 mt-0.5 shrink-0" />
                <span>Structured CSV / Excel exports</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-zinc-400 mt-0.5 shrink-0" />
                <span>Custom supervised AI workflows</span>
              </li>
            </ul>

            <button
              onClick={onContactUs}
              className="w-full btn-ghost px-5 py-3 rounded-xl text-sm font-medium inline-flex items-center justify-center gap-2 mt-auto cursor-pointer"
            >
              Contact us
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
