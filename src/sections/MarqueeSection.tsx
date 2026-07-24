import {
  SiFigma,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiHtml5,
  SiCss,
  SiNodedotjs,
  SiGit,
  SiTailwindcss,
} from 'react-icons/si'
import LogoLoop from '../components/LogoLoop'

const TOOL_LOGOS = [
  { node: <SiJavascript />, title: 'JavaScript', href: 'https://developer.mozilla.org/docs/Web/JavaScript' },
  { node: <SiTypescript />, title: 'TypeScript', href: 'https://www.typescriptlang.org' },
  { node: <SiReact />, title: 'React', href: 'https://react.dev' },
  { node: <SiNextdotjs />, title: 'Next.js', href: 'https://nextjs.org' },
  { node: <SiHtml5 />, title: 'HTML5', href: 'https://developer.mozilla.org/docs/Web/HTML' },
  { node: <SiCss />, title: 'CSS', href: 'https://developer.mozilla.org/docs/Web/CSS' },
  { node: <SiTailwindcss />, title: 'Tailwind CSS', href: 'https://tailwindcss.com' },
  { node: <SiNodedotjs />, title: 'Node.js', href: 'https://nodejs.org' },
  { node: <SiGit />, title: 'Git', href: 'https://git-scm.com' },
  { node: <SiFigma />, title: 'Figma', href: 'https://www.figma.com' },
]

export default function MarqueeSection() {
  return (
    <section className="overflow-hidden pb-10 pt-24 sm:pt-32 md:pt-40" style={{ background: '#0E1016' }}>
      <div style={{ color: '#E4DED7' }}>
        <LogoLoop
          logos={TOOL_LOGOS}
          speed={60}
          direction="left"
          logoHeight={40}
          gap={64}
          hoverSpeed={0}
          scaleOnHover
          fadeOut
          fadeOutColor="#0E1016"
          ariaLabel="Web design and development tools"
        />
      </div>
    </section>
  )
}
