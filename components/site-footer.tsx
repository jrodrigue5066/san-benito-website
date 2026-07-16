import { Ornament } from '@/components/ornament'
import { WhatsappButton } from '@/components/whatsapp-button'
import { MARCA } from '@/lib/config'

export function SiteFooter() {
  return (
    <footer className="px-6 py-20 text-center">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-gold-gradient font-display text-4xl font-bold sm:text-5xl text-balance">
          Encuentra tu piedra
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-lg text-muted-foreground text-pretty">
          Escríbenos y te ayudamos a elegir la pulsera perfecta para tu momento y
          tu intención.
        </p>
        <div className="mt-8 flex justify-center">
          <WhatsappButton
            mensaje="Hola, quiero que me ayudes a elegir una pulsera de piedras energéticas."
            label="Escríbenos por WhatsApp"
          />
        </div>
        <Ornament className="mt-14" />
        <p className="mt-8 font-display text-lg uppercase tracking-[0.25em] text-primary">
          {MARCA}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Llévala contigo · Confía · Protégete
        </p>
      </div>
    </footer>
  )
}
