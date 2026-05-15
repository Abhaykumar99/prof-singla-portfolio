import type { Metadata } from 'next';
import { Briefcase, Globe2, Building2, Landmark, GraduationCap, Video, CheckCircle2 } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import AnimatedButton from '@/components/ui/AnimatedButton';

export const metadata: Metadata = {
  title: 'Administrative & Industry Exposure | Prof. M.L. Singla',
  description: 'Consultancy, international exposure, and academic/administrative contributions by Prof. M.L. Singla.',
};

const CONSULTANCY = [
  { org: 'Oriental Insurance Company Limited', role: 'IT Advisor' },
  { org: 'MDI, Gurgaon', role: 'Team member for the Fifth Pay Commission consultancy assignment' },
  { org: 'Delhi Development Authority (DDA), New Delhi', role: 'IT Advisor and member of the Coordination Committee for Computerization' },
  { org: 'TCS & FMS', role: 'Involved in multiple in-house consultancy assignments since 1983' },
];

const INTERNATIONAL = [
  { country: 'Uganda', year: '1999', details: 'Presented "Cultural Changes over different stages of Nolan’s Stage Hypothesis" at the 6th Annual International Management Conference, Makerere University.' },
  { country: 'Sri Lanka', year: '2001', details: 'Led two-day seminars for Govt. Administrators on "Leveraging IT for Competitive Advantage" and "E-Governance." Delivered Inaugural Keynote "e-Governance: Transforming the National Bone Marrow" at the 24th National IT Convention.' },
  { country: 'USA', year: '2001', details: 'California State University, Fullerton: Taught MSIS 310 (Systems Analysis & Design) and MSIS 408 (Database Management Systems).' },
  { country: 'Seychelles', year: '1996', details: 'Appointed IT expert to the Government by the Commonwealth Fund For Technical Co-operation (CFTC).' },
  { country: 'Japan', year: '2007', details: 'Kyoto: Participated in Top Management Forum by Asian Productivity Organization; chaired sessions on "Reforming Japan’s Innovation System" and "Panasonic Global R & D Strategy."' },
  { country: 'Bhutan', year: '2007', details: 'Chief Guest and Convocation Address at the 11th Convocation of Sherubtse College.' },
  { country: 'Israel', year: '2007', details: 'Participated in the 18th Management of Higher Education Institutions Seminar at Galilee College.' },
  { country: 'USA', year: '2011', details: 'Boston: Participated in "Delivering Information Services (DIS)" program at Harvard Business School.' },
  { country: 'Hungary', year: '2012', details: 'Budapest: Presented "Shifting paradigms in IT Training in B-Schools" at the AWBMAMD conference.' },
];

const ACADEMIC_BEYOND_DU = [
  { title: 'UGC Expert Committee Member', desc: 'Visited O.P. Jindal Global University (2017), Jagran Lakecity University (2017), Vishwakarma University (2017), Shobhit University (2021), and University of Engineering and Management, Jaipur (2021).' },
  { title: 'Selection Committees', desc: 'Member for faculty/director appointments at IIM Shillong, Jammu, Bodhgaya, Rohtak; MDI Gurgaon; MNIT Jaipur; Central University of Haryana; IMT Ghaziabad; NIT Warangal; Panjab University; IIFT; BITS Pilani; GGSIP University.' },
  { title: 'Government Boards', desc: 'Member of Selection Committee for Directors in Ministry of Electronics & IT (MeitY); National Board of Accreditation team for AICTE (NIT Warangal & Datta Meghe Institute).' },
  { title: 'Other Roles', desc: 'Adviser in Personality Test Board for UPSC Civil Services; Member of Board of Governors at Graphic Era Deemed University; Member of Academic Council at Guru Gobind Singh Indraprastha University (and Ombudsperson) and Manav Rachna University; Visitor’s Nominee for Central University of Punjab.' },
];

const CORP_FMS = [
  { title: 'Head and Dean', desc: 'Faculty of Management Studies (2014–2017).' },
  { title: 'Committees', desc: 'Member of all FMS Committees; chaired sessions for FMS Conventions and Workshops.' },
  { title: 'Curriculum Development', desc: 'Single-handedly developed "Information Technology Management" for all MBA Programmes since 1985.' },
  { title: 'Institutional Reform', desc: 'Led major academic, placement, and infrastructure reforms as Head & Dean.' },
  { title: 'FMS Alumni Association', desc: 'Founder Secretary; registered the Society in 1998. Grown to 6,800 Life Members with 9,600 addresses and regional chapters in Mumbai, Chennai, Hyderabad, Bangalore, Dubai, Singapore, and London.' },
];

const CORP_DU = [
  { title: 'Systems Development', desc: 'Central registration for Hostel System (1988–1993); Payroll and Records for Mansarowar Hostel and University Hostel for Women.' },
  { title: 'Leadership Roles', desc: 'Chairman of Managing Committee for Gwyer Hall and Jubilee Hall; Resident Tutor (1987–1994).' },
  { title: 'University Administration', desc: 'Dean (Alumni) 2006–2008; Dean (Examinations) 2006–2009; Dean (Re-engineering).' },
  { title: 'Committees', desc: 'Member of Executive Council Nominee for selection of Principals/Professors at SRCC, Shaheed Sukhdev College, Ramjas, Hansraj, and many others. Member of University Foundation Day Awards (2017, 2018).' },
];

const INDUSTRY_EXPOSURE = [
  { title: 'Career Start', desc: 'Post-MBA at Tata Consultancy Services (TCS).' },
  { title: 'ERNET India', desc: 'Member of the Executive Committee (Ministry of Communications & IT).' },
  { title: 'Tata Sons', desc: 'Panel Member for Tata Business Leadership Award (2014, 2016) and Tata Innovista (2015).' },
  { title: 'P.C. Jeweller Ltd', desc: 'Independent Director for over 10 years (DIN: 00625700).' },
  { title: 'Government Case Studies', desc: 'Developed case studies for Department of Administrative Reforms (CROPSAP - Maharashtra and e-BhuGyan - Bihar) that won Prime Minister’s Awards.' },
  { title: 'Technical Evaluation', desc: 'Member of committees for Ministry of Agriculture, Ministry of Coal, Ministry of Health (Health Information Platform), and Ministry of MSME (Lean Manufacturing).' },
  { title: 'MeitY Projects', desc: 'Chairperson/Member of PSRG Review Committee for projects at IIM Bangalore, CDAC-Pune, Tata Memorial Hospital, and HCG Cancer Centre.' },
];

const YOUTUBE_LINKS = [
  'https://www.youtube.com/embed/FDctObGU_nA',
  'https://www.youtube.com/embed/055w4IG6lgo'
];

export default function ExposurePage() {
  return (
    <>
      {/* ── Page Hero ─────────────────────────── */}
      <section className="hero-bg pt-32 pb-20 text-center">
        <div className="container-custom">
          <span className="inline-block mb-4 px-4 py-1 rounded-full glass border border-border text-xs text-gold-400 font-semibold tracking-widest uppercase">
            Experience
          </span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
            Administrative & <span className="text-gradient">Industry Exposure</span>
          </h1>
          <p className="text-muted max-w-3xl mx-auto">
            A comprehensive overview of consultancy assignments, international academic exposure, and significant contributions to university and corporate governance.
          </p>
        </div>
      </section>

      {/* ── International Exposure ──────────────── */}
      <section className="section-padding bg-surface">
        <div className="container-custom max-w-5xl">
          <SectionTitle eyebrow="Global Reach" title="International Exposure" subtitle="Invited talks, visiting faculty roles, and keynotes across the globe." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INTERNATIONAL.map((item, i) => (
              <div key={i} className="bg-card p-6 rounded-2xl shadow-sm border border-border hover:shadow-card transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center">
                    <Globe2 className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground">{item.country}</h3>
                    <span className="text-xs font-bold text-gold">{item.year}</span>
                  </div>
                </div>
                <p className="text-sm text-muted leading-relaxed">{item.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Industry & Consultancy ──────────────── */}
      <section className="section-padding bg-background">
        <div className="container-custom max-w-6xl">
          <SectionTitle eyebrow="Corporate" title="Industry & Consultancy" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-10">
            {/* Consultancy */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Briefcase className="w-7 h-7 text-gold" />
                <h3 className="font-serif text-2xl font-bold text-foreground">Consultancy Assignments</h3>
              </div>
              <div className="space-y-4">
                {CONSULTANCY.map((item, i) => (
                  <div key={i} className="p-5 rounded-xl border border-border bg-card">
                    <h4 className="font-bold text-foreground text-lg mb-1">{item.org}</h4>
                    <p className="text-sm text-muted">{item.role}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Industry Exposure */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Building2 className="w-7 h-7 text-gold" />
                <h3 className="font-serif text-2xl font-bold text-foreground">Industry Exposure</h3>
              </div>
              <ul className="space-y-4">
                {INDUSTRY_EXPOSURE.map((item, i) => (
                  <li key={i} className="flex gap-3 items-start p-4 border border-border rounded-xl hover:bg-card transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-foreground block mb-1">{item.title}</span>
                      <span className="text-sm text-muted">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Academic Contributions ──────────────── */}
      <section className="section-padding bg-background text-foreground">
        <div className="container-custom max-w-5xl">
          <SectionTitle eyebrow="Governance" title="Academic & Institutional Contributions" light />
          
          <div className="space-y-12">
            {/* DU */}
            <div className="glass border border-border rounded-3xl p-8">
              <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
                <Landmark className="w-6 h-6 text-gold-400" />
                <h3 className="font-serif text-2xl font-bold">Contribution to Corporate Life of University of Delhi</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {CORP_DU.map((item, i) => (
                  <div key={i}>
                    <h4 className="font-bold text-gold-400 mb-1">{item.title}</h4>
                    <p className="text-sm text-muted">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* FMS */}
            <div className="glass border border-border rounded-3xl p-8">
              <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
                <GraduationCap className="w-6 h-6 text-gold-400" />
                <h3 className="font-serif text-2xl font-bold">Contribution to Corporate Life of FMS-DU</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {CORP_FMS.map((item, i) => (
                  <div key={i}>
                    <h4 className="font-bold text-gold-400 mb-1">{item.title}</h4>
                    <p className="text-sm text-muted">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Beyond DU */}
            <div className="glass border border-border rounded-3xl p-8">
              <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
                <Building2 className="w-6 h-6 text-gold-400" />
                <h3 className="font-serif text-2xl font-bold">Academic Involvement Beyond DU</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {ACADEMIC_BEYOND_DU.map((item, i) => (
                  <div key={i}>
                    <h4 className="font-bold text-gold-400 mb-1">{item.title}</h4>
                    <p className="text-sm text-muted">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── External Links (Videos) ─────────────── */}
      <section className="section-padding bg-surface">
        <div className="container-custom max-w-5xl">
          <SectionTitle eyebrow="Media" title="External Links & Talks" subtitle="Selected recorded talks and public presentations available online." />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {YOUTUBE_LINKS.map((url, i) => (
              <div key={i} className="aspect-video bg-navy-900 rounded-2xl overflow-hidden shadow-card border border-border">
                <iframe
                  className="w-full h-full"
                  src={url}
                  title={`YouTube video player ${i + 1}`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* ── CTA ──────────────────────────────── */}
      <section className="py-20 bg-card border-t border-border text-center">
        <div className="container-custom">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Want to Collaborate?</h2>
          <p className="text-muted mb-8 max-w-xl mx-auto">Reach out to discuss academic collaborations, speaking engagements, or advisory board roles.</p>
          <AnimatedButton href="/contact" variant="primary" size="lg" icon id="exposure-cta">
            Contact Prof. Singla
          </AnimatedButton>
        </div>
      </section>
    </>
  );
}
