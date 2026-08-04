const pricing = [
  {
    id: 1,
    name: 'Starter',
    price: 9,
    period: '/mo',
    description: 'Ideal for solo travelers planning a trip or two per month.',
    features: [
      '10 AI checklists per month',
      '3 trip type templates',
      'Web checklist with checkboxes',
      'Basic weather awareness',
      'Email support',
    ],
    highlighted: false,
  },
  {
    id: 2,
    name: 'Pro',
    price: 29,
    period: '/mo',
    description: 'For frequent travelers who want every trip covered.',
    features: [
      'Unlimited AI checklists',
      'All trip type templates',
      'Full weather-aware packing',
      'Docs & reminders',
      'Offline PDF export',
      'Priority support',
    ],
    highlighted: true,
  },
  {
    id: 3,
    name: 'Family',
    price: 59,
    period: '/mo',
    description: 'For families and groups coordinating shared trips.',
    features: [
      'Everything in Pro',
      'Shared trip lists for up to 6 travelers',
      'Custom saved templates',
      'Group packing progress tracking',
      'Priority docs reminders',
      'Dedicated success manager',
    ],
    highlighted: false,
  },
];

export const comparisonFeatures = [
  { feature: 'AI checklists', starter: '10 / mo', pro: 'Unlimited', business: 'Unlimited' },
  { feature: 'Trip type templates', starter: '3', pro: 'All', business: 'All + custom' },
  { feature: 'Weather-aware packing', starter: 'Basic', pro: 'Full', business: 'Full' },
  { feature: 'Docs & reminders', starter: '—', pro: 'Yes', business: 'Priority' },
  { feature: 'Offline PDF export', starter: '—', pro: 'Yes', business: 'Yes' },
  { feature: 'Shared trip lists', starter: '1 traveler', pro: '2 travelers', business: 'Up to 6' },
  { feature: 'Group tracking', starter: '—', pro: '—', business: 'Yes' },
  { feature: 'Support', starter: 'Email', pro: 'Priority', business: 'Dedicated' },
];

export const faqs = [
  {
    question: 'How does TravelReady know what to pack?',
    answer:
      'You enter your destination, trip type, and trip length. AI cross-references seasonal weather patterns and activity types to build a tailored checklist.',
  },
  {
    question: 'Can I share a checklist with travel companions?',
    answer:
      'Yes. Pro and Family plans let you share a live checklist link so everyone on the trip can see what to pack and check off their own items.',
  },
  {
    question: 'Do you offer a free trial?',
    answer:
      'We do not offer a free trial. Instead, use the live Try Demo section on the homepage to generate a sample checklist before you subscribe.',
  },
  {
    question: 'Can I use it without internet at the airport?',
    answer:
      'Yes. Pro and Family plans include offline PDF export so you can check off items even without signal or wifi.',
  },
  {
    question: 'Is there a satisfaction guarantee?',
    answer:
      'Absolutely. If you are not happy within 14 days of purchase, contact support for a full refund — no questions asked.',
  },
  {
    question: 'Can families use one plan for multiple trips?',
    answer:
      'Yes. Family includes shared trip lists for up to 6 travelers, so you can coordinate packing for the whole group across trips.',
  },
];

export default pricing;
