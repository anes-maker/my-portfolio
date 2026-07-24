import FadeIn from '../components/FadeIn'

export default function FooterSection() {
  return (
    <FadeIn as="footer" delay={0} y={20} className="border-t border-[rgba(228,222,215,0.1)] px-5 py-8 sm:px-8 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-xs uppercase tracking-widest text-[#95979D]">Copyright 2026 · Anes</p>
        <p className="text-xs uppercase tracking-widest text-[#95979D]">Need help with a website? DM me</p>
        <div className="flex items-center gap-5 text-xs font-medium uppercase tracking-widest text-[#E4DED7]">
          <a href="#" className="transition-opacity duration-200 hover:opacity-70">
            LinkedIn
          </a>
          <a href="#" className="transition-opacity duration-200 hover:opacity-70">
            GitHub
          </a>
        </div>
      </div>
    </FadeIn>
  )
}
