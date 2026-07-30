import Image from 'next/image'
import { ChevronDown } from 'lucide-react'

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] items-end overflow-hidden md:min-h-screen md:items-center"
    >
      <div className="absolute inset-x-0 top-0 h-[58svh] min-h-[28rem] md:hidden">
        <Image
          src="/brenda/images/hero-mobile.webp"
          alt="Brenda Inara sorrindo na academia"
          fill
          priority
          quality={92}
          sizes="100vw"
          className="hero-image-mobile object-cover object-center"
        />
      </div>
      <Image
        src="/brenda/images/hero.webp"
        alt="Brenda Inara sorrindo na academia"
        fill
        priority
        quality={92}
        sizes="100vw"
        className="hidden object-cover object-center md:block"
      />

      <div className="hero-overlay-mobile absolute inset-0 md:hidden" />
      <div className="hero-overlay-desktop absolute inset-0 hidden md:block" />
      <div className="hero-ambient absolute inset-0" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 pt-32 sm:px-6 sm:pb-14 md:px-8 md:py-36">
        <div className="mx-auto max-w-2xl text-center md:mx-0 md:text-left">
          

          <h1 className="heading-display font-serif text-[3.15rem] font-bold leading-[0.9] text-balance sm:text-6xl md:text-7xl lg:text-[5.4rem]">
            
            <span className="text-gold-glow-strong mt-3 block text-gold-gradient">
              Transforme sua Vida!
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm font-medium leading-relaxed text-foreground/88 text-pretty sm:text-base md:mx-0 md:text-lg">
            Descubra o poder do exercício  físico na evolução da sua saúde! Com um treino personalizado, considerando suas limitações físicas e disponibilidade diária!
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center md:justify-start">
            <a
              href="#consultoria"
              className="btn-gold-shine inline-flex min-h-14 w-full items-center justify-center rounded-full px-7 py-4 text-sm font-extrabold uppercase tracking-[0.08em] text-primary-foreground transition-transform hover:scale-[1.035] sm:w-auto sm:text-base"
            >
              Quero conhecer os planos
            </a>
            <a
              href="#resultados"
              className="btn-gold-outline inline-flex min-h-14 w-full items-center justify-center rounded-full px-7 py-4 text-sm font-bold uppercase tracking-[0.08em] text-gold transition-transform hover:scale-[1.025] sm:w-auto sm:text-base"
            >
              Ver resultados reais
            </a>
          </div>

          <p className="mt-5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-foreground/55 sm:text-xs">
            Treino personalizado <span className="mx-1 text-gold/60">•</span> suporte próximo{' '}
            <span className="mx-1 text-gold/60">•</span> evolução real
          </p>
        </div>
      </div>

      <a
        href="#sobre"
        aria-label="Ir para sobre mim"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 rounded-full border border-gold/30 bg-background/30 p-2 text-gold transition-colors hover:text-gold-light md:block"
      >
        <ChevronDown className="size-6 animate-bounce" />
      </a>
    </section>
  )
}
