import { Github, Linkedin, ArrowUp } from 'lucide-react'
import Container from '../ui/Container'
import { profile, socials } from '../../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
      <Container className="flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand-600 to-accent-500 font-mono text-xs font-bold text-white">
            NS
          </span>
          <span>{profile.name}</span>
        </div>

        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} {profile.name}. Built with React, Vite & Tailwind CSS.
        </p>

        <div className="flex items-center gap-3">
          <a
            href={socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-slate-400 transition hover:text-brand-600"
          >
            <Github size={20} />
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-slate-400 transition hover:text-brand-600"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-brand-300 hover:text-brand-600 dark:border-slate-700 dark:text-slate-300"
          >
            <ArrowUp size={18} />
          </a>
        </div>
      </Container>
    </footer>
  )
}
