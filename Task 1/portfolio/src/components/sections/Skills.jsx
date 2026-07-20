import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { skills } from '../../data/content'

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 bg-white py-20 dark:bg-slate-900/40 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="My technical toolkit"
          subtitle="A practical, full-stack skill set built around the MERN stack, responsive UI, and modern tooling."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {skills.map((s, i) => {
            const Icon = s.icon
            return (
              <Reveal key={s.category} delay={i * 80}>
                <div className="card h-full">
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/40 dark:text-brand-300">
                      <Icon size={22} />
                    </div>
                    <h3 className="text-lg font-semibold">{s.category}</h3>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.items.map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
