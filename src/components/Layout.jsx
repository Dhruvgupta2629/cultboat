import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { SITE, SOCIALS } from '../content'

const external = [['Design', `${SITE}/design`], ['PR', `${SITE}/PR`], ['Social', `${SITE}/social-scroll`]]
const internal = [['About', '/about'], ['Contact', '/contact']]

function Brand() {
  return (
    <span className="flex h-11 items-center gap-1" aria-label="Cultre Boat">
      <img src="/logo-anchor.png" alt="" className="h-8 w-auto" />
      <img src="/logo-flower.png" alt="" className="h-9 w-auto" />
      <img src="/logo-lighthouse.png" alt="" className="h-8 w-auto" />
    </span>
  )
}

function Links({ className }) {
  return (
    <>
      {external.map(([label, href]) => (
        <a
          key={label}
          href={href}
          onClick={(event) => {
            event.preventDefault()
            if (window.confirm(`You are leaving this redesign concept and opening the official ${label} page on CultreBoat.com.`)) {
              window.open(href, '_blank', 'noopener,noreferrer')
            }
          }}
          className={`${className} hover:text-coral`}
        >
          {label}
        </a>
      ))}
      {internal.map(([label, to]) => (
        <NavLink key={to} to={to} end
          className={({ isActive }) => `${className} hover:text-coral ${isActive ? 'underline decoration-coral decoration-2 underline-offset-8' : ''}`}>
          {label}
        </NavLink>
      ))}
    </>
  )
}

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
    const title = pathname === '/contact' ? 'Contact' : pathname === '/about' ? 'About' : 'Creative Studio'
    document.title = `${title} | Cultre Boat redesign concept`
  }, [pathname])

  useEffect(() => {
    if (!sessionStorage.getItem('cultreboat-rebuild-notice')) {
      sessionStorage.setItem('cultreboat-rebuild-notice', 'seen')
      window.alert('About and Contact are rebuilt pages in this redesign concept.')
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="flex min-h-screen flex-col">
      <button onClick={() => document.getElementById('main').focus()}
        className="sr-only focus:not-sr-only focus:bg-white focus:p-3">Skip to content</button>

      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#2a4862] text-white">
        <div className="mx-auto flex h-20 max-w-[1500px] items-center justify-between px-5 md:px-8">
          <Link to="/" aria-label="Cultre Boat home"><Brand /></Link>
          <nav aria-label="Main" className="hidden items-center gap-8 text-sm font-bold tracking-wide md:flex">
            <Links className="" />
          </nav>
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu"
            className="min-h-11 rounded-full border border-white/50 px-5 text-sm font-bold md:hidden">
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
        {open && (
          <nav id="menu" aria-label="Mobile" className="flex flex-col border-t border-deep/10 px-5 pb-4 md:hidden">
            <Links className="py-3 text-lg font-bold" />
          </nav>
        )}
      </header>

      <main id="main" tabIndex={-1} className="flex-1 outline-none"><Outlet /></main>

      <footer className="bg-deep text-foam">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm md:flex-row md:items-center md:justify-between">
          <p>Redesign concept for an assignment. Not the official Cultre Boat website.</p>
          <ul className="flex gap-6 font-bold">
            {SOCIALS.map(([label, href]) => (
              <li key={label}><a href={href} target="_blank" rel="noreferrer" className="hover:text-coral">{label}</a></li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  )
}
