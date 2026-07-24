import FadeIn from '../components/FadeIn'

const TESTIMONIALS = [
  {
    quote:
      'What stood out working with Anes was his speed without sacrificing quality. He turned a rough idea into a polished landing page in days, not weeks.',
    name: 'Maria K.',
    role: 'Founder @ Nightfall Games',
  },
  {
    quote:
      'I came with just an idea for our product launch, and Anes turned it into a sleek, high-performing website. Handled everything from design to development.',
    name: 'Devon R.',
    role: 'Founder @ Pixel Forge Studio',
  },
  {
    quote:
      "Anes's attention to layout and detail is unmatched. Every page felt production-ready straight out of the box.",
    name: 'Lena M.',
    role: 'Producer @ Orbit Interactive',
  },
]

export default function TestimonialsSection() {
  return (
    <section className="px-5 py-20 sm:px-8 md:px-10 md:py-28">
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading text-center font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Testimonials
        </h2>
        <p className="mx-auto mb-16 mt-6 max-w-xl text-center text-sm uppercase tracking-widest text-[#95979D] sm:mb-20 sm:text-base">
          Real stories from studios and collaborators who&apos;ve seen the work firsthand
        </p>
      </FadeIn>

      <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <FadeIn
            key={t.name}
            delay={i * 0.08}
            className="flex flex-col justify-between gap-6 rounded-[24px] border border-[rgba(228,222,215,0.12)] bg-[#212531] p-6"
          >
            <p className="text-sm leading-relaxed text-[#E4DED7]">&ldquo;{t.quote}&rdquo;</p>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-white">{t.name}</p>
              <p className="text-xs text-[#95979D]">{t.role}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
