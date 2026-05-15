'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import SectionTitle from '@/components/ui/SectionTitle';
import AnimatedButton from '@/components/ui/AnimatedButton';

/* Unsplash images — academic/professional theme */
const GALLERY_IMAGES = [
  { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80', alt: 'Academic Conference', span: 'col-span-2 row-span-2' },
  { src: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&q=80', alt: 'Lecture Hall',         span: '' },
  { src: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=400&q=80', alt: 'Workshop Session',     span: '' },
  { src: 'https://images.unsplash.com/photo-1560439514-4e9645039924?w=400&q=80', alt: 'Award Ceremony',       span: '' },
  { src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&q=80', alt: 'Research Seminar',    span: '' },
  { src: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=80', alt: 'International Conference', span: 'col-span-2' },
];

export default function GalleryPreview() {
  return (
    <section id="gallery-preview" className="section-padding bg-surface">
      <div className="container-custom">
        <SectionTitle
          eyebrow="Gallery"
          title="Moments & Memories"
          subtitle="Snapshots from academic conferences, award ceremonies, workshops, and international engagements."
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[180px]">
          {GALLERY_IMAGES.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${img.span}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-all duration-300 flex items-end p-4">
                <span className="text-foreground text-sm font-medium opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  {img.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <AnimatedButton href="/gallery" variant="primary" size="lg" icon id="gallery-cta">
            View Full Gallery
          </AnimatedButton>
        </div>
      </div>
    </section>
  );
}
