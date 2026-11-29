# AbogadosCA

Next.js 16.4.6 con App Router y TypeScript. Instalar con `npm ci`, desarrollar con `npm run dev`, compilar con `npm run build` y ejecutar con `npm start`.

## Estructura

- `src/app`: páginas, layout y endpoint de contacto.
- `src/components/sections`: navegación, portada, presentación, profesionales, servicios, radio, preguntas, contacto, pie y modales.
- `src/components/ui`: interacciones reutilizables de modales y acordeones.
- `src/components`: formulario, mapas y analítica.
- `public`: imágenes, estilos y fuentes utilizados por la web.

El contenido se renderiza directamente con componentes TSX; no se interpreta HTML almacenado en JSON. Las secciones estáticas se renderizan en servidor y las interacciones se ejecutan en componentes cliente. La URL histórica `/espacio_legal.html` es una ruta de Next.js.

Copiar `.env.example` a `.env.local` y completar SMTP para habilitar el envío real. Nunca subir credenciales. Las dependencias directas usan versiones exactas.

## SEO y publicaci?n

Configurar `SITE_URL` con el origen p?blico definitivo (por ejemplo, `https://dominio-del-estudio.com`) **antes de compilar**. Esta variable alimenta los enlaces can?nicos, las im?genes sociales, los datos estructurados y `/sitemap.xml`. Sin ella se omiten las URLs absolutas y el sitemap queda vac?o para no publicar un dominio inventado. Volver a compilar al cambiarla.

`/robots.txt` permite rastrear las p?ginas p?blicas y excluye `/api/`. No bloquea recursos de Next.js. `GOOGLE_SITE_VERIFICATION` permite configurar el c?digo de verificaci?n de Search Console. Tras publicar, verificar la propiedad en Search Console, enviar `/sitemap.xml` y revisar indexaci?n y Core Web Vitals. Medir PageSpeed Insights en el dominio real; no se ha atribuido una puntuaci?n sin medirla.

Las p?ginas y secciones de contenido son Server Components. Los modales de servicios incluyen sus textos en el HTML inicial; el estado de apertura, formulario, men? y acordeones permanecen en componentes cliente. Se incluyen t?tulos y descripciones por p?gina, Open Graph, Twitter y JSON-LD LegalService basado en la informaci?n del sitio, sin rese?as ni valoraciones inventadas.
