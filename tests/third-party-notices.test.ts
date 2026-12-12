import { describe, expect, it } from 'vitest'
import landingJson from '../landing/public/licenses.json?raw'
import appJson from '../public/licenses.json?raw'
import edgePackagesJson from '../scripts/license-notices/edge.json?raw'
import edgeJson from '../supabase/functions/third-party-licenses.json?raw'
import type { ThirdPartyLicense } from '../src/presentation/components/OpenSourceNoticesDialog'

const appNotices = JSON.parse(appJson) as ThirdPartyLicense[]

describe('inventarios de licencias de los artefactos', () => {
  it('publica los mismos avisos de Android y PDF.js en la aplicación y la landing', () => {
    expect(JSON.parse(landingJson)).toEqual(appNotices)
    const find = (name: string) =>
      appNotices.find((notice) => notice.name === name)?.licenseText

    expect(find('AndroidX')).toContain('androidx.camera:camera-core:1.4.2')
    expect(find('libyuv (CameraX)')).toContain('Additional IP Rights Grant')
    expect(find('Apache Cordova Android')).toContain(
      'Copyright 2015-2020 The Apache Software Foundation',
    )
    expect(find('JUnit')).toContain('junit-4.13.2-sources.jar')
    expect(find('JUnit')).toContain('Eclipse Public License - v 1.0')
    expect(find('Hamcrest Core')).toContain('www.hamcrest.org')
    expect(find('Ion Camera Android')).toContain('Copyright (c) 2026 Ionic')

    const pdf = find('pdfjs-dist')
    expect(pdf).toContain('Copyright 2017 Google Inc.')
    for (const component of ['JBIG2', 'OPENJPEG', 'QCMS']) {
      expect(pdf).toContain(`PDF.js wasm/LICENSE_${component}`)
      expect(pdf).toContain(`PDF.js wasm/LICENSE_PDFJS_${component}`)
    }
  })

  it('incluye los textos completos del grafo auditado de Edge', () => {
    const edge = JSON.parse(edgeJson) as ThirdPartyLicense[]
    const pairs = JSON.parse(edgePackagesJson) as string[]

    expect(edge.map(({ name, version }) => `${name}@${version}`)).toEqual(pairs)
    expect(
      edge.every(
        ({ licenseText }) => !licenseText.startsWith('Licensed under '),
      ),
    ).toBe(true)
    expect(appNotices).toEqual(expect.arrayContaining(edge))
  })
})
