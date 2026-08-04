import { ListChecks, CloudSun, FileCheck2, Share2, LayoutTemplate, Download } from 'lucide-react';

const features = [
  {
    id: 1,
    title: 'Smart Packing Lists',
    description:
      'Describe your destination, trip type, and duration, and AI builds a categorized checklist covering documents, clothing, gear, and tech.',
    icon: ListChecks,
    image: '/images/features/smart-lists.jpg',
  },
  {
    id: 2,
    title: 'Weather-Aware Packing',
    description:
      'Lists adapt to real climate patterns for your destination and dates, so you pack for rain, heat, or cold without guessing.',
    icon: CloudSun,
    image: '/images/features/weather-aware.jpg',
  },
  {
    id: 3,
    title: 'Docs & Reminders',
    description:
      'Never miss a passport renewal, visa deadline, or vaccination requirement with built-in reminders for every destination.',
    icon: FileCheck2,
    image: '/images/features/docs-reminders.jpg',
  },
  {
    id: 4,
    title: 'Share Lists',
    description:
      'Send a checklist link to travel companions so everyone knows what to pack — perfect for family trips and group getaways.',
    icon: Share2,
    image: '/images/features/share-lists.jpg',
  },
  {
    id: 5,
    title: 'Trip Templates',
    description:
      'Save your favorite checklist as a reusable template for repeat trip types — business travel, ski weekends, or beach escapes.',
    icon: LayoutTemplate,
    image: '/images/features/templates.jpg',
  },
  {
    id: 6,
    title: 'Offline PDF',
    description:
      'Download a printable, offline-ready checklist so you can check items off even without signal at the airport.',
    icon: Download,
    image: '/images/features/offline-pdf.jpg',
  },
];

export default features;
