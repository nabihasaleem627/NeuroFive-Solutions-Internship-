import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { experience } from '../../data/content'

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 bg-white py-20 dark:bg-slate-900/40 lg:py-28">
      <Container>
        <SectionHeading eyebrow="Experience" title="Where I've worked" />

        <div className="relative mx-auto mt-12 max-w-3xl">
          {/* Timeline spine */}
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-brand-300 via-slate-200 to-transparent dark:from-brand-700 dark:via-slate-800 sm:left-1/2 sm:-translate-x-1/2" />

          <div className="space-y-10">
            {experience.map((e, i) => (
              <Reveal key={e.company} className="relative">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                  {/* Node dot */}
                  <span className="absolute left-4 top-2 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-brand-600 ring-4 ring-brand-100 dark:ring-brand-950 sm:left-1/2" />

                  <div
                    className={`pl-12 sm:w-1/2 sm:pl-0 ${
                      i % 2 === 0 ? 'sm:pr-12 sm:text-right' : 'sm:ml-auto sm:pl-12'
                    }`}
                  >
                    <div className="card">
                      <div
                        className={`flex flex-wrap items-center gap-2 ${
                          i % 2 === 0 ? 'sm:justify-end' : 'sm:justify-start'
                        }`}
                      >
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                          {e.company}
                        </h3>
                        <span className="chip">{e.period}</span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-brand-700 dark:text-brand-300">
                        {e.role}
                      </p>
                      <ul
                        className={`mt-3 space-y-1.5 text-sm text-slate-600 dark:text-slate-400 ${
                          i % 2 === 0 ? 'sm:text-right' : ''
                        }`}
                      >
                        {e.points.map((pt, idx) => (
                          <li key={idx}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
