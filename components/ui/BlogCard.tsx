'use client';

import { motion } from 'framer-motion';
import { PortableText } from '@portabletext/react';
import { Video, Calendar } from 'lucide-react';
import Image from 'next/image';
import { urlForImage } from '@/sanity/lib/image';

interface BlogCardProps {
  blog: any;
}

export default function BlogCard({ blog }: BlogCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="bg-card border border-border rounded-2xl overflow-hidden shadow-xl"
    >
      {/* Image Header */}
      {blog.mainImage && (
        <div className="relative w-full h-64 overflow-hidden border-b border-border">
          <Image
            src={urlForImage(blog.mainImage)?.url() || ''}
            alt={blog.title}
            fill
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>
      )}

      <div className="p-8">
        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-sans text-muted mb-4 tracking-wide uppercase">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-gold" />
            {new Date(blog.publishedAt).toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </div>
        </div>

        {/* Title */}
        <h3 className="font-serif text-2xl sm:text-3xl text-foreground font-bold mb-6 leading-tight">
          {blog.title}
        </h3>

        {/* Content */}
        <div className="prose prose-invert prose-p:text-muted prose-p:leading-relaxed prose-headings:text-foreground prose-headings:font-serif prose-a:text-gold prose-strong:text-gold max-w-none">
          {blog.content ? (
            <PortableText value={blog.content} />
          ) : (
            <p className="italic opacity-60">No content provided.</p>
          )}
        </div>

        {/* Vlog URL Button */}
        {blog.vlogUrl && (
          <div className="mt-8 pt-6 border-t border-border">
            <a
              href={blog.vlogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gold/10 hover:bg-gold/20 text-gold px-6 py-3 rounded-full font-sans text-sm font-semibold transition-all hover:-translate-y-1"
            >
              <Video className="w-4 h-4" />
              Watch Vlog
            </a>
          </div>
        )}
      </div>
    </motion.div>
  );
}
