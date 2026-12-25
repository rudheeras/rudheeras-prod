/**
 * Central editable brand & content configuration for RUDHEERAS.
 * Replace placeholders below when official contact details, logo file,
 * social profiles, and office coordinates are finalized.
 */
export const siteConfig = {
  brand: {
    name: 'RUDHEERAS',
    legalName: 'Rudheeras Exports Pvt Ltd',
    tagline: 'SPARDHA SAMAPTA',
    shortIntro:
      'An emerging international export and trading company focused on quality-led sourcing, dependable trade practices, and long-term global partnerships.',
    /**
     * Official RUDHEERAS logo assets with background removed (exact original design & proportions).
     */
    logoImageUrl: '/assets/rudheeras-logo-dark.png',
    logoLightImageUrl: '/assets/rudheeras-logo-light.png',
    logoAlt: 'RUDHEERAS — SPARDHA SAMAPTA official logo',
  },

  media: {
    heroPort: '/src/assets/images/hero_port_dusk_1797651506512.jpg',
    introShip: '/src/assets/images/intro_cargo_ship_1797651506715.jpg',
    warehouse: '/src/assets/images/global_warehouse_1797651507169.jpg',
  },

  contact: {
    email: 'kushal@rudheeras.com',
    contactDesignation: 'Managing Director',
    emailIsPlaceholder: false,
    phone: '+91 81500 00910',
    phoneIsPlaceholder: false,
    whatsappNumber: '918150000910',
    addressLine1: 'Agrahara Layout, Yelahanka',
    addressLine2: 'Bengaluru, Karnataka, India',
    addressIsPlaceholder: false,
    businessHours: 'Business hours to be confirmed',
    mapsEmbedUrl: '', // Paste Google Maps embed URL if you want an interactive map widget
  },

  social: [
    { label: 'Instagram (@rudheeras)', href: 'https://www.instagram.com/rudheeras/', placeholder: false },
    { label: 'LinkedIn', href: '', placeholder: true },
    { label: 'X (Twitter)', href: '', placeholder: true },
  ],

  capabilities: [
    {
      index: '01',
      title: 'International Export Solutions',
      description:
        'Structured end-to-end export coordination designed to help international buyers source confidently across borders.',
      span: 'wide' as const,
    },
    {
      index: '02',
      title: 'Product Sourcing',
      description:
        'Requirement-driven identification of suppliers and products aligned with buyer specifications and commercial expectations.',
      span: 'normal' as const,
    },
    {
      index: '03',
      title: 'Global Trade Partnerships',
      description:
        'Building transparent, relationship-first collaborations with importers, wholesalers, and distributors worldwide.',
      span: 'normal' as const,
    },
    {
      index: '04',
      title: 'Quality-Focused Operations',
      description:
        'Careful attention to product consistency, packaging standards, and clear alignment prior to dispatch.',
      span: 'normal' as const,
    },
    {
      index: '05',
      title: 'Logistics Coordination',
      description:
        'Organized communication around freight timelines, documentation readiness, and shipment handoffs.',
      span: 'normal' as const,
    },
    {
      index: '06',
      title: 'International Business Development',
      description:
        'Exploring new market pathways and practical trade opportunities built for sustainable mutual growth.',
      span: 'wide' as const,
    },
  ],

  values: [
    {
      index: '01',
      title: 'Quality Commitment',
      description:
        'Every sourcing conversation starts with clear standards, transparent expectations, and respect for buyer specifications.',
    },
    {
      index: '02',
      title: 'Professional Business Approach',
      description:
        'Prompt communication, orderly documentation habits, and disciplined execution from first inquiry onward.',
    },
    {
      index: '03',
      title: 'Reliable Partnerships',
      description:
        'We aim to earn trust incrementally by making realistic commitments and communicating openly at every step.',
    },
    {
      index: '04',
      title: 'Customer-Focused Service',
      description:
        'Each importer and wholesaler operates differently. We structure conversations around your specific requirements.',
    },
    {
      index: '05',
      title: 'Global Business Vision',
      description:
        'Founded with an outward perspective, focused on connecting dependable supply with growing international markets.',
    },
    {
      index: '06',
      title: 'Long-Term Relationships',
      description:
        'We prioritize repeat, trust-based trade relationships over short-term transactional volume.',
    },
  ],

  processSteps: [
    {
      step: '01',
      title: 'Understand Requirements',
      summary:
        'Align on product specifications, target quality expectations, volumes, packaging preferences, and intended market.',
      details: [
        'Initial trade inquiry review',
        'Clarification of buyer specifications and timelines',
        'Agreement on communication checkpoints',
      ],
    },
    {
      step: '02',
      title: 'Product Sourcing',
      summary:
        'Identify suitable supply options that meet your stated standards and commercial scope.',
      details: [
        'Shortlisting aligned sourcing options',
        'Transparent review of product specs and pricing',
        'Sampling coordination where applicable',
      ],
    },
    {
      step: '03',
      title: 'Quality & Documentation',
      summary:
        'Prepare export documentation carefully and review product readiness prior to shipment.',
      details: [
        'Pre-dispatch quality alignment checks',
        'Verification of packaging and labeling needs',
        'Preparation of commercial and shipping paperwork',
      ],
    },
    {
      step: '04',
      title: 'Export Coordination',
      summary:
        'Coordinate handoff schedules, freight communication, and shipment updates through delivery.',
      details: [
        'Coordination with logistics partners',
        'Milestone updates through dispatch',
        'Post-delivery feedback for future orders',
      ],
    },
  ],

  about: {
    intro:
      'RUDHEERAS is an emerging international export and trading company built around a clear belief: credible global trade begins with discipline, transparency, and respect for every business relationship.',
    secondParagraph:
      'Guided by our motto — SPARDHA SAMAPTA — we are laying the foundation for a modern export business that balances ambition with grounded, practical execution. Rather than making exaggerated claims, we focus on understanding buyer requirements thoroughly and building dependable partnerships step by step.',
    vision:
      'To build a respected international export enterprise known for thoughtful sourcing, professional standards, and enduring cross-border business relationships.',
    mission:
      'To connect international buyers, importers, wholesalers, and distributors with reliable sourcing opportunities through clear communication, quality-focused processes, and responsive trade coordination.',
    approach: [
      {
        title: 'Clarity before commitment',
        description:
          'We verify specifications, timelines, and expectations thoroughly before proposing commercial terms.',
      },
      {
        title: 'Honest representation',
        description:
          'We represent our capabilities transparently as a growing export company committed to earning trust through execution.',
      },
      {
        title: 'Process-led growth',
        description:
          'We build structured sourcing and documentation workflows designed to scale smoothly as trade volume expands.',
      },
    ],
  },
};
