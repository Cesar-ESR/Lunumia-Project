import { readFileSync } from 'node:fs'
import { beforeAll, describe, expect, it } from 'vitest'
import source from './index.html?raw'
import {
  APP_DESTINATIONS,
  APP_ORIGIN,
  LANDING_ORIGIN,
  renderLandingHtml,
} from './site-contract'

let landingDocument: Document
let styles: string

beforeAll(() => {
  styles = readFileSync(`${process.cwd()}/landing/styles.css`, 'utf8')
  landingDocument = new DOMParser().parseFromString(
    renderLandingHtml(source),
    'text/html',
  )
})

const landingText = () =>
  (landingDocument.body.textContent ?? '').replace(/\s+/g, ' ').trim()

describe('Lunumia Landing v1', () => {
  it('integra el logo transparente e iconos decorativos de preferencia con tamaño estable', () => {
    expect(styles).not.toContain('--logo-backing')
    expect(styles).not.toMatch(/\.brand-logo\s*\{[^}]*background/s)
    const icon = landingDocument.querySelector('.appearance-menu summary svg')
    expect(icon?.getAttribute('aria-hidden')).toBe('true')
    expect(icon?.getAttribute('focusable')).toBe('false')
    expect(icon?.querySelectorAll('[data-preference-icon]')).toHaveLength(3)
    for (const preference of ['system', 'light', 'dark']) {
      expect(styles).toContain(
        `:root[data-theme-preference='${preference}'] [data-preference-icon='${preference}']`,
      )
    }
    expect(styles).toMatch(
      /\.appearance-menu summary svg\s*\{[^}]*width: 20px;[^}]*height: 20px;[^}]*flex: 0 0 20px;/s,
    )
  })

  it('mantiene contraste AA en pares de texto semánticos de ambos temas', () => {
    const blocks = styles.match(/:root(?:\[data-theme='dark'\])?\s*\{[^}]+\}/g)!
    const luminance = (hex: string) => {
      const channels = hex.match(/\w\w/g)!.map((channel) => {
        const value = parseInt(channel, 16) / 255
        return value <= 0.04045
          ? value / 12.92
          : ((value + 0.055) / 1.055) ** 2.4
      })
      return (
        channels[0]! * 0.2126 + channels[1]! * 0.7152 + channels[2]! * 0.0722
      )
    }
    for (const block of blocks) {
      const tokens = Object.fromEntries(
        [...block.matchAll(/--([\w-]+):\s*#([\da-f]{6});/g)].map((match) => [
          match[1],
          match[2],
        ]),
      )
      for (const [foreground, background] of [
        ['text', 'surface'],
        ['text-secondary', 'surface'],
        ['muted', 'background'],
        ['muted', 'primary-soft'],
        ['primary', 'primary-soft'],
        ['on-primary', 'primary'],
        ['secondary-text', 'secondary-soft'],
        ['accent-text', 'accent-soft'],
      ]) {
        const a = luminance(tokens[foreground!]!)
        const b = luminance(tokens[background!]!)
        expect(
          (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05),
          `${foreground}/${background}`,
        ).toBeGreaterThanOrEqual(4.5)
      }
    }
  })

  it('presenta un único H1 y landmarks semánticos completos', () => {
    const headings = landingDocument.querySelectorAll('h1')
    expect(headings).toHaveLength(1)
    expect(headings[0]?.textContent?.trim()).toBe(
      'Entiende tu dinero con más claridad.',
    )
    expect(
      landingDocument.querySelector('.hero .eyebrow')?.textContent,
    ).toContain('Sitio oficial de Lunumia')
    expect(landingDocument.querySelector('header nav')).not.toBeNull()
    expect(landingDocument.querySelector('main#contenido')).not.toBeNull()
    expect(
      landingDocument.querySelectorAll('main section').length,
    ).toBeGreaterThanOrEqual(7)
    expect(landingDocument.querySelector('footer nav')).not.toBeNull()
  })

  it('centraliza todos los destinos de aplicación en el origen canónico', () => {
    const links = [...landingDocument.querySelectorAll<HTMLAnchorElement>('a')]
    const openLinks = links.filter(({ textContent }) =>
      textContent?.trim().startsWith('Abrir Lunumia'),
    )
    const loginLinks = links.filter(
      ({ textContent }) => textContent?.trim() === 'Iniciar sesión',
    )
    const registerLinks = links.filter(
      ({ textContent }) => textContent?.trim() === 'Crear cuenta',
    )

    expect(openLinks.length).toBeGreaterThanOrEqual(3)
    expect(openLinks.every(({ href }) => href === APP_DESTINATIONS.open)).toBe(
      true,
    )
    expect(
      loginLinks.every(({ href }) => href === APP_DESTINATIONS.login),
    ).toBe(true)
    expect(
      registerLinks.every(({ href }) => href === APP_DESTINATIONS.register),
    ).toBe(true)
    expect(APP_DESTINATIONS.open.startsWith(`${APP_ORIGIN}/`)).toBe(true)
  })

  it('declara uso Web inmediato e instalación PWA opcional', () => {
    const text = landingText()
    expect(text).toMatch(/directamente en tu navegador/i)
    expect(text).toMatch(/instalar la PWA son opcionales/i)
    expect(text).toMatch(/sin instalar nada/i)
    expect(text).not.toMatch(/debes instalar|instalación obligatoria/i)
  })

  it('integra el logo horizontal oficial y favicons autocontenidos', () => {
    const logos = [
      ...landingDocument.querySelectorAll<HTMLImageElement>(
        'a.brand > img.brand-logo',
      ),
    ]
    expect(logos).toHaveLength(2)
    expect(logos.every(({ alt }) => alt === 'Lunumia')).toBe(true)
    expect(
      logos.every(({ src }) => src.endsWith('/lunumia-logo-horizontal.png')),
    ).toBe(true)
    expect(
      landingDocument.querySelector<HTMLLinkElement>(
        'link[rel="icon"][sizes="32x32"]',
      )?.href,
    ).toContain('/favicon-32x32.png')
    expect(
      landingDocument.querySelector<HTMLLinkElement>(
        'link[rel="apple-touch-icon"]',
      )?.href,
    ).toContain('/apple-touch-icon.png')
    const horizontalLogo = readFileSync(
      `${process.cwd()}/landing/public/lunumia-logo-horizontal.png`,
    )
    const favicon = readFileSync(
      `${process.cwd()}/landing/public/favicon-32x32.png`,
    )
    expect(horizontalLogo.subarray(0, 8)).toEqual(
      Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    )
    expect(favicon.subarray(0, 8)).toEqual(
      Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    )
  })

  it('presenta plataformas equivalentes con iconos y estados informativos', () => {
    const platformSection = landingDocument.querySelector('.platform-section')
    const cards = [
      ...platformSection!.querySelectorAll<HTMLElement>('.platform-card'),
    ]

    expect(cards).toHaveLength(3)
    expect(cards[0]?.textContent).toContain('Web')
    expect(cards[0]?.textContent).toContain('Disponible ahora')
    expect(cards[1]?.textContent).toContain('PWA')
    expect(cards[1]?.textContent).toContain('Instalación opcional')
    expect(cards[2]?.textContent).toContain('Android')
    expect(cards[2]?.textContent).toContain('Próximamente')
    expect(cards[2]?.textContent).toContain('Lunumia en Android')
    expect(platformSection?.textContent).not.toContain('Cliente móvil separado')

    expect(
      platformSection
        ?.querySelector('svg[data-icon="globe-2"]')
        ?.getAttribute('aria-hidden'),
    ).toBe('true')
    expect(
      platformSection
        ?.querySelector('svg[data-icon="download"]')
        ?.getAttribute('aria-hidden'),
    ).toBe('true')
    expect(
      platformSection
        ?.querySelector('svg[data-icon="smartphone"]')
        ?.getAttribute('aria-hidden'),
    ).toBe('true')

    for (const card of cards) {
      expect(card.hasAttribute('role')).toBe(false)
      expect(card.hasAttribute('aria-selected')).toBe(false)
      expect(card.querySelector('a, button, input')).toBeNull()
    }
  })

  it('incluye metadata SEO canónica para marketing', () => {
    expect(landingDocument.title).toBe(
      'Lunumia | App de finanzas personales y presupuestos',
    )
    expect(
      landingDocument.querySelector<HTMLMetaElement>('meta[name="description"]')
        ?.content,
    ).toContain('Sitio oficial de Lunumia')
    expect(
      landingDocument.querySelector<HTMLMetaElement>(
        'meta[property="og:title"]',
      )?.content,
    ).toBe(landingDocument.title)
    expect(
      landingDocument.querySelector<HTMLLinkElement>('link[rel="canonical"]')
        ?.href,
    ).toBe(`${LANDING_ORIGIN}/`)
    expect(
      landingDocument.querySelector<HTMLMetaElement>('meta[property="og:url"]')
        ?.content,
    ).toBe(`${LANDING_ORIGIN}/`)
    expect(
      landingDocument.querySelector<HTMLMetaElement>('meta[name="robots"]')
        ?.content,
    ).toBe('index, follow')
  })

  it('mantiene todos los anchors internos resolubles', () => {
    const internalLinks = [
      ...landingDocument.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'),
    ]
    expect(internalLinks.length).toBeGreaterThan(0)
    for (const link of internalLinks) {
      expect(landingDocument.querySelector(link.hash)).not.toBeNull()
    }
  })

  it('expresa IA, OCR y local-first sin claims no demostrados', () => {
    const text = landingText()
    expect(text).toMatch(/explicaciones para comprender mejor tus datos/i)
    expect(text).toMatch(/revisa la información propuesta antes de guardarla/i)
    expect(text).toMatch(/comenzar como invitado/i)
    expect(text).toMatch(/procesan información remota sólo cuando solicitas/i)
    expect(text).not.toMatch(
      /asesor financiero|decisiones por ti|bank-level|military-grade|zero-knowledge|SOC 2|ISO 27001/i,
    )
  })

  it('no inventa precios, testimonios, métricas ni datos de clientes', () => {
    const text = landingText()
    expect(text).not.toMatch(
      /premium|plan pro|testimonio|10[,.]?000 usuarios|99\.9%|play store/i,
    )
    expect(text).toContain('Datos ilustrativos')
    expect(text).not.toMatch(/@|access_token|service_role/i)
  })

  it('organiza el hero móvil con gaps y conserva CTAs de ancho completo', () => {
    expect(styles).toMatch(
      /\.hero-copy\s*\{\s*display: grid;\s*gap: var\(--hero-content-gap\);/,
    )
    expect(styles).toMatch(/\.hero-copy > \*\s*\{\s*min-width: 0;\s*margin: 0;/)
    expect(styles).toMatch(
      /\.hero-actions\s*\{[^}]*gap: var\(--hero-action-gap\);/s,
    )
    expect(styles).toMatch(
      /\.hero-actions \.button,\s*\.final-actions \.button\s*\{\s*width: 100%;/,
    )
    expect(styles).toMatch(/\.header-actions\s*\{\s*flex-shrink: 0;/)
    expect(landingDocument.querySelectorAll('.hero-actions > a')).toHaveLength(
      2,
    )
  })

  it('mantiene una estructura responsive sin runtime pesado ni Service Worker', () => {
    expect(
      landingDocument.querySelector<HTMLMetaElement>('meta[name="viewport"]')
        ?.content,
    ).toContain('width=device-width')
    expect(styles).toMatch(
      /html,\s*body\s*\{[^}]*width:\s*100%;[^}]*min-width:\s*0;/s,
    )
    expect(styles).not.toMatch(/body\s*\{[^}]*min-width:\s*320px/s)
    expect(styles).not.toMatch(/body\s*\{[^}]*overflow-x:\s*(?:hidden|clip)/s)
    expect(styles).toContain('@media (max-width: 860px)')
    expect(styles).toContain('@media (max-width: 600px)')
    expect(styles).toContain('@media (max-width: 380px)')
    expect(styles).toContain('@media (prefers-reduced-motion: reduce)')
    expect(source).not.toMatch(/supabase|serviceWorker|registerSW/i)
    expect(landingDocument.querySelectorAll('script')).toHaveLength(2)
  })

  it('mantiene la sección visual de privacidad y enlaza el aviso integral aparte', () => {
    expect(
      landingDocument.querySelector('.privacy-section [data-privacy-flow]'),
    ).not.toBeNull()
    expect(
      landingDocument.querySelector('#privacy-notice-title')?.textContent,
    ).toContain('Conoce cómo se usan tus datos')
    expect(
      landingDocument.querySelector<HTMLAnchorElement>(
        '.legal-summary-section a[href="/privacy/"]',
      )?.textContent,
    ).toContain('Aviso de Privacidad integral')
  })

  it('usa el icono ReceiptText de Lucide para reconocimiento de recibos', () => {
    const icon = landingDocument.querySelector(
      '.assistance-icon-cyan svg[data-icon="receipt-text"]',
    )
    expect(icon).not.toBeNull()
    expect(icon?.getAttribute('aria-hidden')).toBe('true')
  })

  it('presenta el flujo interactivo de tres pasos con botón destacado', () => {
    const section = landingDocument.querySelector('#como-funciona')
    const tabs = section?.querySelectorAll('[role="tab"]')
    expect(tabs?.length).toBe(3)
    expect(section?.querySelector('.how-grid')).not.toBeNull()
    expect(
      section?.querySelector(`.how-cta[href="${APP_DESTINATIONS.open}"]`),
    ).not.toBeNull()
    expect(section?.querySelector('[role="tabpanel"]')).not.toBeNull()
  })

  it('centra y limita el riel a los círculos y atenúa el color por paso', () => {
    expect(styles).toMatch(
      /\.how-steps\s*\{[^}]*align-self:\s*start;[^}]*align-content:\s*start;/s,
    )
    expect(styles).toMatch(
      /\.how-steps::before\s*\{[^}]*top:\s*43px;[^}]*bottom:\s*43px;[^}]*left:\s*31\.5px;[^}]*width:\s*3px;/s,
    )
    expect(styles).toMatch(
      /\.how-steps li:first-child \.how-step-number\s*\{[^}]*background:\s*#38bdf8;/s,
    )
    expect(styles).toMatch(
      /\.how-steps li:nth-child\(2\) \.how-step-number\s*\{[^}]*background:\s*color-mix\(in srgb, #38bdf8 35%, var\(--how-card-bg\)\);/s,
    )
    expect(styles).toMatch(
      /\.how-steps li:nth-child\(3\) \.how-step-number\s*\{[^}]*background:\s*color-mix\(in srgb, #38bdf8 20%, var\(--how-card-bg\)\);/s,
    )
  })
})
