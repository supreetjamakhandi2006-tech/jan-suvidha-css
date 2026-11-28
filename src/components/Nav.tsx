const LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Studio', href: '#studio' },
  { label: 'About', href: '#about' },
  { label: 'Journal', href: '#journal' },
  { label: 'Reach Us', href: '#reach-us' },
] as const

export function Nav() {
  return (
    <header className="absolute top-0 left-0 z-10 h-42 w-full">
      <a
        href="#top"
        aria-label="Aethera home"
        className="absolute top-11.5 left-108 font-serif fs-21.5 leading-24 [font-variation-settings:'opsz'_24] text-[#141414]"
      >
        Aethera
        <sup aria-hidden="true" className="absolute top-3 -right-5 font-sans fs-5 leading-5">
          ®
        </sup>
      </a>

      <nav aria-label="Primary" className="absolute top-10 left-382">
        <ul className="flex gap-21.25 fs-9.25 leading-24 whitespace-nowrap">
          {LINKS.map((link, index) => (
            <li key={link.label}>
              <a
                href={link.href}
                aria-current={index === 0 ? 'page' : undefined}
                className={index === 0 ? 'font-medium text-[#1c1c1c]' : 'text-[#858585]'}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <a
        href="#begin"
        className="absolute top-9 left-821 flex h-25 w-95 items-center justify-center rounded-full bg-black fs-10 font-medium whitespace-nowrap text-white"
      >
        Begin Journey
      </a>
    </header>
  )
}
