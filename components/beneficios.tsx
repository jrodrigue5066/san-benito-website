import { ShieldCheck, HeartHandshake, Gem, Leaf } from 'lucide-react'
import { Ornament } from '@/components/ornament'

const items = [
  {
    icon: Gem,
    titulo: 'Piedras Naturales',
    texto: 'Cristales auténticos seleccionados uno a uno por su calidad y energía.',
  },
  {
    icon: ShieldCheck,
    titulo: 'Purificadas y Cargadas',
    texto: 'Cada pulsera se limpia y activa antes de llegar a tus manos.',
  },
  {
    icon: HeartHandshake,
    titulo: 'Hechas a Mano',
    texto: 'Elaboración artesanal con intención y dedicación en cada pieza.',
  },
  {
    icon: Leaf,
    titulo: 'Energía Consciente',
    texto: 'Acompañamos cada piedra con su propósito y su afirmación.',
  },
]

export function Beneficios() {
  return (
    <section className="border-y border-primary/15 bg-card/40 px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-primary/70">
          Por qué elegirnos
        </p>
        <h2 className="mt-3 font-display text-4xl font-bold text-foreground sm:text-5xl text-balance">
          Energía en la que confiar
        </h2>
        <Ornament className="mt-8" />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, titulo, texto }) => (
            <div
              key={titulo}
              className="rounded-xl border border-primary/20 bg-background/40 p-7 transition-colors hover:border-primary/40"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-primary/40 bg-primary/5">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-5 font-display text-xl text-foreground">{titulo}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
