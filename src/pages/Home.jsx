import { Link } from 'react-router-dom'
import { SITE } from '../content'

const sections = [
  {
    label: 'DESIGN',
    href: `${SITE}/design`,
    image: `${SITE}/Design/webp/Design-image1.webp`,
  },
  {
    label: 'PR',
    href: `${SITE}/PR`,
    image: `${SITE}/PR-images/webp/PR-section2-img1.webp`,
  },
  {
    label: 'SOCIAL',
    href: `${SITE}/social-scroll`,
    image: `${SITE}/Grids/pernia/main.avif`,
  },
]

export default function Home() {
  return (
    <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-[#2a4862] text-white">
      <div className="grid h-[calc(100vh-5rem)] grid-cols-1 md:grid-cols-3">
        {sections.map((section, index) => (
          <a
            key={section.label}
            href={section.href}
            onClick={(event) => {
              event.preventDefault()
              if (window.confirm(`You are leaving this redesign concept and opening the official ${section.label} page on CultreBoat.com.`)) {
                window.open(section.href, '_blank', 'noopener,noreferrer')
              }
            }}
            className={`group relative isolate flex items-end justify-center overflow-hidden ${
              index === 0 ? 'border-r border-white/10' : index === 1 ? 'border-r border-white/10' : ''
            }`}
          >
            <img
              src={section.image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              onError={(event) => { event.currentTarget.style.display = 'none' }}
            />
            <div
              className={`absolute inset-0 ${
                index === 0
                  ? 'bg-[#b51f24]/75'
                  : index === 1
                    ? 'bg-[#172b3d]/35'
                    : 'bg-[#2a4862]/55'
              } transition group-hover:bg-[#172b3d]/25`}
            />
            <h1 className="relative z-10 mb-[13vh] text-center text-5xl font-semibold tracking-[0.04em] md:text-6xl lg:text-7xl">
              {section.label}
            </h1>
            <span className="absolute bottom-8 right-8 z-10 text-xs font-semibold tracking-[0.16em] opacity-75">
              {index === 0 ? 'DECODING BRANDING' : index === 1 ? 'DECODING IMPACT' : 'SCROLL AND SELECT'}
            </span>
          </a>
        ))}
      </div>

      <Link
        to="/contact"
        className="absolute bottom-6 left-6 z-20 min-h-11 rounded-full border border-white/70 px-5 py-3 text-xs font-bold tracking-[0.12em] backdrop-blur md:hidden"
      >
        CONTACT
      </Link>
    </section>
  )
}
