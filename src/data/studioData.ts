import {
  FaqItem,
  ProcessStage,
  ProjectItem,
  ServicePillar,
  TeamMember,
} from '../types';

export const HERO_ARTWORK_IMAGE =
  '/src/assets/images/hero_hummingbird_origami_1795776604872.jpg';

export const STUDIO_INTERIOR_IMAGE =
  '/src/assets/images/about_studio_interior_1795776609463.jpg';

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'ciel',
    number: '01',
    title: 'CIEL Studio',
    subtitle: 'Modular Trench & Outerwear Archive',
    categoryLabel: 'Fashion & E-Commerce',
    categories: ['fashion', 'interactive'],
    quote:
      'A high-jewelry & garment collection you can inspect and rotate in real-time interactive 3D.',
    description:
      "Re-architected CIEL's direct-to-consumer flagship storefront with WebGL shader transitions, high-fidelity procedural material rendering, and ultra-fluid Shopify Plus headless cart checkout under 850ms load time.",
    location: 'Paris / Worldwide',
    year: '2026',
    ctaLabel: 'Explore project',
    image: '/src/assets/images/portfolio_ciel_fashion_1795776604447.jpg',
    imageAlt:
      'Editorial luxury minimalist fashion lookbook photography featuring a structured black wool trench coat draped in an alabaster studio',
    techStack: ['WebGL', 'Shopify Plus Headless', 'GLSL Shaders', 'Custom 3D'],
    serviceType: '3d-interactive',
    metrics: [
      { label: 'Page Load (TTFB)', value: '420ms' },
      { label: 'Conversion Lift', value: '+38%' },
      { label: 'Frame Rate', value: '60 fps' },
    ],
    challenge:
      'Legacy storefront templates flattened textile detail and stalled checkout during seasonal collection drops.',
    outcome:
      'Delivered a custom WebGL fabric inspector paired with an edge-cached Shopify Storefront API pipeline that scaled seamlessly through global launch traffic.',
    liveUrl: 'ciel-studios.com',
    featured: true,
    colSpanClass: 'lg:col-span-12',
  },
  {
    id: 'halden',
    number: '02',
    title: 'Halden Arena',
    subtitle: '3D Stadium Seat & Sightline Selector',
    categoryLabel: 'Ticketing & Sports',
    categories: ['interactive', 'saas'],
    quote:
      'Walk through and pick your seat with a millisecond-precision 3D stadium selector.',
    description:
      'Designed an end-to-end ticketing platform capable of handling 80,000 concurrent ticket transactions per second with procedural arena sightline rendering on web and mobile viewports.',
    location: 'Oslo / Zurich',
    year: '2026',
    ctaLabel: 'Visit platform',
    image: '/src/assets/images/portfolio_halden_arena_1795776604812.jpg',
    imageAlt:
      'Modern architectural stadium arena interior with sleek curvilinear tiered seating decks and cobalt blue ambient lighting',
    techStack: ['Next.js', 'Three.js Mesh', 'Micro-transactions'],
    serviceType: 'web-application',
    metrics: [
      { label: 'Capacity Rendered', value: '64,000' },
      { label: 'Availability SLA', value: '99.98%' },
      { label: 'Input Latency', value: '14ms' },
    ],
    challenge:
      'Static 2D seating charts led to high cart abandonment because fans could not verify stage sightlines on mobile.',
    outcome:
      'Engineered an instanced Three.js bowl geometry with live seat availability streams and instant tap-to-checkout.',
    liveUrl: 'halden-arena.no',
    colSpanClass: 'lg:col-span-7',
  },
  {
    id: 'basalte',
    number: '03',
    title: 'Basalte Parfums',
    subtitle: 'Atmospheric Olfactory Flagship',
    categoryLabel: 'Luxury Fragrance',
    categories: ['fashion', 'interactive'],
    quote:
      'Five signature perfumes explored up close with visceral fluid shader physics.',
    description:
      'Crafted an atmospheric online maison featuring sound-reactive audio landscapes, fluid displacement effects, and a custom fragrance profiling algorithm.',
    location: 'Copenhagen',
    year: '2025',
    ctaLabel: 'Enter maison',
    image: '/src/assets/images/portfolio_basalte_parfum_1795776605377.jpg',
    imageAlt:
      'Sculptural luxury perfume glass bottle with monolithic volcanic stone cap resting on dark grey slate with water ripples',
    techStack: ['Fluid Simulation', 'WebAudio API', 'Sanity CMS'],
    serviceType: 'ecommerce',
    metrics: [
      { label: 'Avg. Session Time', value: '4m 18s' },
      { label: 'Sample-to-Full Rate', value: '31%' },
      { label: 'Lighthouse Perf', value: '99 / 100' },
    ],
    challenge:
      'Translating tactile scent notes—volcanic slate, ambergris, cedar—into a memorable digital flagship without heavy video bloat.',
    outcome:
      'Built lightweight Navier-Stokes fragment shaders coupled with subtle spatial audio cues that guide users to their signature scent.',
    liveUrl: 'basalteparfums.dk',
    colSpanClass: 'lg:col-span-5',
  },
  {
    id: 'last-dept',
    number: '04',
    title: 'Last Dept.',
    subtitle: 'Virtual Brutalist Drop Showroom',
    categoryLabel: 'Footwear & Streetwear',
    categories: ['fashion', 'interactive'],
    quote:
      'The shop is the entire room. Virtual showroom with gamified drop mechanics.',
    description:
      'Spatial shopping journey where customers navigate a 360 virtual brutalist bunker to unlock limited release apparel before instant sellout cycles.',
    location: 'Tokyo / London',
    year: '2026',
    ctaLabel: 'View showroom',
    image: '/src/assets/images/portfolio_lastdept_showroom_1795776605399.jpg',
    imageAlt:
      'Raw brutalist concrete sneaker showroom interior with brushed metal ducts and floating acrylic display pedestals',
    techStack: ['Three.js Room', 'Drop Queue Engine', 'React'],
    serviceType: 'ecommerce',
    metrics: [
      { label: 'Concurrent Drops', value: '120k' },
      { label: 'Zero Downtime', value: '100%' },
      { label: 'Checkout Speed', value: '1.1s' },
    ],
    challenge:
      'Bot traffic and edge spikes crashed previous releases within seconds of drop launch.',
    outcome:
      'Combined an edge-rate-limited queue engine with an interactive 3D showroom where verified shoppers unlock limited SKUs.',
    liveUrl: 'lastdept.jp',
    colSpanClass: 'lg:col-span-6',
  },
  {
    id: 'kinetix',
    number: '05',
    title: 'Kinetix Edge',
    subtitle: 'Autonomous Compute & Telemetry Suite',
    categoryLabel: 'Fintech & SaaS',
    categories: ['saas'],
    quote:
      'Real-time autonomous compute dashboard with sub-millisecond telemetry.',
    description:
      'A high-density web application built for infrastructure engineers monitoring 140 distributed data regions with custom WebGPU accelerated chart components.',
    location: 'San Francisco',
    year: '2026',
    ctaLabel: 'Open live telemetry',
    image: '/src/assets/images/portfolio_kinetix_network_1795776606153.jpg',
    imageAlt:
      'Clean isometric visualization of high-throughput server nodes and electric cobalt fiber optic data pathways',
    techStack: ['WebGPU', 'Rust WASM', 'Tailwind CSS'],
    serviceType: 'web-application',
    metrics: [
      { label: 'p99 Latency', value: '1.2ms' },
      { label: 'Global Regions', value: '140' },
      { label: 'Tick Throughput', value: '40k/s' },
    ],
    challenge:
      'Standard DOM charting libraries froze browser tabs when streaming tens of thousands of cluster events per second.',
    outcome:
      'Implemented a Rust WebAssembly ring buffer feeding GPU-instanced sparklines and order-book depth maps at locked 60fps.',
    liveUrl: 'kinetixedge.io',
    colSpanClass: 'lg:col-span-6',
  },
  {
    id: 'vesper',
    number: '06',
    title: 'Vesper',
    subtitle: 'Vision-Native Spatial Canvas',
    categoryLabel: 'Spatial & AI',
    categories: ['spatial', 'interactive'],
    quote:
      'Spatial design system and web platform for vision-native apps.',
    description:
      'Spatial canvas allowing teams to manipulate live generative models in 3D perspective with zero latency eye-tracking emulation.',
    location: 'Stockholm',
    year: '2026',
    ctaLabel: 'View specs',
    image: '/src/assets/images/portfolio_vesper_spatial_1795776606108.jpg',
    imageAlt:
      'Translucent frosted glass spatial interface panels hovering in a calm minimal alabaster architectural studio room',
    techStack: ['WebXR', 'GLSL', 'TypeScript'],
    serviceType: '3d-interactive',
    metrics: [
      { label: 'Viewport Target', value: '120 fps' },
      { label: 'Spatial Nodes', value: '1,420' },
      { label: 'Bundle Size', value: '78 KB' },
    ],
    challenge:
      'Creative teams lacked a browser-native spatial prototyping workspace that felt as responsive as native headset interfaces.',
    outcome:
      'Designed frosted-glass depth tokens, multi-plane physics, and real-time collaborative pointers across WebXR and desktop browsers.',
    liveUrl: 'vesper.space',
    colSpanClass: 'lg:col-span-4',
  },
  {
    id: 'nacre',
    number: '07',
    title: 'Nacre Beauté',
    subtitle: 'Procedural Skincare & Botanical Lab',
    categoryLabel: 'Cosmetics',
    categories: ['fashion', 'interactive'],
    quote:
      'A fragrance beneath the surface with procedural ripple effects.',
    description:
      'Curated interactive skincare journey utilizing custom GPU ripple equations responsive to mouse inertia and scroll velocity.',
    location: 'Paris',
    year: '2025',
    ctaLabel: 'View campaign',
    image: '/src/assets/images/portfolio_nacre_serum_1795776608147.jpg',
    imageAlt:
      'Editorial macro photograph of pearlized botanical serum forming concentric water ripples on smooth ivory travertine',
    techStack: ['Shaders', 'Shopify API', 'React'],
    serviceType: 'website',
    metrics: [
      { label: 'Campaign ROI', value: '4.6x' },
      { label: 'Mobile Lighthouse', value: '99' },
      { label: 'Bounce Drop', value: '-42%' },
    ],
    challenge:
      'Communicating clinical hydration efficacy with editorial poise instead of generic e-commerce product grids.',
    outcome:
      'Created an interactive scroll narrative pairing procedural caustic shaders with instant regimen bundling.',
    liveUrl: 'nacrebeaute.fr',
    colSpanClass: 'lg:col-span-4',
  },
  {
    id: 'chronos',
    number: '08',
    title: 'Chronos Health',
    subtitle: 'Clinical Biometric Telemetry',
    categoryLabel: 'Health & SaaS',
    categories: ['saas', 'spatial'],
    quote:
      'Continuous clinical biometric telemetry & predictive vital graphs.',
    description:
      'Medical-grade telemetry interface rendering continuous heart rate variability vectors with zero dropped frames on consumer tablets.',
    location: 'Boston',
    year: '2026',
    ctaLabel: 'Case study',
    image: '/src/assets/images/portfolio_chronos_sensor_1795776606924.jpg',
    imageAlt:
      'Minimalist biometric wearable health sensor device resting on a clean matte alabaster stone surface with a subtle teal ring',
    techStack: ['SVG Vector', 'HIPAA UI', 'TypeScript'],
    serviceType: 'web-application',
    metrics: [
      { label: 'Clinics Deployed', value: '320+' },
      { label: 'WCAG Contrast', value: 'AA+' },
      { label: 'Frame Stability', value: '100%' },
    ],
    challenge:
      'Clinicians needed to scan 24-hour continuous biometric waveforms quickly under high-pressure ward lighting.',
    outcome:
      'Built an accessible high-contrast clinical design system with hardware-accelerated SVG waveform scrubbing.',
    liveUrl: 'chronoshealth.med',
    colSpanClass: 'lg:col-span-4',
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'web-design',
    number: '01',
    title: 'Web Design & Development',
    description:
      'Custom bespoke websites engineered for speed, conversion, and brand distinction. We build lightweight, highly expressive digital storefronts that stand apart from templated SaaS boilerplate.',
    startingPrice: 'USD 2,500',
    typicalSprint: 'Typical sprint: 2–3 weeks',
    deliverables: [
      'Responsive bespoke UI design',
      'Next.js / React or Webflow',
      'CMS integration',
      'Core Web Vitals > 95',
      'Technical SEO setup',
    ],
    formValue: 'business-website',
  },
  {
    id: 'headless-commerce',
    number: '02',
    title: 'Headless Online Stores (E-Commerce)',
    description:
      'High-performance digital commerce for luxury brands, fashion, and lifestyle products. Sub-second page loads, uninterrupted checkout pipelines, and frictionless global checkout flows.',
    startingPrice: 'USD 4,000',
    typicalSprint: 'Typical sprint: 3–4 weeks',
    deliverables: [
      'Shopify Plus / Medusa headless architecture',
      'Custom cart drawer',
      'Instant algorithmic search',
      'Localized multi-currency',
      'Inventory synchronization',
    ],
    formValue: 'headless-store',
  },
  {
    id: 'interactive-3d',
    number: '03',
    title: 'Interactive 3D & WebGL Experiences',
    description:
      'Immersive 3D interactive graphics, shaders, and product configurators that run seamlessly in browser without plugins. Built with hardware-accelerated rendering and fallback layers.',
    startingPrice: 'USD 4,500',
    typicalSprint: 'Typical sprint: 3–5 weeks',
    deliverables: [
      'Three.js / WebGL shader dev',
      'Custom 3D model optimization (glTF/DRACO)',
      'Interactive orbit & scroll camera controls',
      '60fps mobile performance pass',
    ],
    formValue: 'webgl-3d',
  },
  {
    id: 'saas-platforms',
    number: '04',
    title: 'Web Applications & SaaS Platforms',
    description:
      'Complex web applications with resilient architecture, real-time data synchronization, and robust state management built for engineering-led teams and scaling user bases.',
    startingPrice: 'USD 6,000',
    typicalSprint: 'Typical sprint: 4–6 weeks',
    deliverables: [
      'Full-stack Next.js / Node / TypeScript',
      'Supabase / PostgreSQL schemas',
      'Auth0 / Clerk authentication',
      'Stripe billing & customer portals',
      'Role-based analytics dashboards',
    ],
    formValue: 'web-application',
  },
  {
    id: 'brand-systems',
    number: '05',
    title: 'Brand Identity & Design Systems',
    description:
      'Cohesive visual identities, typography guidelines, and scalable design token systems ready for instant developer implementation across web and mobile surfaces.',
    startingPrice: 'USD 2,000',
    typicalSprint: 'Typical sprint: 2 weeks',
    deliverables: [
      'Logo suite & vector lockups',
      'Typography & color token hierarchies',
      'Figma auto-layout component library',
      'Responsive UI guidelines',
      'Bespoke SVG iconography sets',
    ],
    formValue: 'brand-identity',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    badge: 'Scoping & Alignment',
    timeline: 'Week 01',
    title: 'Share your brief.',
    description:
      'Describe your business, what the website or platform needs to do, timeline, and any design references. We review your goals and schedule a 30-minute scoping call if needed.',
    deliverables: [
      'Project scope document & technical checklist',
      'Curated visual moodboard & art direction brief',
      'Technical feasibility check & architecture plan',
    ],
  },
  {
    number: '02',
    badge: 'Commercial Agreement',
    timeline: '48-hour turn',
    title: 'Agree the details.',
    description:
      'Receive a written proposal with fixed milestone pricing, itemized deliverables, exact schedule, and revision cycles. Hosting, domain, 3D asset licensing, and third-party APIs are clearly itemized. No surprises.',
    deliverables: [
      'Comprehensive proposal with fixed-fee breakdown',
      'Deterministic week-by-week timeline roadmap',
      'Mutual contract agreement & 50% deposit release',
    ],
  },
  {
    number: '03',
    badge: 'Active Production',
    timeline: 'Weeks 02–05',
    title: 'Design, prototype & build.',
    description:
      'We design in high-fidelity Figma components and engineer production code in parallel. You get live staging links to review interactive prototypes, request revisions, and track progress week by week.',
    deliverables: [
      'Figma design system tokens & component library',
      'Interactive clickable prototypes for user flows',
      'Private, password-protected staging environment',
    ],
  },
  {
    number: '04',
    badge: 'Sign-Off & Handover',
    timeline: 'Week 06',
    title: 'Review, test & launch.',
    description:
      'Rigorous QA across all viewports, Core Web Vitals optimization, SEO checklist, and security audit. Once you approve the final build, we execute domain cutover and transfer all repository & asset ownership.',
    deliverables: [
      'Zero-downtime production deployment & DNS handover',
      '1-on-1 CMS handoff training & video documentation',
      '30-day post-launch warranty with instant patch support',
    ],
  },
];

export const PROCESS_FAQS: FaqItem[] = [
  {
    question: 'How long does a typical project take?',
    answer:
      'Most custom marketing websites, brand systems, and microsites take between 3 to 6 weeks from kickoff to final deployment. More complex web applications, platforms, or specialized dashboards with custom state machines typically take 8 to 12 weeks, scheduled into discrete 2-week agile sprints.',
  },
  {
    question: 'What are your payment terms?',
    answer:
      'We operate on a straightforward milestone model: a 50% upfront deposit to initiate discovery, design architecture, and reserve development capacity, and the remaining 50% upon final sign-off prior to production launch and DNS cutover. For multi-month enterprise projects, we structure payments across three or four milestone checkpoints.',
  },
  {
    question: 'Do you provide ongoing maintenance?',
    answer:
      'Yes. Every build comes standard with a 30-day post-launch warranty covering any technical bugs or browser discrepancies. Beyond that, we provide monthly retainer care plans covering proactive dependency updates, performance audits, new feature additions, and direct priority Slack support.',
  },
  {
    question: 'What tech stack do you build with?',
    answer:
      'We specialize in modern, high-performance web tooling: Next.js/React, TypeScript, Tailwind CSS, lightweight headless CMS platforms (Sanity, Strapi), Three.js/WebGL, and edge hosting (Vercel, AWS). We prioritize zero-runtime bloat and 99+ Lighthouse performance benchmarks.',
  },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    question: 'What happens after I submit the project brief?',
    answer:
      'Within 24 business hours, our technical partner reviews your requirements, checks our capacity calendar, and replies with either a preliminary discovery quote or an invitation to a 20-minute alignment call.',
  },
  {
    question: 'Do you sign mutual NDAs before reviewing proprietary specs?',
    answer:
      'Yes, absolutely. If your team requires a mutual non-disclosure agreement prior to sharing product blueprints, wireframes, or code access, email us directly at alex@devlabs.studio with your standard NDA for immediate execution.',
  },
  {
    question: 'Can you accommodate tight product launch deadlines?',
    answer:
      'Yes. We frequently conduct accelerated 2-to-4 week hyper-sprints for high-stakes venture demo days, product launches, and brand reveals. Note your timeline in the brief above so we can prioritize scheduling.',
  },
];

export const LEADERSHIP_TEAM: TeamMember[] = [
  {
    name: 'Alex Devlin',
    role: 'Founder & Technical Director',
    badge: 'Founding Partner',
    bio: 'Ex-design technologist with 12+ years building web software, reactive architectures, and developer tooling.',
    focus: 'Engineering & Vision',
    hub: 'SF Studio',
    image: '/src/assets/images/leader_alex_devlin_1795776608756.jpg',
    imageAlt:
      'Editorial monochrome studio headshot of Alex Devlin, Founder and Technical Director',
  },
  {
    name: 'Elena Rostova',
    role: 'Design Director',
    badge: 'Founding Partner',
    bio: 'Specialist in typography, spatial UI, and interactive design systems. Focused on crafting products with soul and precision.',
    focus: 'Visual Systems',
    hub: 'SF & Europe',
    image: '/src/assets/images/leader_elena_rostova_1795776609344.jpg',
    imageAlt:
      'Editorial black and white studio portrait of Elena Rostova, Design Director',
  },
  {
    name: 'Marcus Chen',
    role: 'Lead Systems Architect',
    badge: 'Partner',
    bio: 'Distributed systems, WebGL rendering, and full-stack performance optimization. Deep experience in high-concurrency apps.',
    focus: 'Cloud & WebGL',
    hub: 'Dover & Worldwide',
    image: '/src/assets/images/leader_marcus_chen_1795776667904.jpg',
    imageAlt:
      'Monochrome portrait photograph of Marcus Chen, Lead Systems Architect',
  },
];

export const TECH_STACK = [
  'React',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'Three.js',
  'WebGL',
  'Shopify',
  'Node.js',
  'PostgreSQL',
  'Figma',
];
