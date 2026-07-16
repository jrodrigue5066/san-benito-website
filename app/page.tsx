import { Hero } from '@/components/hero'
import { Catalogo } from '@/components/catalogo'
import { Beneficios } from '@/components/beneficios'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Catalogo />
      <Beneficios />
      <SiteFooter />
    </main>
  )
}
