import Image from 'next/image'
import { Smartphone, PlayCircle, Home, ListChecks } from 'lucide-react'

const features = [
  { icon: PlayCircle, text: 'Vídeos demonstrativos de cada exercício' },
  { icon: Home, text: 'Treinos para fazer em casa ou na academia' },
  { icon: ListChecks, text: 'Séries, cargas e repetições organizadas' },
  { icon: Smartphone, text: 'Tudo na palma da sua mão pelo app' },
]

const screens = [
  { src: '/brenda/images/mfit-superiores.png', alt: 'App MFIT - treino de membros superiores' },
  { src: '/brenda/images/mfit-casa.png', alt: 'App MFIT - treino em casa' },
]

export function Platform() {
  return (
    <section id="plataforma" className="relative overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-gold">
            Tecnologia a seu favor
          </p>
          <h2 className="heading-display font-serif text-4xl font-bold uppercase md:text-6xl">
            Plataforma de <span className="text-gold-gradient text-gold-glow">Treino</span>
          </h2>
          <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="flex justify-center gap-4 sm:gap-6">
            {screens.map((s) => (
              <div
                key={s.src}
                className="relative w-[46%] max-w-[240px] overflow-hidden rounded-2xl border-2 border-gold/70 gold-glow"
              >
                <Image
                  src={s.src || '/placeholder.svg'}
                  alt={s.alt}
                  width={320}
                  height={640}
                  className="h-auto w-full object-cover"
                />
              </div>
            ))}
          </div>

          <div>
            <p className="mb-8 text-lg leading-relaxed text-foreground/85 text-pretty">
              Através da plataforma de treinos  <span className="font-extrabold text-gold text-gold-glow">MFIT PERSONAL</span>,
              você terá acesso a um treino totalmente personalizado, com vídeos
              demonstrativos para treinar em casa ou na academia — sempre com a minha
              orientação e ajustes frequentes.
            </p>
            <ul className="grid gap-4 sm:grid-cols-2">
              {features.map((f) => (
                <li
                  key={f.text}
                  className="flex items-start gap-3 rounded-xl border border-border/70 bg-card/60 p-4 transition-colors hover:border-gold/60"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gold/15 text-gold">
                    <f.icon className="size-5" />
                  </span>
                  <span className="text-sm font-medium leading-snug text-foreground/90">
                    {f.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
