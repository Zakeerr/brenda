'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const links = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre mim', href: '#sobre' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Plataforma', href: '#plataforma' },
  { label: 'Consultoria', href: '#consultoria' },
  { label: 'Contato', href: '#contato' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || open
          ? 'border-b border-gold/15 bg-background/90 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl'
          : 'bg-gradient-to-b from-background/70 to-transparent',
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 md:px-8 md:py-3">
        <a href="#inicio" className="flex items-center" aria-label="Brenda Inara - Início">
          <Image
            src="/brenda/images/logo.png"
            alt="Logo Brenda Inara Personal Trainer"
            width={150}
            height={100}
            className="h-14 w-auto object-contain drop-shadow-[0_0_10px_rgba(222,180,70,0.22)] md:h-16"
            priority
          />
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative text-xs font-extrabold uppercase tracking-[0.12em] text-foreground/78 transition-colors hover:text-gold after:absolute after:-bottom-2 after:left-1/2 after:h-px after:w-0 after:-translate-x-1/2 after:bg-gold after:shadow-[0_0_10px_var(--gold)] after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#consultoria"
          className="btn-gold-shine hidden rounded-full px-6 py-2.5 text-xs font-extrabold uppercase tracking-[0.1em] text-primary-foreground transition-transform hover:scale-105 lg:inline-flex"
        >
          Ver planos
        </a>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="btn-gold-outline flex size-11 items-center justify-center rounded-full text-gold lg:hidden"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-gold/15 bg-background/95 backdrop-blur-xl lg:hidden">
          <ul className="flex flex-col px-5 py-4">
            {links.map((link) => (
              <li key={link.href} className="border-b border-border/35 last:border-0">
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3.5 text-sm font-bold uppercase tracking-[0.11em] text-foreground/85 transition-colors hover:text-gold"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-4">
              <a
                href="#consultoria"
                onClick={() => setOpen(false)}
                className="btn-gold-shine block rounded-full px-5 py-3.5 text-center text-sm font-extrabold uppercase tracking-[0.08em] text-primary-foreground"
              >
                Ver planos
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
