'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import { X, Check, Gem, MapPin, Sparkles } from 'lucide-react'
import type { Pulsera } from '@/lib/pulseras'
import { WhatsappButton } from '@/components/whatsapp-button'
import { Ornament } from '@/components/ornament'

export function PulseraModal({
  pulsera,
  onClose,
}: {
  pulsera: Pulsera | null
  onClose: () => void
}) {
  useEffect(() => {
    if (!pulsera) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [pulsera, onClose])

  if (!pulsera) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Ficha de ${pulsera.nombre}`}
      onClick={onClose}
    >
      <div
        className="relative my-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-primary/30 bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ficha"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-primary/30 bg-background/60 text-primary transition-colors hover:bg-primary/20"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid md:grid-cols-2">
          {/* Imagen */}
          <div className="relative aspect-square md:aspect-auto">
            <Image
              src={pulsera.imagen || '/placeholder.svg'}
              alt={`Pulsera de ${pulsera.nombre}`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent md:bg-gradient-to-r" />
          </div>

          {/* Contenido */}
          <div className="p-7 sm:p-9">
            <p className="text-xs uppercase tracking-[0.3em] text-primary/70">
              Ficha energética
            </p>
            <h2 className="text-gold-gradient mt-2 font-display text-4xl font-bold">
              {pulsera.nombre}
            </h2>
            <p className="mt-1 text-sm uppercase tracking-[0.18em] text-primary/80">
              {pulsera.lema}
            </p>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Gem className="h-3.5 w-3.5 text-primary" />
                {pulsera.chakra}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                {pulsera.origen}
              </span>
            </div>

            <p className="mt-5 leading-relaxed text-foreground/90">
              {pulsera.descripcion}
            </p>

            <h3 className="mt-6 text-xs uppercase tracking-[0.2em] text-primary">
              Propiedades
            </h3>
            <ul className="mt-3 space-y-2">
              {pulsera.propiedades.map((prop) => (
                <li key={prop} className="flex items-start gap-2.5 text-foreground/90">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{prop}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-6 text-xs uppercase tracking-[0.2em] text-primary">
              Beneficios
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {pulsera.beneficios.map((b) => (
                <span
                  key={b}
                  className="rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-sm text-foreground/90"
                >
                  {b}
                </span>
              ))}
            </div>

            <div className="mt-7 rounded-xl border border-primary/25 bg-background/40 p-5 text-center">
              <Sparkles className="mx-auto h-4 w-4 text-primary" />
              <p className="mt-2 font-display text-lg italic text-foreground text-balance">
                &ldquo;{pulsera.afirmacion}&rdquo;
              </p>
            </div>

            <Ornament className="mt-7" />

            <div className="mt-6">
              <WhatsappButton
                className="w-full"
                mensaje={`Hola, me interesa la pulsera de ${pulsera.nombre}. ¿Podrías darme más información y precio?`}
                label={`Pedir ${pulsera.nombre}`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
