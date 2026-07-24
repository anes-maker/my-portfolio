import { Code2, ArrowUpRight } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import Magnet from '../components/Magnet'

interface Project {
  number: string
  name: string
  category: string
  description: string
  tags: string[]
  image: string
  link?: string
}

const PROJECTS: Project[] = [
  {
    number: '01',
    name: 'Estudio Marén',
    category: 'Client',
    description:
      'This is a modern architecture studio website designed as a replica of the Septiembre Arquitectura platform, featuring a minimalist image-first layout, improved performance, and built using Webflow, Next.js, and TypeScript.',
    tags: ['Webflow', 'Next.js', 'TypeScript'],
    image:
      'https://api.microlink.io/?url=https%3A%2F%2Fwww.septiembrearquitectura.com%2Fen%2F&screenshot=true&meta=false&embed=screenshot.url',
    link: 'https://www.septiembrearquitectura.com/en/',
  },
  {
    number: '02',
    name: 'MechX-AI',
    category: 'Personal',
    description:
      'This is a next-generation engineering platform designed to automate mechanical tasks, offering breakthrough projects, ready-to-use solutions, and collaboration opportunities for building future mechatronics innovations.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    image:
      'https://api.microlink.io/?url=https%3A%2F%2Fmechx--ai.vercel.app%2F&screenshot=true&meta=false&embed=screenshot.url',
    link: 'https://mechx--ai.vercel.app/',
  },
  {
    number: '03',
    name: 'QuantumDock',
    category: 'Client',
    description:
      'This is a website for an AI startup designed to present cutting-edge AI-driven data processing solutions, enabling seamless integration with multiple providers, workflow automation, and data unification.',
    tags: ['Next.js', 'TypeScript', 'Prisma'],
    image:
      'https://api.microlink.io/?url=https%3A%2F%2Fquantum-dock-ai-agent-website.vercel.app%2F&screenshot=true&meta=false&embed=screenshot.url',
    link: 'https://quantum-dock-ai-agent-website.vercel.app/',
  },
]

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reversed = index % 2 === 1

  return (
    <FadeIn
      delay={index * 0.1}
      className={`flex flex-col items-center gap-8 rounded-[32px] border border-[rgba(228,222,215,0.12)] bg-[#212531] p-6 sm:p-8 md:gap-12 md:p-10 ${
        reversed ? 'md:flex-row-reverse' : 'md:flex-row'
      }`}
    >
      <div className="flex w-full flex-col gap-5 md:w-[42%]">
        <div className="flex items-center gap-3">
          <Magnet padding={30} magnetStrength={6}>
            <a
              href="#"
              aria-label={`${project.name} source`}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E4DED7] text-[#0E1016] transition-transform duration-200 hover:scale-105"
            >
              <Code2 size={18} />
            </a>
          </Magnet>
          <Magnet padding={30} magnetStrength={6}>
            <a
              href={project.link ?? '#'}
              target={project.link ? '_blank' : undefined}
              rel={project.link ? 'noreferrer noopener' : undefined}
              aria-label={`${project.name} live link`}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E4DED7] text-[#0E1016] transition-transform duration-200 hover:scale-105"
            >
              <ArrowUpRight size={18} />
            </a>
          </Magnet>
        </div>

        <span className="text-xs uppercase tracking-widest text-[#95979D]">
          {project.number} · {project.category}
        </span>

        <h3 className="font-medium leading-tight text-white" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.6rem)' }}>
          {project.name}
        </h3>

        <p className="leading-relaxed text-[#95979D]" style={{ fontSize: 'clamp(0.9rem, 1.3vw, 1.05rem)' }}>
          {project.description}
        </p>

        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {project.tags.map((tag) => (
            <span key={tag} className="text-xs font-semibold uppercase tracking-widest text-[#E4DED7]">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="w-full overflow-hidden rounded-2xl border border-[rgba(228,222,215,0.12)] bg-[#0E1016] md:w-[58%]">
        <div className="flex items-center gap-1.5 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#95979D]/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#95979D]/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#95979D]/40" />
        </div>
        <img
          src={project.image}
          alt={`${project.name} preview`}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover"
        />
      </div>
    </FadeIn>
  )
}

export default function ProjectsSection() {
  return (
    <section
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0E1016] px-5 py-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10"
      id="projects"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading text-center font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
        <p className="mx-auto mb-16 mt-6 max-w-xl text-center text-sm uppercase tracking-widest text-[#95979D] sm:mb-20 sm:text-base md:mb-28">
          From high-converting landing pages to full product websites — every project here is crafted with
          detail and speed.
        </p>
      </FadeIn>

      <div className="mx-auto flex max-w-5xl flex-col gap-8 md:gap-10">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.number} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}
