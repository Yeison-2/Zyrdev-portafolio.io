# Estrategia SEO — Zyrdev

Actualizado: 2026-12-03
Sitio: https://zyrdev.netlify.app/
Marca: **Zyrdev**
Nombre completo: **Yeison Stiven Romero Salinas**

## Diagnóstico

Buscar “Zyrdev” o el nombre completo no muestra el sitio por tres razones:

1. **El dominio público sigue en la versión 1.** El rediseño nuevo está en local, pero `zyrdev.netlify.app` todavía sirve el build viejo, con otro título, otro sitemap y otro `robots.txt`.
2. **El HTML raíz se estaba cacheando como inmutable durante un año.** El navegador y los rastreadores podían quedarse con la versión vieja. Ya se corrigió en `public/_headers`, pero hay que desplegar.
3. **No hay autoridad ni señales externas suficientes.** “Yeison Romero” es un nombre común; “Zyrdev” es único, pero necesita indexación, perfiles que apunten al sitio y tiempo.

Google no puede posicionar una página que no ha rastreado. El primer paso no es contenido: es **publicar la versión nueva y pedir indexación**.

## Lo que ya está implementado en el repo

- Título y descripción con **Zyrdev + Yeison Stiven Romero Salinas**.
- `canonical` autorreferente a `https://zyrdev.netlify.app/`.
- `robots.txt` limpio, sin `Crawl-delay`, con el sitemap.
- `sitemap.xml` con una sola URL real; se quitaron los anchors falsos (`#projects`, `#experience`, etc.).
- Datos estructurados `Person`, `WebSite` y `ProfilePage` con:
  - nombre completo y alias Zyrdev;
  - cargo, ubicación, estudios, habilidades;
  - `sameAs` a LinkedIn y GitHub;
  - `mainEntity` conectado a la página.
- `rel="me"` en los enlaces de LinkedIn y GitHub.
- Open Graph y Twitter Card con nombre completo y `og.png` 1200×630.
- Iconos de marca `Z` en favicon, Apple Touch y manifest.
- `noscript` con nombre, perfil y proyectos para rastreadores sin JavaScript.
- `netlify.toml` con build `npm run build` y publish `dist`.
- Cabeceras: HTML raíz sin caché inmutable; assets con hash con caché larga; imágenes estables con caché de un día.

## Paso 1 — Desplegar y verificar la versión pública

Sin este paso, ningún cambio de SEO se ve.

```bash
npm run build
# Publicar dist en Netlify con el proyecto conectado al repo
```

Después del deploy, comprobar:

```bash
curl -I https://zyrdev.netlify.app/
curl https://zyrdev.netlify.app/robots.txt
curl https://zyrdev.netlify.app/sitemap.xml
```

Debe aparecer:

- `cache-control: public, max-age=0, must-revalidate` en la raíz.
- El `robots.txt` nuevo, con una sola regla y el sitemap.
- El sitemap con `lastmod` 2026-12-03 y sin anchors.
- El título con “Yeison Stiven Romero Salinas”.

Si el navegador conserva la versión vieja, usar Ctrl + Shift + R. Los visitantes que ya entraron antes pueden tener el HTML viejo cacheado; un dominio propio evita ese problema de raíz.

## Paso 2 — Google Search Console

La verificación por meta etiqueta ya está en el HTML:
`google-site-verification=aab7335c3672827c`.

1. Entrar a [Google Search Console](https://search.google.com/search-console/).
2. Confirmar la propiedad `zyrdev.netlify.app`.
3. En **Sitemaps**, enviar `https://zyrdev.netlify.app/sitemap.xml`.
4. En **Inspección de URL**, pegar `https://zyrdev.netlify.app/` y pulsar **Solicitar indexación**.
5. Revisar **Cobertura** y **Mejoras** cada semana.
6. Revisar **Rendimiento** con las consultas:
   - `Zyrdev`
   - `Yeison Stiven Romero Salinas`
   - `Yeison Romero desarrollador`
   - `desarrollador de software Tunja`
   - `Android Kotlin Tunja`

No hace falta enviar los anchors por separado: Google indexa la página, no cada `#sección` como URL independiente.

## Paso 3 — Bing y buscadores alternativos

La verificación ya está en el HTML:
`msvalidate.01=0480538711F8BEEB243298AFD83CB5CB`.

1. Entrar a [Bing Webmaster Tools](https://www.bing.com/webmasters/).
2. Confirmar la propiedad.
3. Enviar el sitemap.
4. Importar datos desde Google Search Console si está disponible.
5. Opcional: usar **IndexNow** después de cada deploy para avisar a Bing y Yandex.

Bing también alimenta DuckDuckGo y Yahoo en algunos mercados.

## Paso 4 — Perfiles que apunten al sitio

La marca se construye repitiendo el mismo nombre, la misma URL y el mismo alias. No crear perfiles vacíos solo por el enlace.

### LinkedIn

- URL personalizada: `linkedin.com/in/zyrdev` (ya existe).
- Nombre: **Yeison Stiven Romero Salinas**.
- Titular:
  `Desarrollador de software | Android · Spring Boot · Linux | Zyrdev`
- Sitio web en la sección de contacto: `https://zyrdev.netlify.app/`.
- Extracto: una versión corta del perfil, con la URL y los proyectos.
- Destacar el portafolio en **Destacados**.
- Publicar una vez el lanzamiento y volver a enlazarlo cuando haya un proyecto nuevo.

### GitHub

- Perfil: `github.com/Yeison-2`.
- Campo **Website**: `https://zyrdev.netlify.app/`.
- README de perfil con:
  - nombre completo y alias Zyrdev;
  - enlace al portafolio;
  - proyectos SAFC, SIEPS, TutorJDC y Solicitudes;
  - stack.
- En el README de cada repositorio, un enlace al portafolio y una descripción corta del proyecto.
- Fijar los cuatro proyectos en el perfil.

### Otros perfiles

Solo si están activos y son reales:

- Dev.to, Medium o Hashnode: un artículo técnico con enlace canónico al portafolio.
- Stack Overflow: perfil con el sitio web.
- Behance o Dribbble: si hay capturas de la app.
- X, Instagram, YouTube: mismo nombre, misma URL y una bio coherente.
- Universidad, semillero TECSI o SIEPS: pedir un enlace al portafolio si el proyecto se puede mencionar públicamente.

Cada perfil debe usar exactamente el mismo nombre y la misma URL. Los enlaces de los perfiles son los primeros backlinks reales.

## Paso 5 — Contenido y backlinks

Para la búsqueda por marca, una página bien indexada puede ser suficiente. Para competir por “desarrollador Android Tunja” o “Spring Boot Tunja”, hacen falta páginas y autoridad.

Prioridad:

1. **Un caso de estudio por proyecto** (SAFC, SIEPS, TutorJDC, Solicitudes). Puede ser una sección expandible ahora y una URL propia después.
2. **Un artículo técnico** en Dev.to o Medium: por ejemplo, “Cómo modelé la recolección y los pagos de una finca cafetera en Android”.
3. **Enlaces desde GitHub y LinkedIn** a esos artículos y al portafolio.
4. **Participación real** en comunidades: responder preguntas de Kotlin, Spring Boot o Linux; no comentarios spam.
5. **Enlaces locales**: universidad, semillero, eventos o meetups de Tunja/Boyacá.

No comprar backlinks, no usar directorios basura y no repetir palabras clave en párrafos sin sentido. Google lo detecta y no ayuda.

## Paso 5b — SEO local y buscadores con IA

- **Google Business Profile**: solo si se ofrecen servicios freelance de forma local. Usar “Tunja, Boyacá” como área de servicio; no inventar una dirección ni un teléfono. Si no hay negocio local, no crear el perfil.
- **Bing Places**: mismo criterio.
- **NAP consistente**: Tunja, Boyacá, Colombia, en el sitio y en los perfiles. No cambiar la ciudad según la plataforma.
- **`public/llms.txt`**: ya existe con el perfil, proyectos y enlaces. No es un factor de ranking de Google, pero ayuda a asistentes y crawlers de IA a citar la información correcta.
- **Bio corta reutilizable**:
  “Yeison Stiven Romero Salinas (Zyrdev) es desarrollador de software junior en Tunja, Colombia. Trabaja Android con Kotlin, backend Java/Spring Boot y servidores Linux. Portafolio: https://zyrdev.netlify.app/”

## Paso 6 — Dominio propio (recomendado)

`zyrdev.netlify.app` sirve para empezar, pero un dominio propio mejora la marca y evita el caché viejo del subdominio.

Opciones: `zyrdev.com`, `zyrdev.dev` o `zyrdev.co`.

Si se compra:

1. Apuntarlo a Netlify.
2. Actualizar `canonical`, `og:url`, sitemap y JSON-LD.
3. Redirigir `zyrdev.netlify.app` al dominio nuevo con 301.
4. Actualizar LinkedIn, GitHub y todos los perfiles.
5. Volver a enviar el sitemap en Search Console y Bing.

## Cronograma realista

| Plazo | Qué esperar |
|---|---|
| 0–3 días | Deploy, sitemap enviado, indexación solicitada. |
| 3–14 días | Google rastrea y empieza a mostrar la página para “Zyrdev” o el nombre completo. |
| 2–6 semanas | La marca empieza a estabilizarse; los perfiles y backlinks empiezan a contar. |
| 2–3 meses | Mejor posición para búsquedas locales y de stack, si hay contenido y enlaces. |

No se puede garantizar el primer puesto. Lo que sí se puede garantizar es que la página sea rastreable, esté bien descrita y tenga señales coherentes.

## Verificación técnica

En el navegador, sobre el dominio publicado:

```js
document.title
document.querySelector('link[rel="canonical"]')?.href
document.querySelector('script[type="application/ld+json"]')?.textContent.includes('Yeison Stiven Romero Salinas')
```

En Search Console:

- Página indexada.
- Sitemap leído sin errores.
- Sin acciones manuales.
- Core Web Vitals en verde.

## Lo que no hay que hacer

- No comprar enlaces ni seguidores.
- No crear perfiles falsos.
- No poner el nombre completo en textos ocultos o repetido sin contexto.
- No usar `noindex` en la página principal.
- No dejar el `robots.txt` bloqueando assets o el sitemap.
- No enviar el mismo contenido duplicado en varios dominios.
- No esperar resultados el mismo día del deploy.
