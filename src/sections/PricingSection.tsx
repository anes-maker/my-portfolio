import { Check, Sparkles } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import Magnet from '../components/Magnet'

interface Plan {
  number: string
  name: string
  subtitle: string
  originalPrice: string
  price: string
  delivery: string
  features: string[]
  highlighted?: boolean
}

const PLANS: Plan[] = [
  {
    number: '01',
    name: 'Landing Page',
    subtitle: 'Single Page',
    originalPrice: '$1,200',
    price: '$1,020',
    delivery: '5-7 business days',
    features: [
      'Fully custom single-page design (not a template)',
      '6-8 sections: hero, animated stats counter, about/intro, services or products, testimonials, intro video, FAQ, contact/booking',
      'Basic animations (counters, hover effects, scroll animations)',
      'Fully responsive design (desktop, tablet, mobile)',
      'One language (Arabic or English)',
      'Social media and external links integration',
      '5 free revisions within 30 days of delivery (3 + 2 bonus)',
    ],
  },
  {
    number: '02',
    name: 'Business Site',
    subtitle: 'Multi-Page Website',
    originalPrice: '$2,000',
    price: '$1,700',
    delivery: '10-14 business days',
    highlighted: true,
    features: [
      '4 separate pages: Home, About, Services, Contact',
      'Fully custom design for each page at the same quality and animation level',
      'Complete navigation between pages',
      'Basic SEO optimization (titles, meta descriptions, proper structure)',
      'Fully responsive design',
      'One language (Arabic or English)',
      'Working contact form',
      '5 free revisions within 30 days of delivery (3 + 2 bonus)',
    ],
  },
  {
    number: '03',
    name: 'Custom Premium Site',
    subtitle: 'Full Custom Build',
    originalPrice: '$3,000',
    price: '$2,550',
    delivery: '3-4 weeks',
    features: [
      '6+ pages depending on project needs',
      'Full custom brand identity (colors, fonts, unified visual style)',
      'Advanced animations (GSAP / Framer Motion or equivalent)',
      'Additional integrations: booking forms, third-party tools, advanced interactive elements',
      'Advanced SEO optimization across all pages',
      'Fully responsive design, tested across all devices',
      'One language (Arabic or English)',
      '5 free revisions within 30 days of delivery (3 + 2 bonus)',
    ],
  },
]

function PlanCard({ plan, index }: { plan: Plan; index: number }) {
  return (
    <FadeIn
      delay={index * 0.1}
      className={`relative flex flex-col gap-6 rounded-[32px] border p-8 ${
        plan.highlighted
          ? 'border-[#E4DED7]/40 bg-[#212531]'
          : 'border-[rgba(228,222,215,0.12)] bg-[#212531]'
      }`}
    >
      {plan.highlighted && (
        <span className="absolute -top-3 left-8 rounded-full bg-[#E4DED7] px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#0E1016]">
          Most Popular
        </span>
      )}

      <span className="text-xs uppercase tracking-widest text-[#95979D]">{plan.number} · {plan.subtitle}</span>

      <h3 className="font-medium text-white" style={{ fontSize: 'clamp(1.3rem, 2.4vw, 1.75rem)' }}>
        {plan.name}
      </h3>

      <div className="flex items-baseline gap-3">
        <span className="hero-heading font-black" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
          {plan.price}
        </span>
        <span className="text-base text-[#95979D] line-through">{plan.originalPrice}</span>
      </div>

      <ul className="flex flex-1 flex-col gap-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm leading-relaxed text-[#95979D]">
            <Check size={16} className="mt-0.5 shrink-0 text-[#E4DED7]" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <p className="text-xs uppercase tracking-widest text-[#95979D]">Delivery: {plan.delivery}</p>

      <Magnet padding={40} magnetStrength={7}>
        <a
          href="#contact"
          className={`block w-full rounded-full px-6 py-3 text-center text-sm font-medium uppercase tracking-widest transition-colors duration-200 ${
            plan.highlighted
              ? 'bg-[#E4DED7] text-[#0E1016] hover:bg-white'
              : 'border border-[#E4DED7]/40 text-[#E4DED7] hover:bg-[#E4DED7]/10'
          }`}
        >
          Get Started
        </a>
      </Magnet>
    </FadeIn>
  )
}

export default function PricingSection() {
  return (
    <section className="px-5 py-20 sm:px-8 md:px-10 md:py-28">
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading text-center font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Pricing
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-center text-sm uppercase tracking-widest text-[#95979D] sm:text-base">
          Clear packages, no surprises — pick the scope that fits your project
        </p>
      </FadeIn>

      <FadeIn delay={0.1} y={20} className="mx-auto mb-16 mt-8 flex max-w-xl sm:mb-20">
        <div className="mx-auto flex items-center gap-3 rounded-full border border-[#E4DED7]/30 bg-[#212531] px-6 py-3">
          <Sparkles size={18} className="shrink-0 text-[#E4DED7]" />
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E4DED7] sm:text-sm">
            Limited-time offer: 15% off every package + 2 extra free revisions
          </p>
        </div>
      </FadeIn>

      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
        {PLANS.map((plan, i) => (
          <PlanCard key={plan.number} plan={plan} index={i} />
        ))}
      </div>
    </section>
  )
}
