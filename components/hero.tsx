import { Sparkles, ChevronDown } from 'lucide-react'
import { Ornament } from '@/components/ornament'
import { WhatsappButton } from '@/components/whatsapp-button'

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-16 pt-24 sm:pt-28">
      {/* glow decorativo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]"
      />
      <div className="relative mx-auto max-w-3xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-card/60 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-primary">
          <Sparkles className="h-3.5 w-3.5" />
          Piedras naturales energéticas
        </div>

        <h1 className="font-display text-5xl font-bold leading-none tracking-tight text-balance sm:text-7xl">
          <span className="block text-foreground/70 text-2xl font-medium uppercase tracking-[0.3em] sm:text-3xl">
            Colección
          </span>
          <span className="text-gold-gradient mt-2 block">Pulseras & Cristales</span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty sm:text-xl">
          Cada pulsera está elaborada con piedras naturales seleccionadas por su
          energía. Protección, equilibrio y bienestar en cada cristal que llevas
          contigo.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#catalogo"
            className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-7 py-3 text-sm uppercase tracking-[0.18em] text-primary transition-colors hover:bg-primary/10"
          >
            Ver colección
            <ChevronDown className="h-4 w-4" />
          </a>
          <WhatsappButton
            mensaje="Hola, me gustaría más información sobre las pulseras de piedras energéticas."
            label="Consultar por WhatsApp"
          />
        </div>

        <Ornament className="mt-14" />
      </div>
    </section>
  )
}
