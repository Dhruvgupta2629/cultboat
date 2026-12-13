import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PEOPLE, PHOTOS, STEPS } from '../content'

const wrap = 'mx-auto max-w-6xl px-5'
const h2 = 'font-display text-3xl font-semibold md:text-4xl'
const cta = 'inline-flex min-h-12 items-center justify-center rounded-full bg-coral px-7 font-bold text-deep transition hover:brightness-110'

function Photo({ src, alt, className }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div className={`${className} rounded-2xl bg-sea/20`} role="img" aria-label={`${alt} image unavailable`} />
  return <img src={src} alt={alt} loading="lazy"
    onError={() => setFailed(true)} className={`${className} rounded-2xl object-cover shadow-lg`} />
}

export default function About() {
  return (
    <>
      <section className="bg-sea text-foam">
        <div className={`${wrap} py-16 md:py-28`}>
          <p className="mb-4 font-bold text-foam/80">Creative studio in Delhi for brand strategy and digital creation</p>
          <h1 className="max-w-4xl font-display text-4xl leading-tight font-semibold md:text-6xl lg:text-7xl">
            Everybody loves a good story and we love to build them.
          </h1>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className={cta}>Start a project</Link>
            <button onClick={() => document.getElementById('process').scrollIntoView()}
              className="min-h-12 rounded-full border border-foam/60 px-7 font-bold hover:bg-foam/10">
              See how we work
            </button>
          </div>
          <dl className="mt-14 flex gap-12 border-t border-foam/20 pt-8">
            {[['10+', 'Years'], ['50+', 'Brands served']].map(([n, label]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="text-sm text-foam/80">{label}</dt>
                <dd className="font-display text-4xl">{n}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={`${wrap} grid gap-10 py-16 md:grid-cols-2 md:py-24`}>
        <div>
          <h2 className={h2}>Our studio</h2>
          <p className="mt-5 text-lg leading-relaxed">
            We specialise in brand strategy and digital creation. We enjoy a close working relationship
            with each of our clients and build meaningful digital experiences.
          </p>
        </div>
        <div>
          <h2 className={h2}>Our people</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {PEOPLE.map((p) =>             <li key={p} className="rounded-full border border-sea/30 bg-[#dce5e8] px-4 py-2 font-medium">{p}</li>)}
          </ul>
          <p className="mt-5 text-lg">And most importantly, communicators.</p>
        </div>
      </section>

      <section aria-label="Behind the scenes" className={`${wrap} grid gap-4 sm:grid-cols-2 md:grid-cols-3`}>
        {PHOTOS.map(({ src, alt }, i) => (
          <Photo key={src} src={src} alt={alt} className={`h-72 w-full md:h-96 ${i === 0 ? 'sm:col-span-2 md:col-span-1' : ''}`} />
        ))}
      </section>

      <section id="process" className={`${wrap} scroll-mt-20 py-16 md:py-24`}>
        <h2 className={h2}>How we work</h2>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="rounded-2xl bg-[#dce5e8] p-6">
              <span className="font-display text-3xl text-sea" aria-hidden="true">{i + 1}</span>
              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <p className="mt-2 leading-relaxed text-deep/75">{text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14 flex flex-col items-start gap-5 rounded-3xl bg-deep p-8 text-foam md:flex-row md:items-center md:justify-between md:p-12">
          <p className="max-w-xl font-display text-2xl md:text-3xl">Have a story to tell? Let's build it together.</p>
          <Link to="/contact" className={cta}>Contact us</Link>
        </div>
      </section>
    </>
  )
}
