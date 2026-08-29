import { Project, ServiceItem, SkillGauge, ExperienceItem } from '../types';
import vinothPortrait from '../assets/images/WhatsApp Image 2026-06-15 at 8.07.29 PM.jpeg';

export const PERSONAL_INFO = {
  name: 'Vinoth Elango',
  title: 'Front End Developer (Webflow)',
  tagline: 'Any type of custom website available — Specialising in SaaS, E-Commerce, B2B, Fintech, Portfolio & Custom Web Applications.',
  summary:
    'I am a motivated Front-End Developer skilled in React, HTML, CSS, JavaScript, and Webflow. Any type of custom website is available for design and development: SaaS platforms, E-Commerce stores, B2B portals, Fintech solutions, creative portfolios, CMS-driven business hubs, and custom web applications. I have extensive experience in developing responsive websites, admin panels, and modern user interfaces with a focus on speed, conversions, and pristine user experience.',
  avatar: vinothPortrait,
  email: 'vinothknp22@gmail.com',
  phone: '+91 93842 73515',
  location: '5/67, Amman Kovil Street, Kamanaickenpalayam, Palladam TK, Tirupur DT, India',
  website: 'https://vinothelango.netlify.app/',
  availability: 'Available for Freelance & Full-time Roles',
  experienceCount: '1+',
  projectsCount: '8+',
  clientSatisfaction: '100%',
  websiteTypesAvailable: [
    'SaaS Websites',
    'E-Commerce Stores',
    'B2B Corporate Sites',
    'Fintech Platforms',
    'Personal & Agency Portfolios',
    'High-Converting Landing Pages',
    'Webflow CMS Blogs & Directories',
    'Custom Web Applications',
  ],
  socials: {
    github: 'https://github.com/vinothelango',
    linkedin: 'https://www.linkedin.com/in/vinoth-elango07/',
    webflow: 'https://vinothelango.netlify.app/',
    email: 'mailto:vinothknp22@gmail.com',
  },
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'webflow-dev',
    title: 'Webflow Website Development',
    description:
      'Transforming Figma designs into pixel-perfect, responsive and production-ready Webflow websites with clean class naming and modern layout structures.',
    iconName: 'Globe',
    points: ['Pixel-Perfect Layouts', 'Client-First Naming', 'Cross-Device Responsiveness'],
  },
  {
    id: 'figma-to-webflow',
    title: 'Figma to Webflow Development',
    description:
      'Converting complex UI/UX designs into fully responsive desktop, tablet, and mobile breakpoints without losing a single pixel of design integrity.',
    iconName: 'Layout',
    points: ['1:1 Design Fidelity', 'Breakpoint Optimization', 'Typography & Spacing Scale'],
  },
  {
    id: 'saas-b2b',
    title: 'SaaS & B2B Website Development',
    description:
      'Building high-converting SaaS landing pages, feature showcases, pricing comparison calculators, and interactive product demonstration sections.',
    iconName: 'Layers',
    points: ['Feature Grids & Matrices', 'Interactive Calculators', 'Conversion-Focused UX'],
  },
  {
    id: 'fintech-dev',
    title: 'Fintech & Business Websites',
    description:
      'Crafting professional, high-trust, responsive web experiences for fintech platforms, corporate institutions, and financial services.',
    iconName: 'ShieldCheck',
    points: ['Institutional Aesthetics', 'Interactive Data Panels', 'High-Trust UX'],
  },
  {
    id: 'cms-architecture',
    title: 'Webflow CMS Architecture',
    description:
      'Designing scalable CMS collections, dynamic template pages, multi-filter blog engines, case study hubs, and dynamic content systems.',
    iconName: 'Database',
    points: ['Dynamic CMS Collections', 'Custom Filtering & Search', 'Automated Templates'],
  },
  {
    id: 'maintenance-optimization',
    title: 'Website Maintenance & Speed',
    description:
      'Custom JavaScript/CSS logic, Zoho & HubSpot form integrations, SEO auditing, page speed optimization, and regular website corrections.',
    iconName: 'Zap',
    points: ['Zoho & HubSpot Forms', 'SEO & Core Web Vitals', 'Bug Fixes & Tweaks'],
  },
];

export const SKILL_GAUGES: SkillGauge[] = [
  {
    name: 'Figma to Webflow',
    percentage: 100,
    label: '100%',
    icon: 'Figma',
  },
  {
    name: 'Webflow Development',
    percentage: 100,
    label: '100%',
    icon: 'Globe',
  },
  {
    name: 'HTML5 / CSS3 / JS',
    percentage: 95,
    label: '95%',
    icon: 'Code2',
  },
  {
    name: 'Webflow CMS',
    percentage: 90,
    label: '90%',
    icon: 'Database',
  },
  {
    name: 'React.js & APIs',
    percentage: 85,
    label: '85%',
    icon: 'Atom',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Hypergrow',
    role: 'Webflow Developer',
    period: '07/2025 – Present',
    type: 'Full-Time',
    responsibilities: [
      'Developed responsive SaaS websites and business platforms using Webflow with modern UI/UX design principles.',
      'Built dynamic CMS-driven pages for product features, pricing, blogs, FAQs, and case studies.',
      'Designed interactive user interfaces including dashboards, calculators, sliders, modals, and animated sections.',
      'Implemented mobile-first responsive layouts for better user experience across all devices.',
      'Integrated custom HTML, CSS, JavaScript, Zoho Forms, analytics tools, and third-party services.',
      'Worked on SEO optimization, page speed improvement, accessibility, and website performance enhancements.',
    ],
  },
  {
    company: 'IT Boomi Innovations',
    role: 'Frontend Developer Intern',
    period: '03/2025 – 07/2025',
    type: 'Internship',
    responsibilities: [
      'Collaborated with the team to implement UI features and improve user experience.',
      'Contributed to building responsive web pages and React components.',
      'IT Boomi Innovations is a technology company focused on software solutions.',
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Commerce (B.Com CA)',
    institution: 'Government Arts College Coimbatore',
    location: 'Coimbatore, India',
    period: '08/2020 – 05/2023',
  },
  {
    degree: 'HSC',
    institution: 'SCM Higher Secondary School, Vadambacheri',
    location: 'Coimbatore, India',
    period: '06/2019 – 03/2020',
  },
];

export const LANGUAGES = [
  { name: 'Tamil', level: 'Native', dots: 5 },
  { name: 'English', level: 'Proficient', dots: 4 },
  { name: 'Kannada', level: 'Proficient', dots: 4 },
];

export const PROJECTS: Project[] = [
  {
    id: 'jerhr',
    title: 'JerHR Group',
    subtitle: 'HR Technology Platform',
    category: 'SaaS & B2B',
    displayCategory: 'HR Tech Platform',
    description:
      'Comprehensive HR technology platform website with responsive Webflow development, modern corporate styling, feature comparison modules, and business-focused UX.',
    role: 'Webflow Developer',
    features: [
      'Comprehensive HR solutions portal',
      'Interactive ROI calculator for enterprise clients',
      'Dynamic CMS team profiles and resource center',
      'Clean accessibility and WCAG contrast conformance',
    ],
    techStack: ['Webflow', 'Webflow CMS', 'JavaScript', 'Zoho Forms', 'Figma'],
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80',
    link: 'https://jerhrgroup.com/',
    metrics: 'Custom ROI Calculator',
    isFeatured: true,
  },
  {
    id: 'compbldr-ai',
    title: 'CompBLDR.ai',
    subtitle: 'SaaS Platform Website',
    category: 'SaaS & B2B',
    displayCategory: 'SaaS & B2B Platform',
    description:
      'Modern responsive SaaS platform website built with business-focused UX, pixel-perfect Figma conversion, interactive pricing tier toggles, and seamless lead capture forms.',
    role: 'Webflow Developer',
    features: [
      'Pixel-perfect Figma to Webflow conversion',
      'Interactive pricing matrix with annual/monthly switch',
      'Custom lead capture form with validation',
      'Tablet and mobile fluid responsiveness',
    ],
    techStack: ['Webflow', 'HTML5/CSS3', 'JavaScript', 'HubSpot Integration', 'Figma'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    link: 'https://compbldr.ai/',
    metrics: '100% Responsive',
    isFeatured: true,
  },
  {
    id: 'trainery-ai',
    title: 'TraineryAI',
    subtitle: 'AI-Powered SaaS Platform',
    category: 'AI SaaS',
    displayCategory: 'AI SaaS Platform',
    description:
      'AI-powered SaaS platform featuring modern SaaS UI, Webflow development, fluid micro-animations, interactive feature tabs, dynamic CMS collections, and SEO-focused semantic structure.',
    role: 'Lead Webflow Developer & Front-End Specialist',
    features: [
      'Custom animated feature breakdown tabs',
      'AI workflow interaction showcase',
      'Dynamic CMS for customer case studies',
      'High-speed Webflow hosting & SEO optimization',
    ],
    techStack: ['Webflow', 'Custom JavaScript', 'Webflow CMS', 'CSS3 Animations', 'Figma'],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    link: 'https://trainery.ai/',
    metrics: '99+ PageSpeed Score',
    isFeatured: true,
  },
  {
    id: 'performspark-ai',
    title: 'PerformSpark.ai',
    subtitle: 'SaaS Platform Website',
    category: 'SaaS & B2B',
    displayCategory: 'SaaS Platform Website',
    description:
      'High-conversion SaaS platform website featuring dark-mode luxury aesthetics, interactive product demonstration modules, smooth scroll transitions, and dynamic customer testimonial carousels.',
    role: 'Webflow & Front-End Developer',
    features: [
      'Dynamic interactive dashboard preview',
      'Custom Webflow slider with touch swipe',
      'Client-First architecture & utility classes',
      'Fast loading hero video and graphics',
    ],
    techStack: ['Webflow', 'Custom CSS', 'JavaScript', 'Figma', 'SEO'],
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
    link: 'https://performspark.ai/',
    metrics: '40% Higher Conversion',
    isFeatured: true,
  },
  {
    id: 'secmark',
    title: 'Secmark.in',
    subtitle: 'Fintech Corporate Website',
    category: 'Fintech',
    displayCategory: 'Fintech Platform',
    description:
      'Fintech platform website developed with a highly professional, trustworthy, and business-focused approach. Built to convey security, enterprise credibility, and rapid financial data accessibility.',
    role: 'Webflow & Front-End Developer',
    features: [
      'Corporate compliance and security showcase',
      'Interactive service breakdown and advisory grids',
      'Optimized asset loading & crisp vector typography',
      'Multi-device responsive navigation structure',
    ],
    techStack: ['Webflow', 'HTML5', 'CSS3', 'JavaScript', 'Fintech UX'],
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80',
    link: 'https://www.secmark.in/',
    metrics: 'Enterprise Grade',
    isFeatured: true,
  },
  {
    id: 'codifi',
    title: 'Codifi.in',
    subtitle: 'Fintech Website Maintenance & Corrections',
    category: 'Fintech',
    displayCategory: 'Fintech Maintenance & Corrections',
    description:
      'Fintech website where I worked on website maintenance, UI corrections, layout alignment bug fixes, performance optimization, and mobile responsive refinements.',
    role: 'Maintenance & Front-End Developer',
    features: [
      'Resolved cross-browser layout inconsistencies',
      'Repaired broken modal popups and form submissions',
      'Mobile viewport and touch responsiveness overhaul',
      'Optimized script execution order for faster First Contentful Paint',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Fintech UX', 'Performance Tuning'],
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1200&q=80',
    link: 'https://www.codifi.in/',
    metrics: 'Performance Enhanced',
  },
];
