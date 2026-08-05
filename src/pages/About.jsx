import useDocumentTitle from '../hooks/useDocumentTitle';
import team from '../data/team';
import AnimateOnScroll from '../components/ui/AnimateOnScroll';
import SectionHeading from '../components/ui/SectionHeading';

export default function About() {
  useDocumentTitle(
    'About',
    "Learn about TravelReady's mission to make smart, stress-free trip packing accessible to every traveler through AI."
  );

  return (
    <div className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <SectionHeading
            eyebrow="About TravelReady"
            title="Making Stress-Free Packing Accessible to Every Traveler"
            subtitle="We believe every trip deserves a complete checklist — without an hour of last-minute googling the night before you fly."
          />
        </AnimateOnScroll>

        <AnimateOnScroll delay={100}>
          <div className="max-w-3xl mx-auto mb-20">
            <div className="glass-card rounded-2xl p-8 lg:p-10">
              <h3 className="text-xl font-bold font-display text-ink mb-4">Our Story</h3>
              <p className="text-ink-soft leading-relaxed mb-4">
                TravelReady was founded in Barcelona, Spain by frequent flyers, travel
                agents, and AI engineers who shared one frustration: forgetting a charger,
                an adapter, or the right layer for unpredictable weather on every trip.
              </p>
              <p className="text-ink-soft leading-relaxed mb-4">
                We watched travelers copy the same generic packing lists from old blog
                posts, missing the details that actually mattered for their destination,
                trip length, and planned activities.
              </p>
              <p className="text-ink-soft leading-relaxed">
                So we built an AI checklist studio that understands climate data, trip
                types, and real packing habits. Our mission is simple: help travelers
                leave home prepared, every single time.
              </p>
            </div>
          </div>
        </AnimateOnScroll>


        <AnimateOnScroll delay={150}>
          <div className="max-w-3xl mx-auto mb-20">
            <div className="glass-card rounded-2xl p-8 lg:p-10">
              <h3 className="text-xl font-bold font-display text-ink mb-4">Our AI</h3>
              <p className="text-ink-soft leading-relaxed">
                TravelReady maps destination, weather, trip type, and activity signals through ML recommendation models to generate packing checklists. Ranking and personalization inference are GPU-friendly workloads packaged as a consumer travel product.
              </p>
            </div>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll>
          <SectionHeading
            eyebrow="Our Team"
            title="The People Behind TravelReady"
            subtitle="A Barcelona-based team united by the belief that great trips start with a great packing list."
          />
        </AnimateOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <AnimateOnScroll key={member.id} delay={index * 100}>
              <div className="glass-card rounded-xl p-6 text-center h-full hover:scale-[1.02] hover:shadow-card-hover transition-all duration-300">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-20 h-20 rounded-full mx-auto mb-4 border-2 border-primary/20"
                  loading="lazy"
                />
                <h4 className="font-semibold font-display text-ink text-lg">{member.name}</h4>
                <p className="text-sm text-primary font-medium mb-3">{member.role}</p>
                <p className="text-sm text-ink-soft leading-relaxed">{member.bio}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </div>
  );
}
