# ATLAS — Explora el mundo

Aplicación web editorial e interactiva en español para explorar países, culturas, datos demográficos y curiosidades geográficas verificables del planeta.

## Características principales

- **Hero con video aéreo panorámico y diseño editorial luminoso:** interfaz en modo claro con paleta en blanco, azul oceánico (`#0B5574`) y verde esmeralda (`#0B7A5E`), tipografía `Newsreader` + `Plus Jakarta Sans`, video panorámico de paisaje con control accesible de pausa/reproducción y fotografía real de destinos.
- **Indicadores globales dinámicos:** cálculo automático del total de países o territorios disponibles, continentes representados y población mundial estimada a partir del catálogo cargado.
- **Explorador de países en tiempo real:** tarjetas con bandera, continente, código ISO, nombre en español, capital y población formateada.
- **Búsqueda instantánea ampliada y filtros combinables:** búsqueda por país, capital, idioma o moneda sin sensibilidad a tildes, filtro por continente con conteo por región, favoritos locales (`Guardados`), ordenamiento alfabético, por población o superficie (`km²`), sincronización por URL y paginación progresiva.
- **Visor modal accesible (`<dialog>`):** muestra bandera en alta resolución, capital, población con densidad estimada, superficie en `km²`, idiomas, monedas, ubicación geográfica con retícula global SVG, husos horarios, fronteras navegables con botón de retroceso y enlace directo a OpenStreetMap.
- **Comparador geográfico de países:** compara dos territorios lado a lado en población, superficie, densidad, capital, idiomas, monedas y husos horarios.
- **Descubrimiento aleatorio:** botones dedicados en el hero, en el explorador y dentro del visor modal para descubrir países al azar.
- **Curiosidades geográficas y culturales verificables:** hechos documentados con enlace directo a la ficha del país correspondiente.
- **Resiliencia sin conexión y accesibilidad:** estados explícitos de carga, error, resultados vacíos y catálogo local completo de respaldo (`250` países y territorios en `js/data.js`) si la API remota no responde.

## Stack tecnológico

- **HTML5 semántico** (`header`, `nav`, `main`, `section`, `article`, `dialog`, `footer`).
- **CSS3 nativo** con variables de diseño, CSS Grid, Flexbox, `clamp()` y respeto a `prefers-reduced-motion`.
- **JavaScript Vanilla (ES6+)** modularizado sin frameworks, sin TypeScript, sin backend y sin proceso de compilación.
- **Datos de países e iconos:**
  - [Countries.dev / ApiCountries](https://countries.dev/) (dataset abierto compatible con REST Countries, sin API key).
  - [REST Countries Flag CDN](https://restcountries.com/) (`flags.restcountries.com`, servicio gratuito sin API key).
  - [Lucide Icons](https://lucide.dev/) v1.85.0 (SVG locales en `assets/icons/`).

## Estructura del proyecto

```text
ATLAS/
├── index.html
├── favicon.svg
├── README.md
├── .gitignore
├── css/
│   └── styles.css
├── js/
│   ├── data.js
│   ├── api.js
│   └── app.js
└── assets/
    ├── icons/
    └── images/
```

## Vista previa local

No requiere compilación ni instalación de dependencias. Puedes servir la carpeta raíz con cualquier servidor HTTP estático:

```bash
# Opción 1: Python
python -m http.server 8080

# Opción 2: Node.js
npx serve .
```

Luego abre `http://localhost:8080` en tu navegador.

## Publicación en GitHub y despliegue en Azure Static Web Apps

1. Inicializa o sube este repositorio a GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: lanzamiento inicial de ATLAS"
   git branch -M main
   git remote add origin https://github.com/<tu-usuario>/atlas.git
   git push -u origin main
   ```
2. En **Azure Portal**, crea un recurso **Static Web App**:
   - Conecta tu repositorio de GitHub y selecciona la rama `main`.
   - En **Build Presets**, selecciona **Custom**.
   - **App location:** `/`
   - **Api location:** *(dejar vacío)*
   - **Output location:** *(dejar vacío o `/`)*

Azure Static Web Apps desplegará directamente `index.html` y los recursos estáticos sin pasos de compilación adicionales.

## Atribución de fuentes

- **Datos geográficos:** [Countries.dev / ApiCountries](https://countries.dev/) y localización automática mediante `Intl.DisplayNames` en español.
- **Banderas:** [REST Countries Flag CDN](https://flags.restcountries.com/) con respaldo automático en FlagCDN.
- **Iconografía:** [Lucide Icons](https://lucide.dev/) bajo licencia ISC.
- **Medios reales (Wikimedia Commons):**
  - Video aéreo de los Acantilados de Moher (Irlanda): Wiebe de Jager (`CC BY-SA 4.0`).
  - Bora Bora (Polinesia Francesa): The TerraMar Project (`CC BY 2.0`).
  - Volcán Chimborazo (Ecuador): Bernard Gagnon (`CC BY-SA 3.0`).
  - Lago Titicaca (Perú): Diego Delso (`CC BY-SA 4.0`).
  - Lago Moraine (Canadá): Christoph Strässler (`CC BY-SA 4.0`).
  - Tarawa Sur (Kiribati): Gobierno de Kiribati (`CC BY 3.0`).
  - Reinebringen / Lofoten (Noruega): Siegfried Rabanser (`CC BY-SA 2.0`).
