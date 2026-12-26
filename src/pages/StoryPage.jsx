import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
import { IMAGES, STORY_MILESTONES, TEAM_MEMBERS, IMPACT_STATS } from '../data/cafeData';
import { RevealLines, RevealBlock, AnimatedCounter } from '../components/MotionPrimitives';

const VALUES = [
  {
    title: 'Long-term farm kinship',
    body: 'We return to the same fourteen cooperatives each harvest cycle, committing multi-year purchasing volumes before the cherries ripen.',
  },
  {
    title: 'Gentle on the soil',
    body: 'Shade-grown canopy coffee, solar-powered roasting prep, compostable kraft bags, and organic milk from pasture-raised Oregon dairies.',
  },
  {
    title: 'Unhurried hospitality',
    body: 'No loud blenders or rushed turn-times — sunlit walnut tables, stoneware warmed on the machine, and calm conversation.',
  },
];

export default function StoryPage() {
  return (
    <div className="bg-cream text-espresso pt-28 sm:pt-32 pb-20">
      <section className="max-w-7xl mx-auto px-6 sm:px-8 pb-16 sm:pb-20 space-y-12">
        <div className="max-w-3xl space-y-4">
          <p className="text-[12px] text-muted">Story, since 2018</p>
          <RevealLines
            as="h1"
            immediate
            lines={['Built around patience and direct trade']}
            className="font-display text-[36px] sm:text-[52px] leading-[1.06] tracking-[-0.02em]"
          />
          <p className="text-[16px] text-secondary leading-relaxed max-w-2xl">
            Ochre began in a brick carriage house with a borrowed drum roaster, twenty neighbors, and one belief: daily coffee should taste like where it grew.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          <div className="md:col-span-8 aspect-[16/10] rounded-[14px] overflow-hidden bg-cream-elevated border hairline">
            <img
              src={IMAGES.cafeInterior}
              alt="Sunlit Ochre cafe interior with walnut booths and olive courtyard"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-4 aspect-[4/5] rounded-[14px] overflow-hidden bg-cream-elevated border hairline">
            <img
              src={IMAGES.coffeeCherries}
              alt="Ripe coffee cherries on branch in morning highland mist"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Stat row — numbers only, no decorative icons */}
      <section className="surface-espresso border-y hairline-dark py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {IMPACT_STATS.map((stat) => (
            <div key={stat.label} className="space-y-2 border-l hairline-dark pl-5">
              <p className="font-mono text-[32px] sm:text-[38px] font-medium text-ink-light leading-none tabular-nums">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-[13px] text-[#a8a095] leading-snug max-w-[180px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-20 border-b hairline">
        <div className="space-y-2 mb-12">
          <p className="text-[12px] text-muted">Commitments</p>
          <h2 className="font-display text-[32px] sm:text-[40px] leading-[1.1] tracking-[-0.02em]">
            What guides the bar
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VALUES.map((val, idx) => (
            <RevealBlock key={val.title} delay={idx * 0.05}>
              <div className="pt-5 border-t hairline space-y-2.5">
                <h3 className="text-[17px] font-medium text-espresso">{val.title}</h3>
                <p className="text-[14px] text-secondary leading-relaxed">{val.body}</p>
              </div>
            </RevealBlock>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-5xl mx-auto px-6 sm:px-8 py-20 border-b hairline">
        <div className="space-y-2 mb-10">
          <p className="text-[12px] text-muted">Timeline</p>
          <h2 className="font-display text-[32px] sm:text-[40px] leading-[1.1] tracking-[-0.02em]">
            Seven harvests later
          </h2>
        </div>

        <div className="divide-y hairline border-t border-b">
          {STORY_MILESTONES.map((m) => (
            <div
              key={m.year}
              className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline"
            >
              <span className="sm:col-span-2 font-mono text-[14px] text-accent-ink tabular-nums">
                {m.year}
              </span>
              <h3 className="sm:col-span-4 text-[16px] font-medium text-espresso">
                {m.title}
              </h3>
              <p className="sm:col-span-6 text-[14px] text-secondary leading-relaxed">
                {m.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 pt-20 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-[12px] text-muted">Team</p>
            <h2 className="font-display text-[32px] sm:text-[40px] leading-[1.1] tracking-[-0.02em]">
              People behind the bar
            </h2>
          </div>
          <Link
            to="/visit"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-accent-ink hover:text-espresso transition-colors duration-150 self-start sm:self-auto"
          >
            <span>Visit us</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.name}
              className="rounded-[14px] bg-card border hairline p-3 flex flex-col gap-4"
            >
              <div className="aspect-[4/3] rounded-[10px] overflow-hidden bg-cream-elevated">
                <img
                  src={member.image}
                  alt={`${member.name}, ${member.role}`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-2 pb-2 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-[12px] text-muted">{member.role}</p>
                  <h3 className="text-[17px] font-medium text-espresso">{member.name}</h3>
                  <p className="text-[14px] text-secondary leading-relaxed">{member.bio}</p>
                </div>
                <p className="pt-3 border-t hairline text-[12px] text-muted">
                  Daily cup: <span className="text-espresso">{member.favorite}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
