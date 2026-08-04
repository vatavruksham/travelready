import { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import AnimateOnScroll from '../ui/AnimateOnScroll';
import SectionHeading from '../ui/SectionHeading';

const tripTypes = [
  { id: 'beach', label: 'Beach' },
  { id: 'city', label: 'City' },
  { id: 'hiking', label: 'Hiking' },
  { id: 'business', label: 'Business' },
  { id: 'winter', label: 'Winter' },
];

const durations = [
  { id: 'weekend', label: 'Weekend (2–3 days)' },
  { id: 'week', label: 'Week (4–7 days)' },
  { id: 'long', label: 'Long Trip (8+ days)' },
];

const sampleDestinations = [
  'Lisbon, Portugal',
  'Kyoto, Japan',
  'Banff, Canada',
  'Bali, Indonesia',
  'New York City, USA',
];

const tripGear = {
  beach: { clothing: 'swimsuits, breathable linen shirts, sandals, a sun hat', gear: 'reef-safe sunscreen, beach towel, dry bag, snorkel gear', weatherNote: 'humid and sunny — pack light, breathable fabrics' },
  city: { clothing: 'comfortable walking shoes, layered outfits, a light jacket', gear: 'portable charger, day bag, offline city map, reusable water bottle', weatherNote: 'mild with occasional showers — bring a compact umbrella' },
  hiking: { clothing: 'moisture-wicking layers, hiking boots, wool socks', gear: 'trekking poles, first-aid kit, headlamp, refillable water bladder', weatherNote: 'variable mountain weather — pack for sun, wind, and rain' },
  business: { clothing: 'wrinkle-resistant blazers, dress shoes, one backup outfit', gear: 'laptop sleeve, adapter, business cards, noise-cancelling headphones', weatherNote: 'indoor climate control — pack a light layer for meeting rooms' },
  winter: { clothing: 'thermal base layers, insulated jacket, wool hat and gloves', gear: 'hand warmers, waterproof boots, lip balm, portable phone battery', weatherNote: 'cold and dry — pack layers you can add or remove' },
};

function buildChecklist(destination, tripType, duration) {
  const gear = tripGear[tripType] || tripGear.city;
  const durationLabel = durations.find((d) => d.id === duration)?.label || 'Week (4–7 days)';
  const tripLabel = tripTypes.find((t) => t.id === tripType)?.label || 'City';
  const cleanDestination = destination.trim().replace(/\s+/g, ' ');
  const itemCount = duration === 'long' ? 34 : duration === 'week' ? 24 : 14;

  return {
    destination: cleanDestination,
    tripLabel,
    durationLabel,
    itemCount,
    sections: [
      {
        label: 'Documents & Money',
        body: `Passport, boarding passes, travel insurance, and local currency or a no-fee travel card for ${cleanDestination}.`,
      },
      {
        label: 'Clothing',
        body: `${gear.clothing.charAt(0).toUpperCase()}${gear.clothing.slice(1)}, sized for a ${durationLabel.toLowerCase()} ${tripLabel.toLowerCase()} trip.`,
      },
      {
        label: 'Weather & Gear',
        body: `${gear.weatherNote}. Pack: ${gear.gear}.`,
      },
      {
        label: 'Tech & Extras',
        body: 'Universal adapter, portable charger, downloaded offline maps, and a copy of your itinerary saved to your phone.',
      },
    ],
  };
}

export default function AIDemo() {
  const [destination, setDestination] = useState('');
  const [tripType, setTripType] = useState(tripTypes[0].id);
  const [duration, setDuration] = useState(durations[1].id);
  const [isGenerating, setIsGenerating] = useState(false);
  const [checklist, setChecklist] = useState(null);

  const handleGenerate = () => {
    if (!destination.trim()) return;
    setIsGenerating(true);
    setChecklist(null);

    const nextDestination = destination;
    const nextTripType = tripType;
    const nextDuration = duration;

    window.setTimeout(() => {
      setChecklist(buildChecklist(nextDestination, nextTripType, nextDuration));
      setIsGenerating(false);
    }, 1800);
  };

  return (
    <section id="demo" className="relative scroll-mt-24 overflow-hidden bg-surface-50 py-20">
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <SectionHeading
            eyebrow="Try Demo"
            title="Build a Packing List Right Now"
            subtitle="Enter a destination, trip type, and duration, and watch TravelReady draft a checklist preview."
          />
        </AnimateOnScroll>

        <AnimateOnScroll delay={100}>
          <div className="mx-auto max-w-4xl">
            <div className="overflow-hidden rounded-xl border border-primary/10 bg-white/80 shadow-card backdrop-blur-sm">
              <div className="flex items-center gap-2 border-b border-primary/10 bg-surface-100 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-primary/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-secondary/50" />
                <span className="h-2.5 w-2.5 rounded-full bg-ink-muted/30" />
                <span className="ml-3 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                  travelready — checklist studio
                </span>
              </div>

              <div className="p-6 lg:p-8">
                <div className="mb-6">
                  <label className="mb-3 block text-xs font-semibold uppercase tracking-widest text-ink-muted">
                    1. Destination
                  </label>
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="Where are you headed?"
                    className="w-full rounded-md border border-surface-300 bg-white px-4 py-3 text-ink placeholder-ink-muted transition-all focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                  <div className="mt-2 flex flex-wrap gap-2">
                    {sampleDestinations.map((sample) => (
                      <button
                        key={sample}
                        type="button"
                        onClick={() => setDestination(sample)}
                        className="rounded-md border border-transparent bg-surface-100 px-3 py-1 text-xs text-ink-soft transition-colors hover:border-primary/20 hover:bg-primary/10 hover:text-primary"
                      >
                        {sample}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="mb-3 block text-xs font-semibold uppercase tracking-widest text-ink-muted">
                    2. Trip Type
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {tripTypes.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTripType(t.id)}
                        className={`rounded-md px-4 py-2 text-sm font-medium transition-all duration-200 ${
                          tripType === t.id
                            ? 'bg-primary text-white shadow-glow'
                            : 'border border-primary/10 bg-surface-100 text-ink-soft hover:border-primary/30'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="mb-3 block text-xs font-semibold uppercase tracking-widest text-ink-muted">
                    3. Trip Duration
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {durations.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setDuration(d.id)}
                        className={`rounded-md px-4 py-2 text-sm font-medium transition-all duration-200 ${
                          duration === d.id
                            ? 'bg-secondary text-white shadow-md'
                            : 'border border-primary/10 bg-surface-100 text-ink-soft hover:border-secondary/30'
                        }`}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleGenerate}
                  disabled={!destination.trim() || isGenerating}
                  className="btn-glow flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-primary-dark py-3.5 font-semibold text-white transition-all duration-300 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Building Checklist...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-5 w-5" />
                      Generate Checklist
                    </>
                  )}
                </button>

                {isGenerating && (
                  <div className="mt-6 overflow-hidden text-sm text-primary/80">
                    <p className="animate-pulse">▸ Checking weather for {destination.trim().slice(0, 30)}...</p>
                    <p className="animate-pulse opacity-70">▸ Matching gear to {tripType} trips...</p>
                    <p className="animate-pulse opacity-50">▸ Sizing list for a {duration} trip...</p>
                  </div>
                )}

                {checklist && (
                  <div className="mt-8 animate-fade-in">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-ink-muted">
                          Generated Checklist Preview
                        </p>
                        <p className="mt-1 text-sm text-ink-soft">
                          For <span className="font-medium text-ink">{checklist.destination}</span>
                          {' · '}
                          {checklist.tripLabel}
                          {' · '}
                          {checklist.durationLabel}
                        </p>
                      </div>
                      <div className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
                        ~{checklist.itemCount} items
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {checklist.sections.map((section, index) => (
                        <div
                          key={section.label}
                          className="animate-slide-check rounded-xl border border-primary/10 bg-gradient-to-br from-surface-50 to-white p-4"
                          style={{ animationDelay: `${index * 120}ms` }}
                        >
                          <h5 className="text-xs font-bold uppercase tracking-wide text-primary">
                            {section.label}
                          </h5>
                          <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">
                            {section.body}
                          </p>
                        </div>
                      ))}
                    </div>

                    <p className="mt-4 text-center text-xs text-ink-muted">
                      Simulated preview personalized to your trip. Sign up for
                      the full interactive checklist and offline PDF export.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
