import FadeIn from '../components/FadeIn'

const SKILL_GROUPS = [
  {
    label: 'Frontend',
    tools: 'JavaScript (ES6+), React, Next.js, TypeScript, Tailwind CSS.',
  },
  {
    label: 'Backend & Tools',
    tools: 'Node.js, Express.js, REST APIs, PostgreSQL, Git/GitHub.',
  },
  {
    label: 'Design',
    tools: 'Figma, Framer Motion, UI/UX Design, Design Systems.',
  },
]

export default function SkillsSection() {
  return (
    <section className="px-5 py-20 sm:px-8 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-[1.4fr_1fr] md:gap-10">
        <FadeIn delay={0} y={30}>
          <h2
            className="font-black uppercase leading-[0.95] tracking-tight text-white"
            style={{ fontSize: 'clamp(2rem, 5.5vw, 4rem)' }}
          >
            I design fast, build clean, ship impact.
          </h2>

          <div className="mt-8 flex flex-col gap-5 text-[#95979D]" style={{ fontSize: 'clamp(0.95rem, 1.3vw, 1.1rem)' }}>
            <p>
              I specialize in crafting striking landing pages and websites for startups, brands, and products.
              I&apos;m passionate about building software that makes a difference.
            </p>
            <p>
              When I&apos;m not designing or shipping code, you&apos;ll find me exploring new game worlds,
              browsing design inspiration on Dribbble, or tinkering with side projects.
            </p>
            <p>
              I&apos;m currently working on some exciting projects that I can&apos;t wait to share with you. But
              I&apos;m always open to new opportunities and collaborations.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.15} y={30} className="flex flex-col gap-8">
          {SKILL_GROUPS.map((group) => (
            <div key={group.label}>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-white">{group.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#95979D]">{group.tools}</p>
            </div>
          ))}
        </FadeIn>
      </div>
    </section>
  )
}
