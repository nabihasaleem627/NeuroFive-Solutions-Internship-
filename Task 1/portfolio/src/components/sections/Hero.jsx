import { Github, Linkedin, Mail, ArrowRight, Sparkles } from 'lucide-react'
import Container from '../ui/Container'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import { profile, socials } from '../../data/content'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-28 sm:pt-32 lg:pb-28 lg:pt-40">
      {/* Decorative background glows */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-brand-400/20 blur-3xl dark:bg-brand-700/20" />
      <div className="pointer-events-none absolute -right-20 top-40 h-72 w-72 rounded-full bg-accent-400/20 blur-3xl" />

      <Container className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
        {/* Left: copy */}
        <div className="flex flex-col items-start">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-medium text-slate-600 backdrop-blur dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Available for internships & entry-level roles
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              Hi, I'm <span className="text-gradient">Nabiha Saleem</span>
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-3 text-lg font-medium text-brand-700 sm:text-xl dark:text-brand-300">
              Full Stack Web Developer · MERN Stack
            </p>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {profile.summary}
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button as="a" href="#projects" variant="primary" size="lg">
                View my work <ArrowRight size={18} />
              </Button>
              <Button as="a" href="#contact" variant="secondary" size="lg">
                Get in touch
              </Button>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-8 flex items-center gap-4">
              {[
                { href: socials.github, label: 'GitHub', Icon: Github },
                { href: socials.linkedin, label: 'LinkedIn', Icon: Linkedin },
                { href: `mailto:${profile.email}`, label: 'Email', Icon: Mail },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={label === 'Email' ? undefined : '_blank'}
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 text-slate-600 transition hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-600 dark:border-slate-700 dark:text-slate-300"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Right: code-card visual */}
        <Reveal delay={200} className="relative">
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="card overflow-hidden p-0 shadow-card-hover">
              <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
                <span className="ml-2 font-mono text-xs text-slate-400">nabiha.js</span>
              </div>
              <pre className="overflow-x-auto bg-slate-900 p-5 font-mono text-[13px] leading-relaxed text-slate-200">
                <code>{`const developer = {
  name: "Nabiha Saleem",
  stack: ["React", "Node", "MongoDB"],
  focus: "Responsive UI + REST APIs",
  ai: "GenAI & LLM integration",
  status: "Open to opportunities"
};`}</code>
              </pre>
            </div>

            <div className="absolute -bottom-5 -left-5 hidden rotate-[-6deg] items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-card sm:flex dark:border-slate-700 dark:bg-slate-900">
              <Sparkles size={18} className="text-brand-500" />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Clean, responsive code
              </span>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
