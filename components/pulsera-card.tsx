'use client'

import Image from 'next/image'
import { Plus } from 'lucide-react'
import type { Pulsera } from '@/lib/pulseras'

export function PulseraCard({
  pulsera,
  onOpen,
}: {
  pulsera: Pulsera
  onOpen: (p: Pulsera) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(pulsera)}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-primary/20 bg-card text-left transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_40px_-12px] hover:shadow-primary/30"
    >
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={pulsera.imagen || '/placeholder.svg'}
          alt={`Pulsera de ${pulsera.nombre}`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
        <span
          className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full ring-2 ring-background/50"
          style={{ backgroundColor: pulsera.color }}
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl text-foreground">{pulsera.nombre}</h3>
        <p className="mt-1 text-sm uppercase tracking-[0.15em] text-primary/80">
          {pulsera.lema}
        </p>
        <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground transition-colors group-hover:text-primary">
          <Plus className="h-4 w-4" />
          Ver ficha completa
        </div>
      </div>
    </button>
  )
}
