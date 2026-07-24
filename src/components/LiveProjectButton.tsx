import Magnet from './Magnet'

interface LiveProjectButtonProps {
  className?: string
  label?: string
  href?: string
}

export default function LiveProjectButton({ className = '', label = 'Book A Call', href }: LiveProjectButtonProps) {
  const sharedClassName =
    'whitespace-nowrap rounded-full border border-[#E4DED7]/40 px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#E4DED7] transition-colors duration-200 hover:bg-[#E4DED7]/10 sm:px-10 sm:py-3.5 sm:text-base'

  return (
    <Magnet padding={50} magnetStrength={5} wrapperClassName={className}>
      {href ? (
        <a href={href} target="_blank" rel="noreferrer noopener" className={`inline-block ${sharedClassName}`}>
          {label}
        </a>
      ) : (
        <button type="button" className={sharedClassName}>
          {label}
        </button>
      )}
    </Magnet>
  )
}
