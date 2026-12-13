import { useState } from 'react'
import { EMAIL, SOCIALS } from '../content'

// Optional: set VITE_FORM_ENDPOINT (e.g. a Formspree URL) to send without an email app.
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT

const FIELDS = [
  { name: 'name', label: 'Name', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'Contact number (optional)', type: 'tel', autoComplete: 'tel' },
  { name: 'message', label: 'Describe your project', multiline: true },
]
const SERVICES = ['Brand strategy', 'Design', 'PR', 'Social media']
const EMPTY = { name: '', email: '', phone: '', message: '' }

function validate(v) {
  const errors = {}
  if (!v.name.trim()) errors.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errors.email = 'Enter a valid email, like name@company.com.'
  const digits = v.phone.replace(/\D/g, '')
  if (v.phone.trim() && (digits.length < 7 || digits.length > 15)) errors.phone = 'Enter 7 to 15 digits, or leave this empty.'
  if (v.message.trim().length < 20) errors.message = 'Tell us a little more (at least 20 characters).'
  return errors
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [services, setServices] = useState([])
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const change = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((er) => ({ ...er, [name]: undefined }))
    setStatus('idle')
  }
  const toggle = (s) => setServices((list) => (list.includes(s) ? list.filter((x) => x !== s) : [...list, s]))

  async function submit(e) {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) return document.getElementById(first).focus()

    const data = { ...values, services: services.join(', ') || 'Not specified' }
    if (!ENDPOINT) {
      const body = `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || '-'}\nServices: ${data.services}\n\n${data.message}`
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Project enquiry from ${data.name}`)}&body=${encodeURIComponent(body)}`
      return setStatus('drafted')
    }
    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error()
      setValues(EMPTY)
      setServices([])
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  const messages = {
    drafted: `Your email app should now show a draft. Press send there. If nothing opened, write to ${EMAIL}.`,
    sent: 'Thanks, your enquiry has been sent.',
    failed: `That did not send. Your text is still here, so try again or write to ${EMAIL}.`,
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:py-20 lg:grid-cols-[2fr_3fr] lg:gap-16">
      <div>
        <h1 className="font-display text-4xl leading-tight font-semibold md:text-5xl">Tell us about your project</h1>
        <p className="mt-4 text-lg">Find out how we can help your business grow.</p>
        <dl className="mt-10 space-y-6">
          <div>
            <dt className="font-bold">Email</dt>
            <dd><a href={`mailto:${EMAIL}`} className="underline hover:text-sea">{EMAIL}</a></dd>
          </div>
          <div>
            <dt className="font-bold">Our office</dt>
            <dd>Delhi, India</dd>
          </div>
          <div>
            <dt className="font-bold">Follow us</dt>
            <dd className="flex flex-wrap gap-4">
              {SOCIALS.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noreferrer" className="underline hover:text-sea">{label}</a>)}
            </dd>
          </div>
        </dl>
      </div>

      <form onSubmit={submit} noValidate className="space-y-5 rounded-3xl bg-[#dce5e8] p-6 shadow-sm md:p-10">
        <fieldset>
          <legend className="font-bold">What do you need? (optional)</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {SERVICES.map((s) => (
              <button type="button" key={s} onClick={() => toggle(s)} aria-pressed={services.includes(s)}
                className={`min-h-11 rounded-full border px-4 font-medium ${services.includes(s) ? 'border-sea bg-sea text-white' : 'border-sea/30 hover:border-sea'}`}>
                {s}
              </button>
            ))}
          </div>
        </fieldset>

        {FIELDS.map(({ name, label, type = 'text', multiline, autoComplete }) => {
          const Tag = multiline ? 'textarea' : 'input'
          return (
            <div key={name}>
              <label htmlFor={name} className="mb-1.5 block font-bold">{label}</label>
              <Tag id={name} name={name} value={values[name]} onChange={change} autoComplete={autoComplete}
                {...(multiline ? { rows: 5 } : { type })}
                aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-error` : undefined}
                className={`w-full rounded-xl border bg-foam/50 px-4 py-3 text-base ${errors[name] ? 'border-red-700' : 'border-deep/20'}`} />
              {errors[name] && <p id={`${name}-error`} className="mt-1 text-sm text-red-700">{errors[name]}</p>}
            </div>
          )
        })}

        <button disabled={status === 'sending'}
          className="min-h-12 w-full rounded-full bg-coral font-bold hover:brightness-110 disabled:opacity-60">
          {status === 'sending' ? 'Sending…' : ENDPOINT ? 'Send enquiry' : 'Create email draft'}
        </button>
        <p role="status" className="font-medium">{messages[status]}</p>
      </form>
    </div>
  )
}
