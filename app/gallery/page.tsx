import type { Metadata } from 'next';
import Image from 'next/image';
import SectionTitle from '@/components/ui/SectionTitle';

export const metadata: Metadata = {
  title: 'Photo Gallery | Prof. M.L. Singla',
  description: 'Photo gallery from conferences, award ceremonies, workshops, and international engagements of Prof. M.L. Singla.',
};

const GALLERY_ITEMS = [
  { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',  alt: 'Conference Keynote', category: 'Conference'  },
  { src: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80',  alt: 'Classroom Lecture', category: 'Teaching'    },
  { src: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&q=80',     alt: 'Workshop Session', category: 'Workshop'    },
  { src: 'https://images.unsplash.com/photo-1560439514-4e9645039924?w=800&q=80',     alt: 'Award Ceremony',   category: 'Award'       },
  { src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80',  alt: 'Research Seminar', category: 'Research'    },
  { src: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80',  alt: 'International Conference', category: 'International' },
  { src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80',  alt: 'Management Training', category: 'Training'  },
  { src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80',  alt: 'Corporate Consulting', category: 'Consulting' },
  { src: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80',  alt: 'Public Talk',      category: 'Outreach'    },
  { src: 'https://images.unsplash.com/photo-1529420258421-1c3e8c7a51c6?w=800&q=80',  alt: 'PhD Ceremony',     category: 'Academic'    },
  { src: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80',  alt: 'Campus Event',     category: 'Campus'      },
  { src: 'https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=800&q=80',  alt: 'Alumni Meet',      category: 'Alumni'      },
];

const CATEGORIES = ['All', 'Conference', 'Teaching', 'Workshop', 'Award', 'Research', 'International'];

export default function GalleryPage() {
  return (
    <>
      {/* ── Hero ──────────────────────────────── */}
      <section className="hero-bg pt-32 pb-20 text-center">
        <div className="container-custom">
          <span className="inline-block mb-4 px-4 py-1 rounded-full glass border border-border text-xs text-gold-400 font-semibold tracking-widest uppercase">
            Gallery
          </span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
            Photo <span className="text-gradient">Gallery</span>
          </h1>
          <p className="text-muted max-w-xl mx-auto">
            Snapshots from a distinguished career across conferences, classrooms, award ceremonies, and international engagements.
          </p>
        </div>
      </section>

      {/* ── Grid ──────────────────────────────── */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <SectionTitle eyebrow="Moments" title="Memories & Milestones" />

          <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
            {GALLERY_ITEMS.map((item, i) => (
              <div
                key={i}
                className="break-inside-avoid relative overflow-hidden rounded-2xl group cursor-pointer shadow-sm hover:shadow-hover transition-shadow duration-300"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={600}
                  height={400}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/50 transition-all duration-300 flex flex-col justify-end p-5">
                  <span className="text-foreground font-semibold text-sm opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300">
                    {item.alt}
                  </span>
                  <span className="text-gold-400 text-xs font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 delay-75">
                    {item.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
