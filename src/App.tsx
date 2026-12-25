import React, { useState, useEffect } from 'react';
import { ContactModal } from './components/ContactModal';
import { PricingSection } from './components/PricingSection';
import { FAQSection } from './components/FAQSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import {
  Link2,
  CheckCircle2,
  FolderLock,
  ArrowRight,
  Menu,
  X,
  Sparkles,
  Cloud,
  Bot,
  MapPin,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const DESK_URL = 'https://desk.alfredcorp.com';
const DESK_SIGNUP_URL = 'https://desk.alfredcorp.com/signup';
const DESK_LOGIN_URL = 'https://desk.alfredcorp.com/login';

const CANADIAN_CITIES = [
  'Toronto, ON',
  'Vancouver, BC',
  'Calgary, AB',
  'Ottawa, ON',
  'Montreal, QC',
  'Edmonton, AB',
  'Winnipeg, MB',
  'Halifax, NS',
];

function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [contactReason, setContactReason] = useState<string | undefined>();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const hash = window.location.hash.substring(1);

    if (params.get('contact') === 'true' || hash === 'contact') {
      setIsContactModalOpen(true);
      window.history.replaceState({}, document.title, window.location.pathname);
    } else if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          const headerOffset = 72;
          const elementPosition = el.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      }, 150);
    }
  }, []);

  const openContactModal = (reason?: string) => {
    setContactReason(reason);
    setIsContactModalOpen(true);
  };

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        const headerOffset = 72;
        const elementPosition = el.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    }, 50);
  };

  return (
    <div className="min-h-screen theme-desk-light bg-zinc-50 font-sans text-zinc-600 selection:bg-zinc-900 selection:text-white">
      {/* Navigation */}
      <nav
        aria-label="Main navigation"
        className="fixed w-full z-40 bg-white/85 backdrop-blur-md border-b border-zinc-200/80"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <a href="/" className="flex items-center gap-2.5 shrink-0">
              <div className="w-8 h-8 flex items-center justify-center overflow-hidden rounded-lg bg-zinc-900 p-0.5">
                <img
                  src="/logo.png"
                  alt="Alfred Corp logo"
                  className="w-full h-full object-contain rounded-md bg-white"
                />
              </div>
              <span className="font-heading font-bold text-lg tracking-tight text-zinc-900">
                Alfred <span className="text-zinc-400 font-medium">Corp</span>
              </span>
            </a>

            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600">
              <button
                onClick={() => scrollToSection('desk')}
                className="hover:text-zinc-900 transition-colors cursor-pointer"
              >
                Desk
              </button>
              <button
                onClick={() => scrollToSection('how-it-works')}
                className="hover:text-zinc-900 transition-colors cursor-pointer"
              >
                Roadmap
              </button>
              <button
                onClick={() => scrollToSection('pricing')}
                className="hover:text-zinc-900 transition-colors cursor-pointer"
              >
                Pricing
              </button>
              <button
                onClick={() => scrollToSection('faq')}
                className="hover:text-zinc-900 transition-colors cursor-pointer"
              >
                FAQ
              </button>
              <a href="/blog/" className="hover:text-zinc-900 transition-colors">
                Case Studies
              </a>
              <button
                onClick={() => openContactModal()}
                className="hover:text-zinc-900 transition-colors cursor-pointer"
              >
                Contact
              </button>
            </div>

            <div className="hidden md:flex items-center gap-2">
              <a
                href={DESK_LOGIN_URL}
                className="px-3 py-2 text-xs font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
              >
                Sign in
              </a>
              <a
                href={DESK_SIGNUP_URL}
                className="btn-primary px-3.5 py-2 rounded-lg text-xs font-medium inline-flex items-center gap-1.5"
              >
                Start free
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden flex items-center gap-2">
              <a
                href={DESK_SIGNUP_URL}
                className="btn-primary px-3 py-1.5 rounded-lg text-xs font-medium"
              >
                Start free
              </a>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-zinc-700 hover:text-zinc-900 p-2 transition-colors"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden bg-white border-t border-zinc-200"
            >
              <div className="px-6 py-5 flex flex-col gap-4 text-sm font-medium text-zinc-700">
                <button
                  onClick={() => scrollToSection('desk')}
                  className="text-left hover:text-zinc-900"
                >
                  Desk
                </button>
                <button
                  onClick={() => scrollToSection('how-it-works')}
                  className="text-left hover:text-zinc-900"
                >
                  Roadmap
                </button>
                <button
                  onClick={() => scrollToSection('pricing')}
                  className="text-left hover:text-zinc-900"
                >
                  Pricing
                </button>
                <button
                  onClick={() => scrollToSection('faq')}
                  className="text-left hover:text-zinc-900"
                >
                  FAQ
                </button>
                <a href="/blog/" className="hover:text-zinc-900">
                  Case Studies
                </a>
                <button
                  onClick={() => {
                    openContactModal();
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-left hover:text-zinc-900"
                >
                  Contact
                </button>
                <div className="pt-3 border-t border-zinc-200 flex flex-col gap-2">
                  <a
                    href={DESK_SIGNUP_URL}
                    className="btn-primary px-4 py-2.5 rounded-xl text-center text-sm font-medium inline-flex items-center justify-center gap-2"
                  >
                    Create free account
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href={DESK_LOGIN_URL}
                    className="btn-ghost px-4 py-2.5 rounded-xl text-center text-sm font-medium"
                  >
                    Sign in to Desk
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section — Desk Leads */}
      <main id="desk" className="pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium mb-6"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Desk by AlfredCorp is live · Free tier, no credit card
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.4 }}
            className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold text-zinc-900 tracking-tight leading-[1.08] mb-6"
          >
            Collect &amp; verify client documents without email chaos.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.4 }}
            className="text-base sm:text-lg text-zinc-500 leading-relaxed max-w-2xl mx-auto mb-8"
          >
            Start automating small business operations with <strong className="font-semibold text-zinc-900">Desk</strong> — a secure client document portal built for Canadian consultants, advisory practices, and SMBs in Toronto, Vancouver, Calgary, and across Canada.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6"
          >
            <a
              href={DESK_SIGNUP_URL}
              className="w-full sm:w-auto btn-primary px-6 py-3 rounded-xl text-sm font-medium inline-flex items-center justify-center gap-2"
            >
              Create free account
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={DESK_LOGIN_URL}
              className="w-full sm:w-auto btn-ghost px-6 py-3 rounded-xl text-sm font-medium inline-flex items-center justify-center"
            >
              Sign in to workspace
            </a>
          </motion.div>

          <p className="text-xs text-zinc-400">
            Up to 3 active clients free · No client account required · Encrypted in transit &amp; at rest
          </p>
        </div>

        {/* 3 Core Desk Capabilities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.45 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-14 sm:mt-16"
        >
          <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-xs hover:border-zinc-300 transition-colors">
            <div className="w-9 h-9 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-800 mb-4">
              <Link2 className="w-4 h-4" />
            </div>
            <h2 className="text-base font-heading font-bold text-zinc-900 mb-2">
              Zero-friction upload links
            </h2>
            <p className="text-sm text-zinc-500 leading-relaxed">
              Share a private portal link with each client. They drop PDFs, spreadsheets, or images straight in — no login or password needed.
            </p>
          </div>

          <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-xs hover:border-zinc-300 transition-colors">
            <div className="w-9 h-9 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-800 mb-4">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <h2 className="text-base font-heading font-bold text-zinc-900 mb-2">
              1-click verify &amp; review
            </h2>
            <p className="text-sm text-zinc-500 leading-relaxed">
              Preview documents in-browser, mark them verified, or request a replacement with a clear note your client sees immediately.
            </p>
          </div>

          <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-xs hover:border-zinc-300 transition-colors">
            <div className="w-9 h-9 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-800 mb-4">
              <FolderLock className="w-4 h-4" />
            </div>
            <h2 className="text-base font-heading font-bold text-zinc-900 mb-2">
              Isolated client vaults
            </h2>
            <p className="text-sm text-zinc-500 leading-relaxed">
              Every client gets a dedicated workspace with role-based staff access, encrypted in transit (TLS) and at rest on Cloudflare.
            </p>
          </div>
        </motion.div>
      </main>

      {/* Bigger Goal: Small Business Automation Ladder */}
      <section
        id="how-it-works"
        className="py-16 sm:py-20 bg-white border-y border-zinc-200"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-mono uppercase tracking-widest text-emerald-700 font-medium mb-3">
              The bigger picture
            </p>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-zinc-900 tracking-tight mb-3">
              Practical AI automation for small business starts with clean documents.
            </h2>
            <p className="text-sm sm:text-base text-zinc-500 leading-relaxed">
              Automation fails when files are scattered across inboxes. Alfred Corp starts with Desk so your intake is organized and verified — unlocking reliable, human-supervised AI workflows next.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-zinc-50 border border-emerald-200 rounded-2xl p-6 relative">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-zinc-500">STEP 01</span>
                <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Live now
                </span>
              </div>
              <h3 className="text-base font-heading font-bold text-zinc-900 mb-2">
                Desk client portal
              </h3>
              <p className="text-sm text-zinc-500 leading-relaxed">
                Replace email chasing with private upload links, 1-click verification, and clean downloadable vaults for every client.
              </p>
            </div>

            <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-zinc-500">STEP 02</span>
                <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-zinc-200/70 text-zinc-600">
                  Coming soon
                </span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Cloud className="w-4 h-4 text-zinc-500" />
                <h3 className="text-base font-heading font-bold text-zinc-900">
                  Bring-your-own storage
                </h3>
              </div>
              <p className="text-sm text-zinc-500 leading-relaxed">
                Sync verified client files directly to Google Drive, Dropbox, or OneDrive with zero platform lock-in.
              </p>
            </div>

            <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-zinc-500">STEP 03</span>
                <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-zinc-200/70 text-zinc-600">
                  Roadmap
                </span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Bot className="w-4 h-4 text-zinc-500" />
                <h3 className="text-base font-heading font-bold text-zinc-900">
                  Supervised AI playbooks
                </h3>
              </div>
              <p className="text-sm text-zinc-500 leading-relaxed">
                Turn clean documents into drafted audits, expiry trackers, and compliance reports — reviewed and signed off by qualified professionals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <PricingSection onContactUs={() => openContactModal('custom_dev')} />

      {/* Canadian Localization Section */}
      <section aria-labelledby="canada-coverage" className="py-16 sm:py-20 bg-white border-y border-zinc-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-zinc-500 mb-3">
            <MapPin className="w-3.5 h-3.5 text-emerald-600" />
            Made for Canada
          </div>
          <h2
            id="canada-coverage"
            className="text-2xl sm:text-3xl font-heading font-bold text-zinc-900 tracking-tight mb-4"
          >
            Built for small businesses across Canada
          </h2>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-zinc-500 leading-relaxed mb-8">
            Whether you run a safety consultancy in Toronto, an accounting practice in Vancouver, or a growing small business in Calgary, Desk keeps your client documents organized and audit-ready — aligned with PIPEDA privacy principles.
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {CANADIAN_CITIES.map((city) => (
              <span
                key={city}
                className="px-3.5 py-1.5 rounded-full bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-700"
              >
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials / Case Studies Proof */}
      <TestimonialsSection />

      {/* FAQ Section */}
      <FAQSection onContactClick={() => openContactModal()} />

      {/* Bottom Free-Tier Conversion Banner */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-zinc-50">
        <div className="max-w-5xl mx-auto bg-white border border-zinc-200 rounded-2xl p-8 sm:p-10 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 mb-2">
              Free tier included
            </p>
            <h2 className="text-xl sm:text-2xl font-heading font-bold text-zinc-900 mb-4">
              Start collecting client files in under a minute
            </h2>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-zinc-600">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Up to 3 active client workspaces
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                25 files per workspace (up to 10 MB)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                PDF, PNG, JPG, XLSX &amp; CSV
              </span>
            </div>
          </div>

          <a
            href={DESK_SIGNUP_URL}
            className="w-full md:w-auto shrink-0 btn-primary px-6 py-3 rounded-xl text-sm font-medium inline-flex items-center justify-center gap-2"
          >
            Sign up free
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-zinc-200 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-1.5">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md flex items-center justify-center overflow-hidden border border-zinc-200 bg-white">
                <img
                  src="/logo.png"
                  alt="Alfred Corp logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-heading font-bold text-sm text-zinc-900">
                Alfred Corp
              </span>
            </div>
            <p className="text-xs text-zinc-400">
              Toronto · Vancouver · Calgary · Ottawa · Montreal · Canada
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-zinc-500">
            <a href={DESK_URL} className="hover:text-zinc-900 transition-colors">
              Desk
            </a>
            <a href={DESK_SIGNUP_URL} className="hover:text-zinc-900 transition-colors">
              Sign up
            </a>
            <a href={DESK_LOGIN_URL} className="hover:text-zinc-900 transition-colors">
              Sign in
            </a>
            <a href="/blog/" className="hover:text-zinc-900 transition-colors">
              Case Studies
            </a>
            <a href="/privacy.html" className="hover:text-zinc-900 transition-colors">
              Privacy
            </a>
            <a href="/terms.html" className="hover:text-zinc-900 transition-colors">
              Terms
            </a>
            <a href="/llms.txt" className="hover:text-zinc-900 transition-colors">
              llms.txt
            </a>
          </div>

          <div className="text-zinc-400 text-xs">
            © {new Date().getFullYear()} Alfred Corp.
          </div>
        </div>
      </footer>

      {/* Contact Modal for custom workflow / enterprise inquiries */}
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        defaultReason={contactReason}
      />
    </div>
  );
}

export default App;
