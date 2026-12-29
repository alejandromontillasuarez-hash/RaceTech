RACETECH — Sitio web (Propuesta 03 · Motion)

Sitio web one-page del artista Racetech (DJ — hardtrance / hardbounce / industrial). 
Medellín · Hamburgo. Activo desde 2018.

Qué incluye

- Página principal (index.html) — SPA estática, sin backend ni dependencias npm.
- Vídeo de portada (hero) autoplay, galería multimedia, sección de eventos, formulario de booking.
- Soporte multilenguaje EN / ES / DE (persistido en localStorage).

Cómo verlo en local

cd racetech-motion
python3 -m http.server 8000
# abrir http://localhost:8000

No abrir con file:// (los recursos relativos y los embeds externos fallan).

Cómo desplegarlo

Sirve cualquier hosting estático: Vercel, Netlify, GitHub Pages, Cloudflare Pages, S3+CloudFront, o un servidor tradicional (Nginx/Apache).

Requisitos del servidor:

1. HTTPS obligatorio.
2. HTTP Range Requests (Accept-Ranges: bytes) — crítico para que el vídeo de portada haga streaming progresivo. Nginx y S3/CloudFront lo soportan por defecto; en Apache activarlo explícitamente.
3. MIME types correctos para .webp, .mp4 y .mp3.

Estructura

racetech-motion/
├── index.html
└── assets/
    ├── css/style.css
    ├── js/  (app, media, event-loader, form-validation, scroll-motion)
    ├── images/  (galería, miniaturas, logotipos)
    ├── fonts/
    ├── audio/   (ambiente)
    └── video/   (hero + montaje de galería)

Notas

- El formulario de booking abre el cliente de correo del visitante (mailto:). Para envío directo desde el servidor, conectar un backend (Formspree / Netlify Forms / SMTP).
