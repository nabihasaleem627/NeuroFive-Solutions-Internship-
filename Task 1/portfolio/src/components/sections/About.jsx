import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { stats } from '../../data/content'

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="About"
          title="Turning ideas into responsive, production-ready apps"
          subtitle="I'm a full stack developer who loves crafting clean interfaces on the front end and dependable REST APIs on the back end."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <div className="card h-full">
              <h3 className="text-xl font-semibold">A bit about me</h3>
              <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">
                I specialize in the MERN stack (React, Node.js, Express, MongoDB) and responsive
                design. I build REST APIs, write clean reusable code, and follow Git/GitHub workflows
                in Agile teams. Lately I've been integrating AI-powered features using Generative AI
                APIs and LLMs.
              </p>
              <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">
                I'm based in Faisalabad, Pakistan, and I'm currently open to internships and
                entry-level roles where I can keep learning and ship great products.
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  'Component-based UIs',
                  'REST API design',
                  'Responsive by default',
                  'Git & Agile workflows',
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-100 text-xs text-brand-700 dark:bg-brand-900/50 dark:text-brand-300">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120} className="grid grid-cols-2 gap-4 lg:grid-cols-1">
            {stats.map((s) => {
              const Icon = s.icon
              return (
                <div key={s.label} className="card flex items-center gap-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-accent-500 text-white">
                    <Icon size={22} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-slate-900 dark:text-white">{s.value}</div>
                    <div className="text-sm text-slate-500">{s.label}</div>
                  </div>
                </div>
              )
            })}
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
