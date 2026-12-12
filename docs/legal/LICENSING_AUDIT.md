# Auditoría de licencias y exposiciones de Lunumia

**Corte local · 11 de diciembre de 2026**

## Estado inicial

- **PASS** · GitHub confirma que `Cesar-ESR/Lunumia-Project` es público. La
  rama local era `codex/build-debug-dev`, seguía a `origin/dev` y partía de
  `99f5166`. Había cambios previos en `android/app/capacitor.build.gradle`,
  `android/capacitor.settings.gradle` y
  `src/presentation/components/Dialog.tsx`.
- **PASS** · Se revisaron 71 commits alcanzables desde las referencias locales
  de un clon no superficial. La búsqueda por rutas y textos característicos
  localizó inventarios de terceros, sin identificar una licencia anterior para
  Lunumia. Pueden existir autorizaciones concedidas por otros medios, forks o
  revisiones que no estén disponibles en este clon.
- **PASS** · Hay un solo `package.json` propio. Ya tenía `private: true` y
  ahora declara `license: "UNLICENSED"`. Los manifiestos Deno son
  configuraciones de las funciones, independientes de la publicación npm.

## Adopción de la licencia propietaria

- **PASS** · Cesar Emmanuel Santiago Rodríguez, persona física en México,
  adoptó expresamente la [licencia v1.0](../../LICENSE) con vigencia a partir
  del 11 de diciembre de 2026. Consta en español e inglés, con el español como
  versión prevalente. La adopción es prospectiva y preserva los derechos
  concedidos con anterioridad.
- **PASS** · `package.json` conserva `private: true` y `license: "UNLICENSED"`.
  Los permisos restringidos para el código visible se detallan en
  `LICENSE`.
- **PENDING** · Sigue pendiente la revisión jurídica profesional. Los Términos
  y el Aviso de Privacidad existentes usan «César» con tilde. La licencia y los
  avisos nuevos reproducen «Cesar», la grafía indicada por el titular. Queda
  pendiente revisar esa diferencia en una actualización de los textos
  existentes.

## Third Party Licenses

- **PASS** · Se conserva la [página existente](https://lunumia.com/third-party-licenses/)
  y el generador que alimenta la aplicación y la landing. El título se refiere
  a las bibliotecas de terceros según el texto introductorio. La ruta publicada
  respondió HTTP 200.
- **PASS** · `pnpm licenses list --prod --json`, los manifiestos instalados y
  el lockfile coinciden en 35 pares paquete-versión del árbol de producción
  instalado en Windows, incluidos los 18 directos. Los identificadores
  declarados son 31 MIT, 2 Apache-2.0, 1 ISC y 1 0BSD. En este conjunto no se
  detectaron GPL, LGPL, AGPL, BSL/BUSL, SSPL ni licencias personalizadas. Los
  términos identificados admiten distribución comercial condicionada al
  cumplimiento de sus avisos y demás condiciones.
- **PASS** · El inventario versionado tenía 34 entradas y omitía
  `@capacitor/splash-screen@8.0.2`. Se regeneraron ambos JSON. El generador
  lee cada manifiesto instalado y reúne los textos del mismo paquete, incluido
  el `NOTICE` de `dexie@4.4.4` y `CopyrightNotice.txt` de `tslib@2.8.1`.
  La variante instalada de `@napi-rs/canvas` usa la licencia MIT de la misma
  versión del paquete principal cuando el binario no trae su propia copia.
  El inventario actual contiene 42 entradas con los avisos nativos de Android
  y los textos adicionales de PDF.js en el mismo mecanismo.
- **WARNING** · La lista completa instalada reúne 610 pares paquete-versión,
  todos presentes en el lockfile. Las licencias adicionales incluyen
  BlueOak-1.0.0, BSD-2-Clause, BSD-3-Clause, CC-BY-4.0, MIT-0, MPL-2.0,
  Unlicense y la expresión `(MIT OR CC0-1.0)`. No se identificaron GPL, LGPL,
  AGPL, BSL/BUSL, SSPL ni licencias personalizadas en esos manifiestos.
  Lightning CSS y su binario Windows declaran MPL-2.0 en el árbol de desarrollo.
  Si se redistribuyen, revisar los avisos y la puesta a disposición del código
  cubierto en los términos de la MPL. `caniuse-lite@1.0.30001809` declara
  CC-BY-4.0 en el árbol de desarrollo. Conservar su atribución si se distribuyen
  sus datos. [Texto de MPL-2.0](https://www.mozilla.org/en-US/MPL/2.0/)
- **WARNING** · El inventario público refleja el árbol npm instalado en el
  entorno de generación. El lockfile contiene otras variantes opcionales por
  plataforma. El inventario se debe cotejar con el entorno de generación de
  cada variante npm que se distribuya.
- **WARNING** · Las páginas legales solicitan Inter y Plus Jakarta Sans desde
  Google Fonts. Ambas fuentes usan OFL-1.1. Si se incorporan archivos de fuente
  a un artefacto de Lunumia, conservar la atribución y el texto OFL y revisar
  los nombres reservados antes de distribuir modificaciones.
  [Inter](https://github.com/rsms/inter/blob/master/LICENSE.txt) ·
  [Plus Jakarta Sans](https://github.com/google/fonts/blob/main/ofl/plusjakartasans/OFL.txt)
- **PENDING** · El código de iconos de Lucide tiene un aviso en el inventario
  npm. La procedencia y los derechos de los másteres, capturas promocionales y
  logotipos de Lunumia y OrganizaMe requieren confirmación documental. El
  repositorio contiene derivados de marca y una referencia a OrganizaMe en el
  pie del sitio.

### Android

- **PASS** · Gradle 8.14.3 resolvió las mismas **69 coordenadas Maven** en
  `debugRuntimeClasspath` y `releaseRuntimeClasspath`. Se cotejaron los POM
  publicados, los AAR y JAR, el JAR repaquetado de Emoji2 y los binarios JNI
  de CameraX. Los módulos de Capacitor y sus plugins conservan sus avisos
  MIT en el inventario npm. [Google Maven](https://maven.google.com/web/index.html)
- **PASS** · Se incorporó Apache-2.0 para AndroidX, FlatBuffers repaquetado en
  Emoji2, Kotlin, Material y las demás coordenadas Apache revisadas. Se
  incluyeron el `NOTICE` de Cordova Android y los textos BSD-3-Clause y
  de concesión de patentes de libyuv, incluido por CameraX 1.4.2.
  [Cordova NOTICE](https://github.com/apache/cordova-android/blob/rel/14.0.1/NOTICE) ·
  [libyuv](https://chromium.googlesource.com/libyuv/libyuv/) ·
  [FlatBuffers](https://github.com/google/flatbuffers/blob/master/LICENSE)
- **PASS** · Ion Camera Android 1.0.2 (MIT) arrastra a producción JUnit 4.13.2
  (EPL-1.0) y Hamcrest Core 1.3 (BSD-3-Clause). Se añadieron sus textos
  completos y el enlace al código fuente correspondiente de JUnit, que también
  puede solicitarse por el canal legal existente. Se verificó el acceso al JAR
  de fuentes. Si se modifica JUnit, actualizar la oferta y el código fuente
  correspondiente conforme a EPL-1.0.
  [Ion Camera 1.0.2](https://github.com/ionic-team/ion-android-camera/tree/1.0.2) ·
  [JUnit 4.13.2](https://repo.maven.apache.org/maven2/junit/junit/4.13.2/) ·
  [EPL-1.0, sección 3](https://www.eclipse.org/org/documents/epl-1.0/)
- **PASS** · El generador incorpora los avisos a `dist/licenses.json`.
  Capacitor lo empaqueta bajo `assets/public/licenses.json`, accesible desde
  Ajustes. Se verificaron el APK de debug y el AAB de release sin firma.
  Ambos contienen los 42 avisos, las clases de JUnit y Hamcrest y los binarios
  nativos de CameraX. Si cambian dependencias nativas, cotejar los dos classpaths
  de runtime con el [inventario Android](../../scripts/license-notices/android.json)
  y regenerar los avisos.

### Edge Functions

- **PASS** · `deno info --no-lock --json` con la configuración Deno aplicable
  resolvió diez pares paquete-versión en `ai-insights` y `recognize-receipt`,
  y nueve en `delete-account`. Zod solo está en las dos primeras. El conjunto comprende
  Supabase JS, Auth, Functions, PostgREST, Realtime y Storage 2.111.0, Phoenix
  0.4.5, Iceberg JS 0.8.1, Zod 4.4.3 y tslib 2.8.1. Fast-Check solo aparece en
  pruebas. Groq se consume por HTTP sin SDK empaquetado.
  [Dependencias de Edge Functions](https://supabase.com/docs/guides/functions/dependencies) ·
  [`deno info`](https://docs.deno.com/runtime/reference/cli/info/)
- **PASS** · Los textos cotejados con la caché de Deno ya estaban íntegros en
  el inventario npm, incluido `CopyrightNotice.txt` de tslib. El mismo
  generador escribe un [inventario de Edge](../../supabase/functions/third-party-licenses.json)
  con los diez avisos para acompañar una distribución separada de las funciones.
  Se empaquetaron las tres funciones localmente con Deno y se cotejó el
  archivo de avisos que acompaña los bundles.
  Si cambian los imports, resolver de nuevo los tres puntos de entrada y
  actualizar la [lista de Edge](../../scripts/license-notices/edge.json).
  La revisión se limita al código y las dependencias del proyecto.

### PDF.js

- **PASS** · Se auditó el cliente y el worker de `pdfjs-dist@6.3.289`
  (revisión `1c8020a7d`). El mapa del worker identifica el decodificador
  Brotli y los adaptadores de JBIG2, OpenJPEG y qcms. El inventario añade la
  atribución de Mozilla, los avisos MIT de Brotli y los seis textos de
  licencia suministrados con los adaptadores y sus bibliotecas. El conjunto
  conserva Apache-2.0, BSD-2-Clause, BSD-3-Clause y MIT según corresponda.
  [Distribución auditada de PDF.js](https://www.npmjs.com/package/pdfjs-dist/v/6.3.289) ·
  [Licencia upstream de Brotli](https://github.com/google/brotli/blob/master/LICENSE)
- **PASS** · El worker referencia WASM. Los artefactos actuales carecen de
  archivos WASM, CMaps, perfiles ICC, fuentes Foxit o Liberation y el sandbox
  de QuickJS de PDF.js. Si se agregan recursos auxiliares, revisar sus textos
  específicos. La edición de Liberation incluida en el paquete npm trae
  GPL v2 con excepción de fuentes y queda fuera del artefacto auditado.

## Términos de uso y privacidad

- **PASS** · Se conservaron los Términos de la landing y el diálogo del cliente.
  La [ruta publicada de Términos](https://lunumia.com/terms/) respondió HTTP 200.
  La sección 5 concede uso limitado de la Plataforma. La revisión no identificó
  una concesión comercial sobre el repositorio ni una afirmación expresa de
  registro de marca.
- **WARNING** · Las restricciones de copia, modificación y acceso al código de
  la sección 4 pueden leerse de forma amplia. El diálogo de la aplicación
  formula la prohibición sobre ingeniería inversa de forma más general que la
  landing. Para revisión jurídica, proponer en ambos textos una precisión que
  preserve las excepciones aplicables, los permisos de GitHub sobre el
  repositorio, los permisos de `LICENSE` y las licencias que
  rigen cada componente de terceros. Las cláusulas existentes se conservaron.
- **PASS** · El [Aviso de Privacidad](https://lunumia.com/privacy/) existe en el
  repositorio, está enlazado y su ruta publicada respondió HTTP 200. La revisión
  jurídica de su contenido y su correspondencia con los tratamientos efectivos
  siguen en la [hoja de ruta](INTELLECTUAL_PROPERTY_ROADMAP.md).

## Exposiciones en el código y el historial

- **PASS** · Revisión de nombres de archivo, mensajes de commit y búsqueda
  estática por patrones en los archivos actuales y 1 319 blobs alcanzables.
  Los patrones cubrieron claves privadas, keystores, credenciales de despliegue,
  Supabase, tokens y proveedores de IA. Los resultados de revisión correspondían
  a contratos de autenticación, variables, constantes y pruebas. No se
  identificaron credenciales privilegiadas confirmadas ni volcados de datos
  personales o financieros reales. Los recursos gráficos y capturas requieren
  una revisión de origen previa a una distribución comercial.
- **PASS** · Se aplicó una búsqueda de patrones de credenciales privilegiadas
  en 82 archivos de texto generados por las dos compilaciones web,
  sin coincidencias.
- **PASS** · El único archivo `.env*` localizado en los nombres versionados
  revisados fue `.env.example`. Se comprobó que la configuración local
  `.env` y sus variantes quedan ignoradas. Se añadieron reglas para
  keystores JKS y PKCS#12 y sus propiedades de firma.
- **PASS** · `VITE_SUPABASE_URL` y la clave publicable o `anon` son valores de
  cliente previstos. Las referencias a la clave privilegiada de Supabase,
  Groq y credenciales de despliegue se tratan como variables de funciones o CI.
  [Clasificación de claves de Supabase](https://supabase.com/docs/guides/getting-started/api-keys)
- **WARNING** · La revisión fue local y basada en patrones y revisión de
  candidatos. Su alcance excluye sistemas remotos, objetos Git inaccesibles,
  contenido de archivos locales ignorados y secretos que carezcan de un patrón
  reconocible. No se validó entrega del correo ni se envió un reporte de prueba.
  `SECURITY.md` reutiliza el contacto que figura en los Términos del proyecto
  y se verificó que coincide con el publicado en Términos y Privacidad.

## Validaciones de implementación

| Estado | Comprobación                        | Resultado                                                                                                                                             |
| ------ | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| PASS   | `pnpm generate:licenses`            | 42 entradas comunes a la aplicación y la landing, más los 10 avisos en el inventario de Edge.                                                         |
| PASS   | `pnpm typecheck` y `pnpm lint`      | Ambos comandos terminaron correctamente.                                                                                                              |
| PASS   | `pnpm test:run`                     | 1 702 pruebas en 190 archivos, incluidas dos pruebas de regresión de los inventarios.                                                                 |
| PASS   | `pnpm build` y `pnpm build:landing` | Ambos destinos compilaron y sus inventarios coinciden.                                                                                                |
| PASS   | APK de debug y AAB de release       | Los inventarios son idénticos al web y el SHA-256 del worker coincide con el publicado en el paquete npm.                                             |
| PASS   | Bundles locales de Edge             | Las tres funciones se empaquetaron con Deno y el inventario adjunto coincide con el grafo npm resuelto.                                               |
| FAIL   | `pnpm format:check` global          | Cinco archivos preexistentes tienen diferencias de formato. Los archivos de esta ampliación que administra Prettier pasaron la comprobación dirigida. |
