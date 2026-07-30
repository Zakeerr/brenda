import { Check, Dumbbell } from 'lucide-react'
import { cn } from '@/lib/utils'

const WHATS =
  'https://api.whatsapp.com/send/?phone=5511980185881&text&type=phone_number&app_absent=0'

type Plan = {
  name: string
  monthly: string
  quarterly: string
  features: string[]
  featured?: boolean
}

const plans: Plan[] = [
  {
    name: 'Básico',
    monthly: '79,90',
    quarterly: '149,90',
    features: [
      'Treino personalizado no aplicativo',
      'Vídeos demonstrativos dos exercícios',
      'Suporte no WhatsApp para dúvidas',
      'Avaliação física básica',
      'Ajuste de treinos a cada 8 semanas',
    ],
  },
  {
    name: 'Padrão',
    monthly: '120,00',
    quarterly: '320,00',
    featured: true,
    features: [
      'Tudo do plano Básico +',
      'Avaliação física presencial / online',
      'Ajuste de treinos a cada 6 semanas',
      'Guia alimentar básico (dicas alimentares, sem prescrição)',
    ],
  },
  {
    name: 'Premium',
    monthly: '350,00',
    quarterly: '900,00',
    features: [
      'Tudo do plano Padrão +',
      'Ajuste de treino mensalmente',
      'Acompanhamento nutricional com a Dra. Juliana Espíndola',
      'Avaliação física completa presencial',
    ],
  },
]

export function Pricing() {
  return (
    <section
      id="consultoria"
      className="relative overflow-hidden border-y border-border/60 bg-gradient-to-b from-background via-card/40 to-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-gold">
            Planos e valores
          </p>
          <h2 className="heading-display font-serif text-4xl font-bold uppercase md:text-6xl">
            Consultoria <span className="text-gold-gradient text-gold-glow">Online</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-foreground/80 text-pretty">
            Escolha o plano ideal para o seu objetivo e comece hoje mesmo a construir a
            sua melhor versão.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={cn(
                'relative flex flex-col rounded-2xl bg-card p-7 shadow-xl transition-transform hover:-translate-y-1',
                plan.featured
                  ? 'gold-border gold-glow lg:scale-[1.03]'
                  : 'border border-border/70',
              )}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full btn-gold-shine px-4 py-1 text-xs font-bold uppercase tracking-wide text-primary-foreground">
                  Mais escolhido
                </span>
              )}

              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-gold/15 text-gold">
                  <Dumbbell className="size-6" />
                </span>
                <h3 className="font-serif text-3xl font-bold uppercase text-gold-gradient text-gold-glow">
                  {plan.name}
                </h3>
              </div>

              <div className="mt-6 space-y-3 border-b border-border/60 pb-6">
                <div>
                  <span className="text-xs uppercase tracking-wide text-muted-foreground">
                    Plano mensal
                  </span>
                  <p className="font-serif text-3xl font-bold text-foreground">
                    <span className="text-lg align-top text-muted-foreground">R$ </span>
                    {plan.monthly}
                  </p>
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wide text-muted-foreground">
                    Plano trimestral
                  </span>
                  <p className="font-serif text-2xl font-bold text-gold">
                    <span className="text-base align-top">R$ </span>
                    {plan.quarterly}
                  </p>
                </div>
              </div>

              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-foreground/85">
                    <Check className="mt-0.5 size-4 shrink-0 text-gold" />
                    <span className="leading-snug">{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={WHATS}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'mt-8 inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-bold uppercase tracking-wide transition-transform hover:scale-[1.03]',
                  plan.featured
                    ? 'btn-gold-shine text-primary-foreground'
                    : 'btn-gold-outline text-gold',
                )}
              >
                Quero esse plano
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
