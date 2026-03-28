// Portfolio Project Data Structure
export interface PortfolioProject {
  id: string;
  title: string;
  category: ProjectCategory;
  tags: string[];
  description: string;
  client?: string;
  industry: string;
  year: string;
  thumbnail: string;
  images?: string[];
  features: string[];
  technologies: string[];
  results?: {
    metric: string;
    value: string;
  }[];
  link?: string;
  caseStudyLink?: string;
  featured?: boolean;
}

export type ProjectCategory =
  | 'Web Development'
  | 'App Development'
  | 'Custom Software'
  | 'Digital Marketing'
  | 'E-Commerce'
  | 'UI/UX Design';

export interface ProjectFilter {
  label: string;
  value: ProjectCategory | 'All';
  count?: number;
}

// Portfolio Projects Data
export const portfolioProjects: PortfolioProject[] = [
  // --- Web Development ---
  {
    id: 'saas-dashboard',
    title: 'CloudMetrics SaaS Platform',
    category: 'Web Development',
    tags: ['Next.js', 'SaaS', 'Dashboard', 'React'],
    description: 'Full-stack SaaS platform with real-time analytics dashboard, multi-tenant architecture, and Stripe billing integration.',
    client: 'CloudMetrics',
    industry: 'SaaS / Analytics',
    year: '2024',
    thumbnail: '/portfolio/saas-dashboard.jpg',
    features: [
      'Multi-tenant architecture',
      'Real-time data visualisation',
      'Stripe subscription billing',
      'Role-based access control',
    ],
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe', 'Vercel'],
    results: [
      { metric: 'Load Time', value: '0.8s' },
      { metric: 'Lighthouse Score', value: '98' },
      { metric: 'Users at Launch', value: '1,200+' },
    ],
    featured: true,
  },
  {
    id: 'corporate-website',
    title: 'Nexora Corporate Website',
    category: 'Web Development',
    tags: ['Next.js', 'CMS', 'SEO', 'Animation'],
    description: 'High-performance marketing website with headless CMS, animated sections, and full technical SEO setup.',
    client: 'Nexora Group',
    industry: 'Professional Services',
    year: '2024',
    thumbnail: '/portfolio/corporate-site.jpg',
    features: [
      'Headless CMS (Sanity)',
      'Custom animation system',
      'Multi-language support',
      'SEO & structured data',
    ],
    technologies: ['Next.js', 'Sanity CMS', 'Framer Motion', 'Tailwind CSS'],
    results: [
      { metric: 'Organic Traffic', value: '+180%' },
      { metric: 'Bounce Rate', value: '-35%' },
      { metric: 'Core Web Vitals', value: 'All Green' },
    ],
    featured: true,
  },

  // --- App Development ---
  {
    id: 'fitness-app',
    title: 'FitTrack Mobile App',
    category: 'App Development',
    tags: ['React Native', 'iOS', 'Android', 'Health'],
    description: 'Cross-platform fitness tracking app with workout plans, progress charts, and wearable device integration.',
    client: 'FitTrack',
    industry: 'Health & Fitness',
    year: '2024',
    thumbnail: '/portfolio/fitness-app.jpg',
    features: [
      'Custom workout builder',
      'Apple Health & Google Fit sync',
      'Progress photo timeline',
      'Push notification reminders',
    ],
    technologies: ['React Native', 'Expo', 'Node.js', 'MongoDB'],
    results: [
      { metric: 'App Store Rating', value: '4.8/5' },
      { metric: 'Downloads', value: '12K+' },
      { metric: 'Daily Active', value: '4,500' },
    ],
    featured: true,
  },
  {
    id: 'delivery-app',
    title: 'SwiftDeliver Driver App',
    category: 'App Development',
    tags: ['Flutter', 'Maps', 'Real-time', 'Logistics'],
    description: 'Real-time delivery tracking app for drivers and customers — live GPS, route optimisation, and proof of delivery.',
    client: 'SwiftDeliver',
    industry: 'Logistics',
    year: '2024',
    thumbnail: '/portfolio/delivery-app.jpg',
    features: [
      'Live GPS tracking',
      'Route optimisation',
      'In-app chat',
      'Digital proof of delivery',
    ],
    technologies: ['Flutter', 'Google Maps API', 'Firebase', 'Node.js'],
    results: [
      { metric: 'Delivery Speed', value: '+30%' },
      { metric: 'Support Tickets', value: '-60%' },
      { metric: 'Driver Rating', value: '4.9/5' },
    ],
  },

  // --- Custom Software ---
  {
    id: 'crm-system',
    title: 'Propflow CRM System',
    category: 'Custom Software',
    tags: ['CRM', 'Real Estate', 'Dashboard', 'Automation'],
    description: 'Custom CRM for a real estate agency — pipeline management, automated follow-ups, and document generation.',
    client: 'Propflow Realty',
    industry: 'Real Estate',
    year: '2024',
    thumbnail: '/portfolio/crm-system.jpg',
    features: [
      'Visual deal pipeline',
      'Automated email follow-ups',
      'Document & contract generation',
      'Team performance analytics',
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'SendGrid'],
    results: [
      { metric: 'Admin Time', value: '-65%' },
      { metric: 'Deal Close Rate', value: '+28%' },
      { metric: 'Follow-up Rate', value: '100%' },
    ],
    featured: true,
  },
  {
    id: 'booking-platform',
    title: 'BookEasy Scheduling Platform',
    category: 'Custom Software',
    tags: ['Booking', 'SaaS', 'Calendar', 'Payments'],
    description: 'Multi-business booking platform with calendar sync, automated reminders, and integrated payment processing.',
    industry: 'Professional Services',
    year: '2023',
    thumbnail: '/portfolio/booking-platform.jpg',
    features: [
      'Google & Outlook calendar sync',
      'Automated SMS & email reminders',
      'Multi-staff scheduling',
      'Stripe payment processing',
    ],
    technologies: ['Next.js', 'Prisma', 'PostgreSQL', 'Twilio', 'Stripe'],
    results: [
      { metric: 'No-Show Rate', value: '-45%' },
      { metric: 'Bookings/Month', value: '3,200+' },
      { metric: 'Revenue Impact', value: '+$80K' },
    ],
  },

  // --- Digital Marketing ---
  {
    id: 'seo-campaign',
    title: 'LegalEdge SEO Campaign',
    category: 'Digital Marketing',
    tags: ['SEO', 'Content', 'Legal', 'Lead Generation'],
    description: 'Technical SEO overhaul and content strategy for a law firm — targeting high-intent keywords with measurable lead growth.',
    client: 'LegalEdge Solicitors',
    industry: 'Legal',
    year: '2024',
    thumbnail: '/portfolio/seo-campaign.jpg',
    features: [
      'Full technical SEO audit & fix',
      'Keyword strategy (120+ terms)',
      'Monthly content publishing',
      'Local SEO & Google Business',
    ],
    technologies: ['Ahrefs', 'Google Search Console', 'WordPress', 'Screaming Frog'],
    results: [
      { metric: 'Organic Traffic', value: '+320%' },
      { metric: 'Page 1 Rankings', value: '47 keywords' },
      { metric: 'Leads/Month', value: '+85' },
    ],
    featured: true,
  },
  {
    id: 'paid-ads',
    title: 'HomeFit Ads Campaign',
    category: 'Digital Marketing',
    tags: ['Google Ads', 'Meta Ads', 'ROAS', 'E-Commerce'],
    description: 'Google Shopping and Meta retargeting campaigns for a fitness equipment brand — scaled from $5K to $40K monthly ad spend.',
    client: 'HomeFit Co.',
    industry: 'Retail / E-Commerce',
    year: '2024',
    thumbnail: '/portfolio/paid-ads.jpg',
    features: [
      'Google Shopping campaigns',
      'Meta dynamic retargeting',
      'Creative A/B testing',
      'Weekly performance reporting',
    ],
    technologies: ['Google Ads', 'Meta Ads Manager', 'Google Analytics 4', 'Looker Studio'],
    results: [
      { metric: 'ROAS', value: '6.2x' },
      { metric: 'CPA', value: '-40%' },
      { metric: 'Revenue', value: '+$210K' },
    ],
  },

  // --- E-Commerce ---
  {
    id: 'fashion-store',
    title: 'Velour Fashion Store',
    category: 'E-Commerce',
    tags: ['Shopify', 'E-Commerce', 'Fashion', 'CRO'],
    description: 'Custom Shopify theme with advanced filtering, size guides, and a conversion-focused checkout flow.',
    client: 'Velour',
    industry: 'Fashion & Apparel',
    year: '2024',
    thumbnail: '/portfolio/fashion-store.jpg',
    features: [
      'Custom Shopify theme',
      'Advanced product filtering',
      'Size recommendation tool',
      'Abandoned cart recovery',
    ],
    technologies: ['Shopify', 'Liquid', 'JavaScript', 'Klaviyo'],
    results: [
      { metric: 'Conversion Rate', value: '+52%' },
      { metric: 'Avg Order Value', value: '+24%' },
      { metric: 'Cart Recovery', value: '22%' },
    ],
    featured: true,
  },
];

// Project filters/categories
export const projectFilters: ProjectFilter[] = [
  { label: 'All Projects', value: 'All' },
  { label: 'Web Development', value: 'Web Development' },
  { label: 'App Development', value: 'App Development' },
  { label: 'Custom Software', value: 'Custom Software' },
  { label: 'Digital Marketing', value: 'Digital Marketing' },
  { label: 'E-Commerce', value: 'E-Commerce' },
  { label: 'UI/UX Design', value: 'UI/UX Design' },
];

export function getProjectsByCategory(category: ProjectCategory | 'All'): PortfolioProject[] {
  if (category === 'All') return portfolioProjects;
  return portfolioProjects.filter(project => project.category === category);
}

export function getFeaturedProjects(): PortfolioProject[] {
  return portfolioProjects.filter(project => project.featured === true);
}

export function getProjectById(id: string): PortfolioProject | undefined {
  return portfolioProjects.find(project => project.id === id);
}

export function getAllTechnologies(): string[] {
  const technologies = new Set<string>();
  portfolioProjects.forEach(project => {
    project.technologies.forEach(tech => technologies.add(tech));
  });
  return Array.from(technologies).sort();
}

export function getAllIndustries(): string[] {
  const industries = new Set<string>();
  portfolioProjects.forEach(project => {
    industries.add(project.industry);
  });
  return Array.from(industries).sort();
}
