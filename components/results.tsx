import Image from 'next/image'
import { Dumbbell } from 'lucide-react'

type Result = {
  title: string
  metric: string
  metricLabel: string
  before: string
  after: string
}

const results: Result[] = [
  {
    title: 'Emagrecimento & disposição',
    metric: '-23kg',
    metricLabel: 'de perda de peso',
    before: '/images/result-waterfall.jpeg',
    after: '/images/result-front.png',
  },
  {
    title: 'Resultado com 1 mês de treino',
    metric: '-7,5kg',
    metricLabel: 'em apenas 30 dias',
    before: '/images/result-side-before.jpeg',
    after: '/images/result-side-after.jpeg',
  },
  {
    title: 'Melhora postural & definição',
    metric: 'Redução % gordura',
    metricLabel: 'de gordura corporal',
    before: '/images/result-back-before.png',
    after: '/images/result-back-after.png',
  },
   {
    title: 'natural & saudável',
    metric: 'Emagrecimento Saudável',
    metricLabel: '',
    before: '/images/before.png',
    after: '/images/after1.png',
  },
  {
    title: 'Evolução com acompanhamento',
    metric: 'Mais disposição',
    metricLabel: 'resultado de constância nos treinos',
    before: '/images/avaliacao/pessoa_01_antes.png',
    after: '/images/avaliacao/pessoa_01_depois.png',
  },
  {
    title: 'Postura & composição corporal',
    metric: 'Postura corrigida',
    metricLabel: 'melhora visível na avaliação',
    before: '/images/avaliacao/pessoa_02_antes.png',
    after: '/images/avaliacao/pessoa_02_depois.png',
  },
  {
    title: 'Redução de medidas',
    metric: 'Menos medidas',
    metricLabel: 'abdômen e quadril mais definidos',
    before: '/images/avaliacao/pessoa_03_antes.png',
    after: '/images/avaliacao/pessoa_03_depois.png',
  },
  {
    title: 'Transformação & definição',
    metric: 'Corpo redefinido',
    metricLabel: 'resultado da avaliação física',
    before: '/images/avaliacao/pessoa_04_antes.png',
    after: '/images/avaliacao/pessoa_04_depois.png',
  },
]

function Photo({ src, tag, alt }: { src: string; tag: string; alt: string }) {
  return (
    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border-2 border-gold/70 gold-glow">
      <Image src={src || '/placeholder.svg'} alt={alt} fill className="object-cover" />
      <span className="absolute left-2 top-2 rounded-md bg-background/80 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-gold backdrop-blur-sm">
        {tag}
      </span>
    </div>
  )
}

export function Results() {
  return (
    <section
      id="resultados"
      className="relative overflow-hidden border-y border-border/60 bg-gradient-to-b from-background via-card/40 to-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-14 text-center">
          <h2 className="heading-display font-serif text-5xl font-bold uppercase md:text-7xl">
            Resultados <span className="block text-gold-gradient text-gold-glow md:inline">Reais</span>
          </h2>
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-foreground/80 md:text-base">
            Disciplina &middot; Foco &middot; Constância &middot; Transformação
          </p>
          <div className="mx-auto mt-4 h-px w-28 bg-gradient-to-r from-transparent via-gold to-transparent" />
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {results.map((r) => (
  <article
    key={r.title}
    className="flex w-full flex-col gap-5 rounded-2xl gold-border bg-card p-5 shadow-xl lg:w-[calc((100%-4rem)/3)]"
  >
              <div className="flex items-center gap-3">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold">
                  <Dumbbell className="size-6" />
                </span>
                <div>
                  <h3 className="text-sm font-bold uppercase leading-tight tracking-wide text-foreground">
                    {r.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">{r.metricLabel}</p>
                </div>
              </div>

              <p className="font-serif text-5xl font-bold text-gold-gradient text-gold-glow">{r.metric}</p>

              <div className="grid grid-cols-2 gap-3">
                <Photo src={r.before} tag="Antes" alt={`Antes - ${r.title}`} />
                <Photo src={r.after} tag="Depois" alt={`Depois - ${r.title}`} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
