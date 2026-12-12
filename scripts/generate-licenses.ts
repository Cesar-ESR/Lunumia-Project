import fs from 'node:fs'
import path from 'node:path'
import { execSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')
const supplementalDir = path.join(__dirname, 'license-notices')

interface PackageInfo {
  name: string
  paths?: string[]
  license?: string
  author?: unknown
  homepage?: string
  description?: string
}

export interface LicenseNotice {
  name: string
  version: string
  license: string
  author: string
  repository: string
  description: string
  licenseText: string
}

interface AndroidNotice {
  name: string
  version?: string
  license: string
  author?: string
  repository: string
  description?: string
  components?: string[]
  attribution?: string
  files: string[]
}

function readText(file: string): string {
  return fs.readFileSync(file, 'utf8').trim()
}

function androidNotices(): LicenseNotice[] {
  const entries = JSON.parse(
    readText(path.join(supplementalDir, 'android.json')),
  ) as AndroidNotice[]

  return entries.map((entry) => ({
    name: entry.name,
    version: entry.version ?? '',
    license: entry.license,
    author: entry.author ?? '',
    repository: entry.repository,
    description: entry.description ?? '',
    licenseText: [
      entry.components?.join('\n'),
      entry.attribution,
      ...entry.files.map((file) => readText(path.join(supplementalDir, file))),
    ]
      .filter(Boolean)
      .join('\n\n'),
  }))
}

function pdfWorkerNotices(packageDir: string): string[] {
  // The browser and Capacitor ship pdf.worker.min.mjs with these wrappers
  // and the Brotli decoder. The separate PDF.js fonts, CMaps and ICC files
  // are not part of the current build.
  const wasmNotices = [
    'LICENSE_JBIG2',
    'LICENSE_PDFJS_JBIG2',
    'LICENSE_OPENJPEG',
    'LICENSE_PDFJS_OPENJPEG',
    'LICENSE_QCMS',
    'LICENSE_PDFJS_QCMS',
  ]
  return [
    'PDF.js — Copyright 2024 Mozilla Foundation',
    'Brotli decoder\n\n' +
      readText(path.join(supplementalDir, 'pdfjs-brotli-MIT.txt')),
    ...wasmNotices.map(
      (file) =>
        'PDF.js wasm/' +
        file +
        '\n\n' +
        readText(path.join(packageDir, 'wasm', file)),
    ),
  ]
}

function edgeNotices(notices: LicenseNotice[]): LicenseNotice[] {
  const packages = JSON.parse(
    readText(path.join(supplementalDir, 'edge.json')),
  ) as string[]
  const noticesByPackage = new Map(
    notices.map((n) => [`${n.name}@${n.version}`, n]),
  )

  return packages.map((pkg) => {
    const notice = noticesByPackage.get(pkg)
    if (!notice || notice.licenseText.startsWith('Licensed under ')) {
      throw new Error(`Missing full license text for Edge dependency ${pkg}`)
    }
    return notice
  })
}

function cleanString(val: unknown): string {
  if (!val) return ''
  if (typeof val === 'string') return val.trim()
  if (typeof val === 'object' && val !== null) {
    const obj = val as Record<string, unknown>
    if (obj.name && typeof obj.name === 'string') {
      let str = obj.name
      if (obj.email && typeof obj.email === 'string') str += ` <${obj.email}>`
      if (obj.url && typeof obj.url === 'string') str += ` (${obj.url})`
      return str
    }
    if (obj.url && typeof obj.url === 'string') return obj.url
  }
  return String(val).trim()
}

function cleanRepo(val: unknown): string {
  if (!val) return ''
  let repo = ''
  if (typeof val === 'string') {
    repo = val
  } else if (typeof val === 'object' && val !== null) {
    const obj = val as Record<string, unknown>
    if (typeof obj.url === 'string') {
      repo = obj.url
    }
  }

  return repo
    .trim()
    .replace(/^git\+/, '')
    .replace(/\.git$/, '')
    .replace(/^ssh:\/\/git@github\.com\//, 'https://github.com/')
    .replace(/^git@github\.com:/, 'https://github.com/')
}

export function generateLicenses(): LicenseNotice[] {
  const rootPkgPath = path.join(rootDir, 'package.json')
  const rootPkg = JSON.parse(fs.readFileSync(rootPkgPath, 'utf8')) as {
    name?: string
  }
  const rootPkgName = rootPkg.name || 'lunumia'

  // Extract production dependencies using corepack pnpm
  const pnpmOutput = execSync('corepack pnpm licenses list --prod --json', {
    cwd: rootDir,
    encoding: 'utf8',
    maxBuffer: 15 * 1024 * 1024,
  })

  const licensesMap = JSON.parse(pnpmOutput) as Record<string, PackageInfo[]>
  const noticesMap = new Map<string, LicenseNotice>()

  for (const [licenseType, packages] of Object.entries(licensesMap)) {
    for (const pkg of packages) {
      if (!pkg.name || pkg.name === rootPkgName) continue

      for (const pkgDir of pkg.paths ?? []) {
        try {
          const manifest = JSON.parse(
            fs.readFileSync(path.join(pkgDir, 'package.json'), 'utf8'),
          ) as Record<string, unknown>
          const name = cleanString(manifest.name)
          const version = cleanString(manifest.version)
          const dedupeKey = `${name}@${version}`
          if (noticesMap.has(dedupeKey)) continue

          const licenseTexts = fs
            .readdirSync(pkgDir, { withFileTypes: true })
            .filter(
              (file) =>
                file.isFile() &&
                /^(?:licen[sc]e|copying|notice|copyright(?:notice)?)(?:[._-]|$)/i.test(
                  file.name,
                ),
            )
            .map((file) => file.name)
            .sort()
            .map((file) => readText(path.join(pkgDir, file)))
            .filter(Boolean)
          let license =
            cleanString(manifest.license) || pkg.license || licenseType
          if (name === 'pdfjs-dist') {
            licenseTexts.push(...pdfWorkerNotices(pkgDir))
            license = `${license} AND BSD-2-Clause AND BSD-3-Clause AND MIT`
          }

          noticesMap.set(dedupeKey, {
            name,
            version,
            license,
            author: cleanString(manifest.author) || cleanString(pkg.author),
            repository:
              cleanRepo(manifest.repository) || cleanRepo(pkg.homepage),
            description:
              cleanString(manifest.description) || cleanString(pkg.description),
            licenseText: licenseTexts.join('\n\n'),
          })
        } catch (err) {
          throw new Error(`Cannot read notices for ${pkg.name}`, { cause: err })
        }
      }
    }
  }

  for (const notice of noticesMap.values()) {
    if (notice.licenseText) continue
    // Canvas publishes the same upstream MIT license for its platform packages.
    const canvas = noticesMap.get(`@napi-rs/canvas@${notice.version}`)
    if (
      notice.name.startsWith('@napi-rs/canvas-') &&
      notice.license === 'MIT' &&
      canvas?.license === notice.license &&
      canvas.licenseText
    ) {
      notice.licenseText = canvas.licenseText
    } else {
      console.warn(`Missing license text for ${notice.name}@${notice.version}`)
      notice.licenseText = `Licensed under the ${notice.license} license.`
    }
  }

  return [...noticesMap.values(), ...androidNotices()].sort(
    (a, b) =>
      a.name.localeCompare(b.name) || a.version.localeCompare(b.version),
  )
}

function run() {
  const notices = generateLicenses()
  const edge = edgeNotices(notices)
  const content = JSON.stringify(notices, null, 2) + '\n'

  const appPublicPath = path.join(rootDir, 'public', 'licenses.json')
  const landingPublicPath = path.join(
    rootDir,
    'landing',
    'public',
    'licenses.json',
  )
  const edgeNoticePath = path.join(
    rootDir,
    'supabase',
    'functions',
    'third-party-licenses.json',
  )

  fs.mkdirSync(path.dirname(appPublicPath), { recursive: true })
  fs.mkdirSync(path.dirname(landingPublicPath), { recursive: true })

  fs.writeFileSync(appPublicPath, content, 'utf8')
  fs.writeFileSync(landingPublicPath, content, 'utf8')
  fs.writeFileSync(edgeNoticePath, JSON.stringify(edge, null, 2) + '\n', 'utf8')

  console.log(
    `Successfully generated licenses.json with ${notices.length} packages:`,
  )
  console.log(` - ${appPublicPath}`)
  console.log(` - ${landingPublicPath}`)
  console.log(` - ${edgeNoticePath} (${edge.length} packages)`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  run()
}
