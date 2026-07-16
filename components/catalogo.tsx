'use client'

import { useState } from 'react'
import type { Pulsera } from '@/lib/pulseras'
import { pulseras } from '@/lib/pulseras'
import { PulseraCard } from '@/components/pulsera-card'
import { PulseraModal } from '@/components/pulsera-modal'
import { Ornament } from '@/components/ornament'

export function Catalogo() {
  const [seleccion, setSeleccion] = useState<Pulsera | null>(null)

  return (
    <section id="catalogo" className="px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-primary/70">
            Nuestra colección
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold text-foreground sm:text-5xl text-balance">
            Piedras & Cristales
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-lg text-muted-foreground text-pretty">
            Toca cada pieza para descubrir su ficha energética completa.
          </p>
          <Ornament className="mt-8" />
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {pulseras.map((p) => (
            <PulseraCard key={p.slug} pulsera={p} onOpen={setSeleccion} />
          ))}
        </div>
      </div>

      <PulseraModal pulsera={seleccion} onClose={() => setSeleccion(null)} />
    </section>
  )
}
