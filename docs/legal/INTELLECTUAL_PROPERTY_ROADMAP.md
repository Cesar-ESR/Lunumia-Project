# Hoja de ruta de propiedad intelectual de Lunumia

**Seguimiento · 11 de diciembre de 2026**

## Disposiciones verificadas para México

- La Ley Federal del Derecho de Autor protege la obra desde su fijación y
  reconoce la protección del programa en código fuente y objeto. El registro
  no es requisito para el reconocimiento del derecho de autor. La protección
  de la arquitectura se limita a su expresión protegible. Véanse los arts. 5,
  14, 101, 102 y 162 de la
  [Ley Federal del Derecho de Autor](https://www.diputados.gob.mx/LeyesBiblio/pdf/LFDA.pdf).
- El derecho al uso exclusivo de una marca se obtiene mediante su registro
  ante el IMPI, conforme al art. 170 de la
  [Ley Federal de Protección a la Propiedad Industrial](https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPPI.pdf).
- En un repositorio público, GitHub permite la consulta, el fork y otros usos
  dentro del servicio según su funcionalidad y sus términos. Véase la sección
  D.5 de los
  [Términos de GitHub](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service).

## Decisiones y acciones propuestas

| Estado  | Decisión o acción                                                                                           | Evidencia para cerrarla                                                                                                                                                                                                                  |
| ------- | ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PASS    | Registrar la adopción expresa de la licencia propietaria v1.0.                                              | `LICENSE` identifica a Cesar Emmanuel Santiago Rodríguez, persona física en México, fija la vigencia desde el 11 de diciembre de 2026 y establece el español como idioma prevalente.                                                     |
| PENDING | Documentar la procedencia y cadena de derechos del código y los materiales propios.                         | Inventario de autores, contratos, cesiones, autorizaciones y licencias previas.                                                                                                                                                          |
| PENDING | Obtener revisión jurídica profesional de `LICENSE` y `TRADEMARKS.md`.                                       | Revisión documentada de permisos, restricciones, excepciones, terminación, garantías y responsabilidad.                                                                                                                                  |
| PENDING | Cotejar la grafía del nombre del titular en una actualización de los Términos y del Aviso de Privacidad.    | La grafía comunicada por el titular para la licencia es «Cesar». Los textos legales de la aplicación conservan «César».                                                                                                                  |
| PENDING | Evaluar el registro del programa ante INDAUTOR como respaldo documental.                                    | Confirmar titular y versión, preparar evidencia de autoría y delimitar el material propio que se presentaría. [Trámite de inscripción de obra](https://www.gob.mx/tramites/ficha/inscripcion-de-obra-literaria-o-artistica/INDAUTOR3258) |
| PENDING | Evaluar el registro del nombre y logotipo ante el IMPI.                                                     | Búsqueda de antecedentes, clases, titular y estrategia de solicitud. Usar afirmaciones de registro solo con evidencia documental. [Registro de marcas ante el IMPI](https://www.gob.mx/impi/documentos/registro-de-marcas)               |
| PENDING | Definir la política de contribuciones externas antes de aceptar aportaciones.                               | Acordar quién puede aportar, revisión de procedencia y compatibilidad, y si procede un acuerdo de contribución que conceda derechos suficientes para el modelo propietario. Revisar los aportes previos según sus términos originales.   |
| PENDING | Decidir si conservar el repositorio público o limitar el acceso futuro.                                     | Valorar transparencia, forks, copias existentes, acceso de colaboradores, CI y distribución. Un cambio de visibilidad no retira copias previas ni derechos válidamente concedidos.                                                       |
| PENDING | Revisar licencias de terceros en cada cambio relevante del lockfile y antes de cada distribución comercial. | Regenerar los avisos, cotejar textos y atribuciones por plataforma, revisar Web, Android y Edge, y cerrar los hallazgos de la [auditoría](LICENSING_AUDIT.md).                                                                           |
| PASS    | Verificar la existencia del Aviso de Privacidad integral.                                                   | Existe en `landing/privacy/index.html`, está enlazado desde la landing y respondió HTTP 200 en la [ruta publicada](https://lunumia.com/privacy/).                                                                                        |
| PENDING | Revisar el contenido del aviso con los flujos reales de datos.                                              | Confirmar el responsable, el canal de atención, los tratamientos, las transferencias y la conservación aplicables a la configuración de producción.                                                                                      |
| PENDING | Formalizar la recepción de reportes de seguridad.                                                           | Confirmar internamente el monitoreo del contacto legal y decidir si se habilita el reporte privado de GitHub.                                                                                                                            |
