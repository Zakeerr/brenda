import Image from 'next/image'
import { BadgeCheck, MapPin, Building2, Dumbbell, Laptop, HeartPulse } from 'lucide-react'

const info = [
  { icon: BadgeCheck, label: 'CREF', value: '213290/G-SP' },
  { icon: MapPin, label: 'Localização', value: 'Poá - SP' },
  { icon: Building2, label: 'CEO', value: 'Academia Sol' },
  { icon: Dumbbell, label: 'Especialidade', value: 'Musculação' },
  { icon: Laptop, label: 'Atendimento', value: 'Consultoria Online' },
  { icon: HeartPulse, label: 'Foco', value: 'Saúde, autoestima e qualidade de vida' },
]

export function About() {
  return (
    <section id="sobre" className="relative overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-gold">
            Sobre mim
          </p>
          <h2 className="heading-display font-serif text-4xl font-bold md:text-6xl">
            Brenda <span className="text-gold-gradient text-gold-glow">Inara</span>
          </h2>
          <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Photo card - inspired by business card */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-md rounded-3xl gold-border bg-card p-6 text-center shadow-2xl">
              <Image
                src="/brenda/images/logo.png"
                alt="Logo Brenda Inara"
                width={160}
                height={100}
                className="mx-auto mb-2 h-16 w-auto object-contain"
              />
              <div className="relative mx-auto aspect-square w-56 overflow-hidden rounded-full border-4 border-gold/70 gold-glow sm:w-64">
                <Image
                  src="/brenda/images/agrvai.png"
                  alt="Brenda Inara, personal trainer"
                  fill
                  className="object-cover object-top"
                />
              </div>
              <p className="heading-display mt-5 font-serif text-4xl font-bold">
                Brenda <span className="text-gold-gradient text-gold-glow">Inara</span>
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
                Personal Trainer
              </p>
            </div>
          </div>

          {/* Info */}
          <div>
            <p className="mb-8 text-lg leading-relaxed text-foreground/85 text-pretty">
              Sou apaixonada por transformar vidas através do movimento. Com atendimento
              presencial e online, ofereço um acompanhamento personalizado para você
              alcançar o corpo dos seus sonhos com saúde, disciplina e resultados reais.
            </p>
            <ul className="grid gap-4 sm:grid-cols-2">
              {info.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-3 rounded-xl border border-border/70 bg-card/60 p-4 transition-colors hover:border-gold/60"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-gold/15 text-gold">
                    <item.icon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wide text-muted-foreground">
                      {item.label}
                    </span>
                    <span className="block font-semibold leading-snug text-foreground">
                      {item.value}
                    </span>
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
