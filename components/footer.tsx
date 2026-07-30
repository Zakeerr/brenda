import Image from 'next/image'
import { MapPin } from 'lucide-react'

const INSTA = 'https://www.instagram.com/personal.inarass/followers/mutualOnly'

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-background py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 text-center md:px-8">
        <Image
          src="/images/logo.png"
          alt="Logo Brenda Inara Personal Trainer"
          width={200}
          height={130}
          className="h-24 w-auto object-contain"
        />
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-4 text-gold" /> Poá - SP
          </span>
          <span>CREF: 213290/G-SP</span>
          <a
            href={INSTA}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
          >
            <InstagramIcon className="size-4 text-gold" /> @personal.inarass
          </a>
        </div>
        <div className="h-px w-40 bg-gradient-to-r from-transparent via-gold to-transparent" />
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Brenda Inara &middot; Personal Trainer. Todos os
          direitos reservados.
        </p>
      </div>
    </footer>
  )
}
