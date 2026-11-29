# Marca Perú

Catálogo de compra desarrollado con Vue 3, Pinia y Vuetify 3. Permite explorar categorías y productos, buscar y filtrar el catálogo, revisar detalles, gestionar tallas y cantidades, y mantener un carrito persistente en el navegador.

## Tecnologías

- Vue 3
- Vue Router
- Pinia
- Vuetify 3
- Axios
- Vitest y Vue Test Utils
- ESLint y Prettier
- GitHub Actions
- GitHub Pages

## Funcionalidades

- Catálogo de productos y categorías.
- Búsqueda desde la cabecera.
- Filtros por nombre y rango de precio.
- Ordenamiento por nombre y precio.
- Detalle de producto con selección de talla y cantidad.
- Carrito persistente en `localStorage`.
- Validación de cantidades entre 1 y 10.
- Estados de carga, error y reintento.
- Diseño responsive y soporte de tema claro/oscuro.
- Etiquetas y textos alternativos orientados a accesibilidad.
- Carga diferida de rutas e imágenes.

## Arquitectura

```text
src/
├── components/   # Componentes compartidos
├── composables/  # Estado y lógica reutilizable
├── plugins/      # Configuración de Vuetify
├── router/       # Rutas de la aplicación
├── services/     # Acceso HTTP y utilidades de API
├── stores/       # Estado global con Pinia
├── utils/        # Filtros y persistencia
└── views/        # Páginas de la aplicación

tests/            # Pruebas unitarias e integración ligera
```

El proyecto consume la API publicada por [Jose Tello](https://josetello.com/cart) en `https://josetello.com/cart`.

## Requisitos

- Node.js 22
- Yarn 1.22

## Instalación

```bash
yarn install
```

## Desarrollo

```bash
yarn serve
```

La aplicación estará disponible en `http://localhost:8080` por defecto.

## Comandos disponibles

```bash
yarn lint          # Ejecuta ESLint
yarn format        # Formatea los archivos
yarn format:check  # Comprueba el formato
yarn validate      # Ejecuta lint y formato
yarn test          # Ejecuta las pruebas
yarn test:watch    # Ejecuta pruebas en modo observación
yarn test:coverage # Ejecuta pruebas con cobertura
yarn build         # Genera el build de producción
```

## Calidad

GitHub Actions valida cada pull request ejecutando:

1. Instalación reproducible con `yarn install --frozen-lockfile`.
2. Validación de formato y lint.
3. Pruebas automatizadas.
4. Build de producción.

La rama `master` contiene el código desplegable. Los cambios deben desarrollarse en ramas `feature/*` y fusionarse mediante pull requests.

## Convenciones

- Commits: Conventional Commits.
- Ramas: `feature/<descriptive-name>` en inglés.
- Formato: Prettier.
- Estado global: Pinia.
- Pruebas: Vitest y Vue Test Utils.

## Decisiones técnicas

- **Pinia reemplaza Vuex:** ofrece un API más simple, tipado compatible con el ecosistema moderno y separación clara de stores.
- **Carga diferida de rutas:** reduce el bundle inicial y divide la aplicación por páginas.
- **Composable `useAsyncData`:** centraliza carga, errores y reintentos sin duplicar lógica.
- **Persistencia local segura:** el carrito se restaura y normaliza antes de usarse.
- **Validación del negocio:** cantidades y productos almacenados se validan antes de afectar totales o UI.
- **Filtros locales:** permiten refinar resultados sin solicitar el API nuevamente.

## Retos y mejoras futuras

- Incorporar autenticación real y pedidos persistidos en backend.
- Agregar un panel administrativo para productos y categorías.
- Reducir el bundle global de Vuetify mediante imports selectivos.
- Incorporar paginación desde la API.
- Añadir pruebas de componentes y accesibilidad automatizada.

## API

Endpoints utilizados:

- `products.php`
- `categories.php`
- `slider.php`

No se requieren variables de entorno para el flujo actual. La URL base está centralizada en `src/services/apiService.js`.

## Créditos

Proyecto creado a partir del catálogo de [Jose Tello](https://github.com/JoseTelloSolis). El proyecto evolucionó desde Vue 2 hacia Vue 3, Pinia y Vuetify 3.
