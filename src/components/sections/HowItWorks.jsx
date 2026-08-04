import { MapPin, Sparkles, CheckCheck } from 'lucide-react';
import AnimateOnScroll from '../ui/AnimateOnScroll';
import SectionHeading from '../ui/SectionHeading';

const steps = [
  {
    number: '01',
    title: 'Enter Trip Details',
    description:
      'Add your destination, trip type, and how many days you are traveling. Mention any special activities if you want.',
    icon: MapPin,
  },
  {
    number: '02',
    title: 'AI Builds Your Checklist',
    description:
      'AI checks the destination climate and trip style to generate a categorized packing list — documents, clothing, gear, and tech.',
    icon: Sparkles,
  },
  {
    number: '03',
    title: 'Pack, Share & Go',
    description:
      'Check off items as you pack, share the list with travel companions, and download an offline PDF for the airport.',
    icon: CheckCheck,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative scroll-mt-24 overflow-hidden bg-surface-100 py-20">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <SectionHeading
            eyebrow="How It Works"
            title="From Destination to Packed Bag in 3 Steps"
            subtitle="A simple flow that turns your trip details into a complete, weather-aware packing list."
          />
        </AnimateOnScroll>

        <div className="relative mt-4 grid gap-8 md:grid-cols-3">
          <div
            className="pointer-events-none absolute left-[16%] right-[16%] top-10 hidden h-px bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20 lg:block"
            aria-hidden="true"
          />

          {steps.map((step, index) => (
            <AnimateOnScroll key={step.number} delay={index * 120}>
              <div className="relative text-center">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-dark text-white shadow-glow">
                  <step.icon className="h-7 w-7" aria-hidden="true" />
                </div>
                <p className="mb-2 font-mono text-xs font-semibold tracking-widest text-primary">
                  {step.number}
                </p>
                <h3 className="mb-3 font-display text-xl font-bold text-ink">{step.title}</h3>
                <p className="mx-auto max-w-sm text-sm leading-relaxed text-ink-soft">
                  {step.description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
