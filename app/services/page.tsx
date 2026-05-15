import type { Metadata } from 'next';
import { GraduationCap, Tv, TrendingUp, Target, Briefcase, Recycle, CheckCircle2, ChevronRight, Mail } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import AnimatedButton from '@/components/ui/AnimatedButton';

export const metadata: Metadata = {
  title: 'Professional Offerings | Prof. M.L. Singla',
  description: 'Explore FMS Edge, Management Development Programs, SME Consulting, Career Mentoring and more services offered by Prof. M.L. Singla.',
};

const SERVICES_DATA = [
  {
    id: 'fms-edge',
    icon: GraduationCap,
    title: 'FMS Edge',
    tag: 'Academic Programme',
    sections: [
      { heading: 'Concept', type: 'text', content: 'Modular inputs for FMS students going beyond standard MBA curriculum to meet industry requirements.' },
      { heading: 'Facilitators', type: 'text', content: 'Experienced professionals with a passion for the subject.' },
      { heading: 'Objectives', type: 'text', content: 'Familiarize students with unconventional management practices and develop well-rounded personalities.' },
      { heading: 'Delivery', type: 'text', content: '20–25 hours per module, held on weekends. Formal dress code required.' },
      { heading: 'Attendance Rules', type: 'list', items: [
        'Open to FMS MBA(FT)-II students free of charge.',
        'Max 30 students per module; only one module at a time per student.',
        'Mandatory attendance for all sessions.',
        'Certificate issued upon completion for CV/placement use.'
      ]},
      { heading: 'Proposed Modules (Past Conducted)', type: 'list', items: [
        'Rural Marketing and Social Businesses',
        'Enhancing Workplace Effectiveness',
        'Consulting Landscape',
        'Retail Banking'
      ]}
    ],
    contact: 'mlsingla58@gmail.com'
  },
  {
    id: 'fms-live',
    icon: Tv,
    title: 'FMS Live',
    tag: 'Interactive Projects',
    sections: [
      { heading: 'Concept', type: 'text', content: 'Short-term live projects connecting MBA students with the corporate sector for real-life problem-solving.' },
      { heading: 'Execution', type: 'text', content: 'Selection handled by FMS Faculty (FMS-SPOC) and Company representative (ORG-SPOC).' },
      { heading: 'Project Delivery', type: 'list', items: [
        'Duration: 6–10 weeks with specified deliverables.',
        'No more than one project simultaneously.',
        'Cannot be done at the cost of primary MBA requirements (Placement/exams).',
        'Certificate issued upon successful closure to be included in CV.'
      ]},
      { heading: 'Financial Obligations (Sponsoring Organization)', type: 'list', items: [
        'Total Cost: Rs. 60,000.',
        'Student Reimbursement: Rs. 40,000 (out-of-pocket for project duration).',
        'FMSAA Contribution: Rs. 10,000 for student amenities/FMS upkeep.',
        'Administrative Contribution: Rs. 10,000.',
        'Note: Out-station travel for students/faculty borne by the organization.'
      ]}
    ],
    contact: 'mlsingla58@gmail.com'
  },
  {
    id: 'mdp',
    icon: TrendingUp,
    title: 'Management Development Programmes (MDP)',
    tag: 'Corporate Training',
    sections: [
      { heading: 'Experience', type: 'text', content: 'Over 35 years involving Need Assessment, Design, Development, and Conduct for Government, Public Sector, and Corporate sectors.' },
      { heading: 'Roles', type: 'list', items: [
        'Former Dean-FMS, responsible for 100+ MDPs (2 to 4 weeks duration).',
        'Faculty Resource for FMS-DU since 1985.',
        'Independent resource for: PNB, SBI, BPCL, Nokia, Think Inc, Skill Development Fund (Sri Lanka), IOCL, etc.'
      ]},
      { heading: 'Key Program Coordination', type: 'list', items: [
        'General Management for ONGC.',
        'Cost Effectiveness for ONGC.',
        'Strategic Management of IT & BPR for IS Executives.',
        'Computer Application in Finance for ONGC.'
      ]},
      { heading: 'Specific Specialized Programs', type: 'list', items: [
        'PC Skills for Women Managers (sponsored by Dept. of Electronics, Govt. of India).',
        'Project Management training for Senior Managers.',
        'Programs for NABM, Appster, Britannia Industries, GAIL(I) Ltd, IRCTC, OFB-NADP, and NHPC Ltd.'
      ]}
    ],
    contact: 'mlsingla58@gmail.com'
  },
  {
    id: 'career-monitoring',
    icon: Target,
    title: 'Career Monitoring for School Kids',
    tag: 'Mentoring',
    sections: [
      { heading: 'Philosophy', type: 'text', content: 'Based on "Guru-Kul" philosophy to provide hand-holding and guidance for students and parents across diverse geographies.' },
      { heading: 'Value Proposition', type: 'list', items: [
        'Discussing interest areas of child and parent.',
        'Developing alternative choices for the ward.',
        'Preparing a road map for top preferences.',
        'Providing hand-holding through the entire process.',
        'Creating long-term relationships for future education road maps.'
      ]}
    ],
    contact: 'mlsingla58@gmail.com'
  },
  {
    id: 'sme-consulting',
    icon: Briefcase,
    title: 'Consulting Services for SME Organizations',
    tag: 'Business Consulting',
    sections: [
      { heading: 'Philosophy', type: 'text', content: 'Focusing on the unique challenges of first-generation SME initiatives in India, emphasizing succession grooming and corporate governance.' },
      { heading: 'Value Proposition', type: 'list', items: [
        'Understanding the business and developing Control Dashboards.',
        'Regulatory compliance timelines.',
        'Work-life balance practices for promoters.',
        'Developing business processes for futuristic growth.',
        'Management of MIS dashboards and information controls.',
        'Training key functionaries and grooming the next line of succession.',
        'Ethical Business Practices.'
      ]}
    ],
    contact: 'mlsingla58@gmail.com'
  },
  {
    id: 'india-reuse',
    icon: Recycle,
    title: 'India Reuse',
    tag: 'Sustainability',
    sections: [
      { heading: 'Mission', type: 'text', content: 'Bridging the gap between "haves" and "have-nots" by procuring surplus serviceable items (appliances, furniture, clothing) and passing them to needy families.' },
      { heading: 'Process', type: 'list', items: [
        'Team contacts families with surplus functional items.',
        'Items are obtained, maintained, and cleaned.',
        'Operational items are offered to needy families/individuals.'
      ]},
      { heading: 'Rules & Requirements', type: 'list', items: [
        'Requirement: Recipients must provide a copy of their Aadhar Card.',
        'Limit: One item per year per Aadhar Card.',
        'Note: Non-functional or unhygienic items are rejected as trash.'
      ]}
    ],
    contact: 'mlsingla58@gmail.com'
  }
];

export default function ServicesPage() {
  return (
    <>
      {/* ── Hero ──────────────────────────────── */}
      <section className="hero-bg pt-32 pb-20 text-center">
        <div className="container-custom">
          <span className="inline-block mb-4 px-4 py-1 rounded-full glass border border-border text-xs text-gold-400 font-semibold tracking-widest uppercase">
            Offerings
          </span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
            Professional <span className="text-gradient">Offerings</span>
          </h1>
          <p className="text-muted max-w-3xl mx-auto">
            From academic enrichment programmes like FMS Edge to corporate consulting, SME advisory, and societal initiatives like India Reuse.
          </p>
        </div>
      </section>

      {/* ── Services ──────────────────────────── */}
      <section className="section-padding bg-background">
        <div className="container-custom max-w-5xl space-y-16">
          {SERVICES_DATA.map(({ id, icon: Icon, title, tag, sections, contact }, i) => (
            <div
              id={id}
              key={id}
              className="bg-card rounded-3xl p-8 md:p-12 shadow-card border border-border"
            >
              {/* Header */}
              <div className="flex flex-col md:flex-row items-start md:items-center gap-6 border-b border-border pb-8 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-background flex items-center justify-center flex-shrink-0">
                  <Icon className="w-8 h-8 text-foreground" />
                </div>
                <div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-gold-50 text-gold-600 border border-gold-200 uppercase tracking-wider mb-2 inline-block">
                    {tag}
                  </span>
                  <h2 className="font-serif text-3xl font-bold text-foreground">{title}</h2>
                </div>
              </div>

              {/* Content Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                {sections.map((sec, j) => (
                  <div key={j} className={sec.type === 'list' && sec.items && sec.items.length > 3 ? 'md:col-span-2' : ''}>
                    <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                      <ChevronRight className="w-4 h-4 text-gold" />
                      {sec.heading}
                    </h4>
                    
                    {sec.type === 'text' ? (
                      <p className="text-sm text-muted leading-relaxed bg-surface p-4 rounded-xl border border-border">
                        {sec.content}
                      </p>
                    ) : (
                      <ul className="space-y-3 bg-surface p-4 rounded-xl border border-border">
                        {sec.items?.map((pt: string, k: number) => (
                          <li key={k} className="flex items-start gap-3 text-sm text-muted">
                            <CheckCircle2 className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                            <span dangerouslySetInnerHTML={{ __html: pt.replace(/Rs\. \d+,\d+/g, '<strong>$&</strong>') }} />
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>

              {/* Contact Footer */}
              <div className="mt-8 pt-6 border-t border-border flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold" />
                <span className="text-sm text-muted">Contact: </span>
                <a href={`mailto:${contact}`} className="text-sm font-semibold text-foreground hover:text-gold transition-colors">
                  {contact}
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────── */}
      <section className="py-20 bg-background text-center">
        <div className="container-custom">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Discuss an Engagement</h2>
          <p className="text-muted mb-8 max-w-xl mx-auto">
            If you are interested in FMS Edge modules, corporate MDPs, or consulting advisory, get in touch today.
          </p>
          <AnimatedButton href="/contact" variant="gold" size="lg" icon id="services-cta">
            Contact Prof. Singla
          </AnimatedButton>
        </div>
      </section>
    </>
  );
}
