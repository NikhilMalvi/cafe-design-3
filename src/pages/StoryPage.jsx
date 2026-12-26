import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight } from '@phosphor-icons/react';
import { IMAGES, STORY_MILESTONES, TEAM_MEMBERS, IMPACT_STATS } from '../data/cafeData';
import { RevealLines, RevealBlock, ImageCurtain, AnimatedCounter } from '../components/MotionPrimitives';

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
  const timelineRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="bg-cream text-espresso pt-28 sm:pt-32 pb-20">
      <section className="max-w-7xl mx-auto px-6 sm:px-8 pb-16 sm:pb-20 space-y-12">
        <div className="max-w-3xl space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
            Our Story · Since 2018
          </p>
          <RevealLines
            as="h1"
            immediate
            lines={['Built around patience', '& direct trade.']}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.01] tracking-tight"
          />
          <p className="text-[16px] text-secondary leading-relaxed max-w-2xl">
            Ochre began in a brick carriage house with a borrowed drum roaster, twenty neighbors, and one belief: daily coffee should taste like where it grew.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          <div className="md:col-span-8">
            <ImageCurtain
              eager
              src={IMAGES.cafeInterior}
              alt="Sunlit Ochre cafe interior with walnut booths and olive courtyard"
              className="aspect-[16/10] rounded-[14px] border hairline"
            />
          </div>
          <div className="md:col-span-4">
            <ImageCurtain
              eager
              delay={0.1}
              src={IMAGES.coffeeCherries}
              alt="Ripe coffee cherries on branch in morning highland mist"
              className="aspect-[4/5] rounded-[14px] border hairline"
            />
          </div>
        </div>
      </section>

      {/* Stat row */}
      <section className="surface-espresso border-y hairline-dark py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {IMPACT_STATS.map((stat) => (
            <div key={stat.label} className="space-y-2 border-l hairline-dark pl-5">
              <p className="font-display text-4xl sm:text-5xl font-bold text-honey leading-none tabular-nums">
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
          <RevealLines
            as="h2"
            lines={['What guides the bar']}
            className="font-display text-[32px] sm:text-[42px] leading-[1.08] tracking-[-0.02em]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VALUES.map((val, idx) => (
            <RevealBlock key={val.title} delay={idx * 0.06}>
              <div className="pt-5 border-t hairline space-y-2.5">
                <h3 className="text-[17px] font-medium text-espresso">{val.title}</h3>
                <p className="text-[14px] text-secondary leading-relaxed">{val.body}</p>
              </div>
            </RevealBlock>
          ))}
        </div>
      </section>

      {/* Scroll-linked vertical progress timeline */}
      <section ref={timelineRef} className="max-w-5xl mx-auto px-6 sm:px-8 py-20 border-b hairline">
        <div className="space-y-2 mb-12">
          <p className="text-[12px] text-muted">Timeline</p>
          <RevealLines
            as="h2"
            lines={['Seven harvests later']}
            className="font-display text-[32px] sm:text-[42px] leading-[1.08] tracking-[-0.02em]"
          />
        </div>

        <div className="relative pl-7 sm:pl-10">
          {/* Background vertical track */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] bg-parchment"
          />
          {/* Scroll-grown accent fill */}
          <motion.div
            aria-hidden="true"
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] bg-terracotta origin-top"
            style={prefersReduced ? undefined : { scaleY: lineScaleY }}
          />

          <div className="space-y-10">
            {STORY_MILESTONES.map((m, idx) => (
              <RevealBlock key={m.year} delay={idx * 0.05}>
                <div className="relative grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] sm:-left-[33px] top-1.5 w-2.5 h-2.5 rounded-full bg-card border-2 border-terracotta"
                  />
                  <span className="sm:col-span-2 font-mono text-[14px] text-accent-ink tabular-nums">
                    {m.year}
                  </span>
                  <h3 className="sm:col-span-4 text-[17px] font-medium text-espresso">
                    {m.title}
                  </h3>
                  <p className="sm:col-span-6 text-[14px] text-secondary leading-relaxed">
                    {m.description}
                  </p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 pt-20 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-[12px] text-muted">Team</p>
            <h2 className="font-display text-[32px] sm:text-[42px] leading-[1.08] tracking-[-0.02em]">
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
          {TEAM_MEMBERS.map((member, idx) => (
            <RevealBlock key={member.name} delay={idx * 0.06}>
              <article className="group h-full rounded-[14px] bg-card border hairline p-3 flex flex-col gap-4">
                <ImageCurtain
                  src={member.image}
                  alt={`${member.name}, ${member.role}`}
                  delay={idx * 0.06}
                  hoverZoom
                  className="aspect-[4/3] rounded-[10px]"
                />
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
            </RevealBlock>
          ))}
        </div>
      </section>
    </div>
  );
}
