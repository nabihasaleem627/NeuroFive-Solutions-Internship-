import { useState } from 'react'
import { Mail, Linkedin, Github, MapPin, Send } from 'lucide-react'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import { profile } from '../../data/content'

const contacts = [
  {
    type: 'Email',
    icon: Mail,
    label: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    type: 'LinkedIn',
    icon: Linkedin,
    label: 'linkedin.com/in/nabihasaleemofficial',
  },
  {
    type: 'GitHub',
    icon: Github,
    label: 'github.com/nabihasaleem627',
    href: 'https://github.com/nabihasaleem627',
  },
  {
    type: 'Location',
    icon: MapPin,
    label: profile.location,
    href: null,
  },
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [sent, setSent] = useState(false)

  const onChange = (e) => {
    setForm((f) => ({
      ...f,
      [e.target.name]: e.target.value,
    }))
  }

  const onSubmit = (e) => {
    e.preventDefault()

    const subject = encodeURIComponent(
      `Portfolio message from ${form.name || 'a visitor'}`
    )

    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`
    )

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`

    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="scroll-mt-20 py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something"
          subtitle="Have a role, a project, or just want to say hi? My inbox is open."
        />

        <div className="mx-auto mt-12 grid max-w-5xl gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="flex flex-col gap-4">
              {contacts.map((c) => {
                const Icon = c.icon

                return (
                  <a
                    key={c.type}
                    href={c.href || undefined}
                    target={c.href ? "_blank" : undefined}
                    rel={c.href ? "noopener noreferrer" : undefined}
                    className={`card flex items-center gap-4 hover:border-brand-300 dark:hover:border-brand-600 ${
                      c.href ? '' : 'pointer-events-none'
                    }`}
                  >
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/40 dark:text-brand-300">
                      <Icon size={20} />
                    </div>

                    <div>
                      <div className="text-xs uppercase tracking-wide text-slate-400">
                        {c.type}
                      </div>

                      <div className="font-medium text-slate-800 dark:text-slate-100">
                        {c.label}
                      </div>
                    </div>
                  </a>
                )
              })}

              <p className="mt-2 text-sm text-slate-500">
                Prefer email? Reach me directly at{' '}
                <a
                  className="font-medium text-brand-600 hover:underline"
                  href={`mailto:${profile.email}`}
                >
                  {profile.email}
                </a>
                .
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form onSubmit={onSubmit} className="card space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    required
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    Email
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={onChange}
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  required
                  rows={4}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full justify-center"
              >
                {sent ? (
                  'Opening your mail app…'
                ) : (
                  <>
                    Send Message <Send size={16} />
                  </>
                )}
              </Button>

              <p className="text-center text-xs text-slate-400">
                This form opens your email client — no backend required.
              </p>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}