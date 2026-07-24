import FadeIn from '../components/FadeIn'
import LiveProjectButton from '../components/LiveProjectButton'

const WHATSAPP_NUMBER = '213794178198'
const WHATSAPP_MESSAGE = "Hi Anes! I found your portfolio and I'd like to talk about a project."
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

export default function ContactSection() {
  return (
    <section id="contact" className="px-5 py-24 text-center sm:px-8 md:px-10 md:py-32">
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(3.5rem, 16vw, 220px)' }}
        >
          Let&apos;s talk
        </h2>
      </FadeIn>

      <FadeIn delay={0.15} y={20}>
        <p
          className="mx-auto mt-6 max-w-xl text-[#95979D]"
          style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.25rem)' }}
        >
          Got a question, proposal, project, or want to work together on something?
        </p>
      </FadeIn>

      <FadeIn delay={0.3} y={20} className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <LiveProjectButton label="Chat on WhatsApp" href={WHATSAPP_URL} />
      </FadeIn>
    </section>
  )
}
