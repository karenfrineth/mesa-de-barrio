# Mesa de barrio

Recetario de café y cacao inspirado en la cocina salvadoreña. Puedes explorar seis recetas, filtrar por ingrediente y tiempo disponible y guardar tus favoritas en un cuaderno personal.

**[Abrir la aplicación](https://mesa-de-barrio-sv.taupechub2.chatgpt.site)**

## Ejecutar localmente

Con Node.js 22.12 o superior y npm, ejecuta desde la raíz:

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Abre http://localhost:3000 . La configuración opcional SITE_NAME define el título de la pestaña al compilar. El catálogo y el cuaderno funcionan sin credenciales. El archivo .env.local está excluido de Git.

## Uso y arquitectura

| Ruta | Qué se puede hacer |
|---|---|
| / | Abrir el recetario desde la portada. |
| /recetas/ | Buscar por nombre o ingrediente y limitar los minutos de preparación. |
| /recetas/[slug]/ | Leer porciones, ingredientes y pasos, y guardar o quitar una receta. |
| /cuaderno/ | Consultar y quitar las recetas guardadas en el mismo navegador. |
| /api/recetas.json | Obtener el catálogo JSON generado por el Route Handler GET. |

Las páginas y fichas se generan mediante Server Components de App Router. El explorador consume el endpoint interno con fetch y gestiona la espera, el fallo y el reintento. Los Client Components usan useEffect y useState para filtros y persistencia. El cuaderno utiliza localStorage por navegador y origen. La aplicación incluye ruta 404, loading.tsx y error.tsx.

## Validación y publicación

Ejecuta npm run build y npm run check. La compilación exporta las páginas y la respuesta de la API a out/. Para alojar en Vercel importa el repositorio, conserva Next.js como framework y ejecuta npm run build. Un alojamiento estático también puede servir out/ si respeta los directorios con index.html y los archivos bajo /_next/. Una edición del catálogo requiere una nueva compilación.

[Proceso de Vibe Coding](VIBE_CODING.md) · [Créditos fotográficos](CREDITOS.md)
