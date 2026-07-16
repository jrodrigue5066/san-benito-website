# San Benito — Catálogo de Pulseras

Sitio web catálogo de pulseras de San Benito, generado con [v0.dev](https://v0.dev)
y desarrollado con **Next.js 16** + **React 19**.

## ✨ Stack

- [Next.js 16.2.6](https://nextjs.org) — App Router, Turbopack
- [React 19](https://react.dev)
- [Tailwind CSS 4](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com) (estilo `base-nova`)
- [@base-ui/react](https://base-ui.com) — primitives accesibles
- [lucide-react](https://lucide.dev) — iconos
- [Vercel Analytics](https://vercel.com/analytics) — analítica

## 🚀 Desarrollo local

```bash
# Instalar dependencias
npm install --legacy-peer-deps

# Dev server (HMR, http://localhost:3000)
npm run dev

# Build de producción
npm run build
npm start

# Linter
npm run lint
```

## 🌐 Despliegue

El proyecto está optimizado para **[Vercel](https://vercel.com)**:

1. Conecta el repositorio desde https://vercel.com/new
2. Vercel detecta Next.js automáticamente
3. Deploy en cada `git push` a `main`

## 📁 Estructura

```
app/                  # Rutas y layout (App Router)
  layout.tsx          # Layout raíz
  page.tsx            # Página principal (catálogo)
  globals.css         # Estilos globales + tokens Tailwind 4
components/           # Componentes del sitio
  hero.tsx            # Cabecera / hero
  catalogo.tsx        # Grid de pulseras
  pulsera-card.tsx    # Tarjeta individual
  pulsera-modal.tsx   # Modal de detalle
  beneficios.tsx      # Sección de beneficios
  whatsapp-button.tsx # Botón flotante WhatsApp
  site-footer.tsx     # Pie de página
  ornament.tsx        # Ornamentos decorativos
  ui/                 # Componentes shadcn/ui
lib/
  config.ts           # Config del sitio
  pulseras.ts         # Catálogo de pulseras (datos)
  utils.ts            # Helpers (cn, etc.)
public/               # Imágenes y assets
  pulseras/           # Fotos de cada pulsera
```

## 🔀 Metodología de ramas (Gitflow)

- `main` — releases estables, tagged con semver (`v0.1.0`, `v0.2.0`, …)
- `develop` — integración de features
- `feature/*` — nuevas funcionalidades (ramas desde `develop`)
- `release/*` — preparación de una release (ramas desde `develop`)
- `hotfix/*` — correcciones urgentes en producción (ramas desde `main`)

## 📝 Licencia

Privado — todos los derechos reservados.
