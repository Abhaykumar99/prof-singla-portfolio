// ─── Site-wide constants & data ───────────────────────────────────────────────

export const SITE = {
  name:        'Prof. M.L. Singla',
  title:       'Prof. M.L. Singla | IT Management Expert & Academic',
  description: 'Senior Professor of IT Management at FMS, University of Delhi. 40+ years of expertise in Information Systems, BPR, e-Governance, and Strategic IT Management.',
  phone:       '011-27667555',
  mobile:      '9811278555',
  email:       'mlsingla58@gmail.com',
  emailFms:    'mlsingla@fms.edu',
  whatsapp:    'https://api.whatsapp.com/send?phone=919811278555',
  linkedin:    'https://www.linkedin.com/in/mlsingla58/',
  twitter:     'https://twitter.com/drmlsingla',
  workplace:   'Faculty of Management Studies, University of Delhi, Delhi (110007), India',
  residence:   '23/4, Cavalry Lines, Delhi University Campus, Delhi – 110007',
};

export const NAV_LINKS = [
  { href: '/about',     label: 'Profile'                               },
  { href: '/research',  label: 'Research & Publications'               },
  { href: '/exposure',  label: 'Administrative & Industry Exposure'    },
  { href: '/services',  label: 'Professional Offerings'                },
  { href: '/contact',   label: 'Contact Me'                            },
  { href: '/gallery',   label: 'Photo Gallery'                         },
];

export const STATS = [
  { value: 1,    suffix: '',  label: 'IBM Faculty Award' },
  { value: 3,    suffix: '',  label: 'Dean Roles at DU'  },
  { value: 20,   suffix: '+', label: 'Global Conferences' },
  { value: 40,   suffix: '+', label: 'Years at FMS'       },
];

export const SPECIALIZATIONS = [
  {
    icon: 'Monitor',
    title: 'IT Management',
    description: 'Strategic planning and management of IT resources for organisational excellence.',
  },
  {
    icon: 'RefreshCw',
    title: 'Business Process Re-engineering',
    description: 'Redesigning workflows to achieve dramatic improvements in performance and efficiency.',
  },
  {
    icon: 'BarChart2',
    title: 'Management Information Systems',
    description: 'Designing and implementing systems that provide decision-relevant information.',
  },
  {
    icon: 'Globe',
    title: 'e-Governance',
    description: 'Leveraging technology to improve government processes and citizen services.',
  },
  {
    icon: 'Users',
    title: 'CRM / SCM',
    description: 'Customer Relationship and Supply Chain Management strategy and implementation.',
  },
  {
    icon: 'Brain',
    title: 'Decision Support Systems',
    description: 'Building analytical tools that empower leadership decision-making at all levels.',
  },
];

export const SERVICES = [
  {
    icon: 'GraduationCap',
    title: 'FMS Edge',
    description: 'Short-term modular programmes (20–25 hrs each) for FMS MBA students covering areas beyond conventional curriculum.',
    href: '/services#fms-edge',
    tag: 'Academic',
  },
  {
    icon: 'Tv',
    title: 'FMS Live',
    description: 'Live interactive sessions bridging academic knowledge and real-world industry applications for management students.',
    href: '/services#fms-live',
    tag: 'Academic',
  },
  {
    icon: 'TrendingUp',
    title: 'Management Development Programs',
    description: 'Customised training and development programmes for corporates, PSUs, and government organisations.',
    href: '/services#mdp',
    tag: 'Corporate',
  },
  {
    icon: 'Target',
    title: 'Career Monitoring for School Kids',
    description: 'Mentoring and guidance to students navigating educational pathways and career options.',
    href: '/services#career',
    tag: 'Mentoring',
  },
  {
    icon: 'Briefcase',
    title: 'Consulting for SME Organisations',
    description: 'Management process consultancy — IT strategy, process improvement, and organisational efficiency for SMEs.',
    href: '/services#sme',
    tag: 'Consulting',
  },
  {
    icon: 'Recycle',
    title: 'India Reuse',
    description: 'Sustainability-focused initiative promoting reuse and circular economy principles in organisations.',
    href: '/services#india-reuse',
    tag: 'Initiative',
  },
];

export const RESEARCH_PROJECTS = [
  {
    title: 'Use of Executive Information System as a Management Tool',
    funder: 'University Grants Commission (UGC)',
    description: 'Status report on Indian Manufacturing & Services Industry.',
  },
  {
    title: 'Developing IT Leadership in ONGC',
    funder: 'Oil & Natural Gas Corporation Ltd.',
    description: 'Research project developing IT leadership capabilities within ONGC.',
  },
  {
    title: 'Dimensioning IT Potential in Delhi Development Authority',
    funder: 'Delhi Development Authority (DDA)',
    description: 'Large-scale research project measuring and optimising IT potential.',
  },
  {
    title: 'Adult and Continuing Education: An e-Learning Approach',
    funder: 'Ministry of HRD, Government of India',
    description: 'Research on digital delivery of adult and continuing education.',
  },
];

export const PHD_SCHOLARS = [
  'Dr. Rajesh Bheda (2002)',
  'Dr. Ahmad Ali Mohammed (2004)',
  'Dr. C.S. Arora, AMU Aligarh',
  'Dr. Reena Sethi (2007)',
  'Dr. Harman Preet Singh (2011)',
  'Dr. Mojtaba Pour Salimi (2012)',
  'Dr. Anuj K. Srivastava (2016)',
  'Dr. Navneet Kr. Sharma (2017)',
  'Dr. Sandeep Goyal (2018)',
  'Dr. Apoorv Durga (2018)',
  'Dr. Virander Kumar (2019)',
  'Dr. Apeksha Hooda (2021)',
  'Dr. Praveen Kumar (2022)',
];

export const FAQS = [
  {
    question: 'What consulting services does Prof. Singla offer?',
    answer:
      'Prof. Singla offers management process consultancy to small and medium businesses and academic institutions — specifically in IT strategy, business process improvement, organisational re-engineering, and information systems planning.',
  },
  {
    question: 'Who can enrol in the FMS Edge programmes?',
    answer:
      'FMS Edge modules are open to FMS MBA (Full-Time) Year II students, free of charge. Enrolment is limited to 30 students per module. Upon successful completion, participants receive a certificate they may use in their CV.',
  },
  {
    question: 'Does Prof. Singla provide mentoring to students?',
    answer:
      'Yes. Prof. Singla is passionate about providing mentoring support to young students regarding educational opportunities, career planning, and academic processes — including school-level career monitoring.',
  },
  {
    question: 'What Management Development Programs are available?',
    answer:
      'Prof. Singla designs and delivers customised MDPs for corporate teams, PSUs, and government bodies, covering IT management, BPR, organisational efficiency, and leadership effectiveness.',
  },
  {
    question: 'What is the IBM Faculty Award that Prof. Singla received?',
    answer:
      'In 2008, Prof. Singla was awarded the prestigious IBM Faculty Award following an international evaluation for his research on "BPR or BPM: Way Ahead for India!" — a recognition of outstanding research in business process management.',
  },
  {
    question: 'How can I reach Prof. Singla for consultancy inquiries?',
    answer:
      'You can contact Prof. Singla via phone at 011-27667555, mobile/WhatsApp at 9811278555, or email at mlsingla58@gmail.com. Alternatively, fill in the contact form on this website and he will respond promptly.',
  },
];

export const TESTIMONIALS = [
  {
    name:       'Dr. Harman Preet Singh',
    role:       'PhD Scholar (2011) — IT Management',
    quote:      'Prof. Singla\'s guidance was transformative. His deep domain knowledge and structured mentoring approach shaped my entire research career in IT management.',
    initials:   'HS',
  },
  {
    name:       'Dr. Apeksha Hooda',
    role:       'PhD Scholar (2021) — University of Delhi',
    quote:      'Working under Prof. Singla\'s supervision was an incredible learning experience. He brings clarity, patience and intellectual rigour to every research discussion.',
    initials:   'AH',
  },
  {
    name:       'Senior MBA Alumnus',
    role:       'FMS-DU MBA Graduate',
    quote:      'The FMS Edge programme Prof. Singla conceptualised gave us a real competitive advantage in placements. It addressed skill gaps no conventional curriculum covers.',
    initials:   'SA',
  },
  {
    name:       'SME Business Owner',
    role:       'Consulting Client — IT Strategy',
    quote:      'Prof. Singla\'s process audit and IT roadmap completely transformed how we operate. His practical recommendations yielded measurable efficiency gains within months.',
    initials:   'BO',
  },
];
