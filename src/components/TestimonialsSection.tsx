import React from 'react';
import { motion } from 'motion/react';
import { Star, ArrowRight } from 'lucide-react';
import { testimonials, type Testimonial } from '../data/testimonials';

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${i < rating ? 'text-zinc-900 fill-zinc-900' : 'text-zinc-200'}`}
        />
      ))}
    </div>
  );
}

function TestimonialCard({ t, index }: { t: Testimonial; index: number; key?: React.Key }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="bg-white border border-zinc-200 rounded-2xl p-6 flex flex-col gap-4 shadow-xs"
      itemScope
      itemType="https://schema.org/Review"
    >
      <meta itemProp="reviewBody" content={t.quote} />
      <div itemProp="reviewRating" itemScope itemType="https://schema.org/Rating">
        <meta itemProp="ratingValue" content={String(t.rating)} />
        <meta itemProp="bestRating" content="5" />
      </div>
      <div itemProp="author" itemScope itemType="https://schema.org/Person">
        <meta itemProp="name" content={t.author} />
      </div>
      <div itemProp="itemReviewed" itemScope itemType="https://schema.org/Organization">
        <meta itemProp="name" content="Alfred Corp" />
      </div>

      <StarRating rating={t.rating} />

      <blockquote className="text-zinc-600 text-sm leading-relaxed flex-1">
        "{t.quote}"
      </blockquote>

      <div className="pt-3 border-t border-zinc-100">
        <p className="text-zinc-900 text-sm font-semibold">{t.role}</p>
        <p className="text-zinc-400 text-xs">{t.company}</p>
      </div>
    </motion.article>
  );
}

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-16 sm:py-20 bg-zinc-50 border-b border-zinc-200"
      aria-label="Client testimonials"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-2">
              Real outcomes
            </p>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-zinc-900 tracking-tight">
              Built with Canadian operators
            </h2>
          </div>
          <a
            href="/blog/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-900 hover:text-zinc-600 transition-colors"
          >
            Read case studies
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
