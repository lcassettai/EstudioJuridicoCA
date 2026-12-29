# AbogadosCA

Next.js 16.4.6 con App Router y TypeScript. Instalar con `npm ci`, desarrollar con `npm run dev` y compilar con `npm run build`. En Railway Website seleccionar **Static site**, usar `out` como directorio de salida y dejar vacío el comando de inicio.

## Estructura

- `src/app`: página, layout, robots y sitemap.
- `src/components/sections`: navegación, portada, presentación, profesionales, servicios, radio, preguntas, contacto, pie y modales.
- `src/components/ui`: interacciones reutilizables de modales y acordeones.
- `src/components`: formulario, mapas y analítica.
- `public`: imágenes, estilos y fuentes utilizados por la web.

Las secciones se renderizan durante la compilación. Las interacciones se ejecutan en el navegador.

## Formulario de contacto

En las variables de la web, configurar `NEXT_PUBLIC_CONTACT_URL` con la URL HTTPS completa de la función de Railway, incluida la ruta `/api/contact`, o con el dominio generado por Railway. La compilación completa el dominio con HTTPS y la ruta del formulario. Volver a compilar al cambiar la variable. Para desarrollo local, usar `.env.local`. Si falta la URL, la página dirige al visitante al correo del estudio.

En la función, configurar `RESEND_API`, `RESEND_TO`, `RESEND_FROM` y `ALLOWED_ORIGINS`. Usar el remitente autorizado en Resend. En `ALLOWED_ORIGINS` indicar los orígenes exactos de la web de producción y de prueba, separados por comas e incluidos el protocolo y el puerto si corresponde. Para probar con `npm run dev`, agregar `http://localhost:3000`. Activar **Serverless** en el servicio de la función y desplegar.

## SEO y publicaci?n

Configurar `SITE_URL` con el origen p?blico definitivo (por ejemplo, `https://dominio-del-estudio.com`) **antes de compilar**. Esta variable alimenta los enlaces can?nicos, las im?genes sociales, los datos estructurados y `/sitemap.xml`. Sin ella se omiten las URLs absolutas y el sitemap queda vac?o para no publicar un dominio inventado. Volver a compilar al cambiarla.

`/robots.txt` permite rastrear las p?ginas p?blicas y excluye `/api/`. No bloquea recursos de Next.js. `GOOGLE_SITE_VERIFICATION` permite configurar el c?digo de verificaci?n de Search Console. Tras publicar, verificar la propiedad en Search Console, enviar `/sitemap.xml` y revisar indexaci?n y Core Web Vitals. Medir PageSpeed Insights en el dominio real; no se ha atribuido una puntuaci?n sin medirla.

Las p?ginas y secciones de contenido son Server Components. Los modales de servicios incluyen sus textos en el HTML inicial; el estado de apertura, formulario, men? y acordeones permanecen en componentes cliente. Se incluyen t?tulos y descripciones por p?gina, Open Graph, Twitter y JSON-LD LegalService basado en la informaci?n del sitio, sin rese?as ni valoraciones inventadas.
