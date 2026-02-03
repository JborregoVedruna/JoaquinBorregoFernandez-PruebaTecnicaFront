# Loans Manager Frontend

Este proyecto es la interfaz de usuario para la gestión de solicitudes de préstamos, construida con React 19 y Vite, siguiendo principios de arquitectura hexagonal limpia y un diseño corporativo premium.

## ✨ Características Principales

- 🏗️ **Arquitectura Hexagonal**: Desacoplamiento total entre la lógica de negocio, los casos de uso y la infraestructura (componentes de UI y adaptadores de API).
- 🎨 **Diseño Corporativo Premium**: Interfaz moderna inspirada en la estética de CaixaBank, utilizando **Tailwind CSS 4** para un sistema de diseño consistente.
- ⚡ **Alto Rendimiento**: Construido con **Vite** para un desarrollo ultra-rápido y optimización de assets.
- � **Seguridad Integrada**: Gestión de autenticación mediante un contexto de React con persistencia de tokens persistentes (Tokens de Acceso).
- 📝 **Validación Robusta**: Formularios gestionados con **React Hook Form**, espejando exactamente las reglas de validación del backend.
- 🧭 **Navegación Fluida**: Enrutamiento optimizado con **React Router 7**, permitiendo una SPA (Single Page Application) rápida y segura.
- 🛠️ **Tipado Estricto**: Uso de **TypeScript** para garantizar la integridad de los datos en todas las capas de la aplicación.
- 🔄 **Consumo de API**: Integración con el backend mediante adaptadores especializados (Axios) y patrones de repositorio.

## 🚀 Instrucciones para Ejecutar el Proyecto

### Requisitos Previos

- **Node.js**: 18.x o superior.
- **npm**: 9.x o superior.

### Ejecución Local

1.  **Clonar el repositorio** y situarse en la raíz del proyecto.
2.  **Instalar dependencias**:
    ```bash
    npm install
    ```
3.  **Ejecutar en modo desarrollo**:
    ```bash
    npm run dev
    ```
4.  **Acceder a la aplicación**:
    Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

### Construcción para Producción

1.  **Generar el bundle**:
    ```bash
    npm run build
    ```
2.  **Previsualizar el build**:
    ```bash
    npm run preview
    ```

---

## 🏗️ Arquitectura y Decisiones Técnicas

El frontend ha sido diseñado bajo una estructura "Clean" o "Hexagonal" adaptada al ecosistema React:

### 1. Arquitectura Hexagonal (Ports & Adapters)

Se ha separado la aplicación en tres capas fundamentales para asegurar que la lógica de negocio no dependa de la tecnología de visualización:

- **Domain**: Contiene los modelos (`UserModel`, `LoanApplicationModel`) y definiciones de tipos fundamentales. Es el núcleo puro de la aplicación.
- **Application**: Orquesta los casos de uso. Aunque en el frontend es más delgada, aquí residen los conversores de datos y la lógica de transformación entre modelos de dominio y DTOs de API.
- **Infrastructure**: La implementación técnica:
  - **Adapters**: Clases especializadas para el consumo de la API (`ApiRequestAdapter`).
  - **UI**: Componentes de React, páginas y contextos (`AuthContext`).
  - **CSS**: Sistema de diseño con Tailwind.

### 2. Gestión de Estado y Contexto

Para evitar el "prop-drilling", se utiliza el **Context API** de React:

- **AuthContext**: Gestiona el estado de autenticación de forma global, proveyendo la información del usuario y los métodos de login/logout a cualquier componente.

### 3. Formularios y Validaciones (React Hook Form)

Se ha priorizado una excelente experiencia de usuario (UX) mediante validaciones en tiempo real:

- **Espejo del Backend**: Las reglas de negocio (longitud de usuario, complejidad de contraseña, formato de DNI, límites de préstamos) están implementadas en el cliente para evitar peticiones innecesarias y dar feedback instantáneo.
- **Validaciones Avanzadas**: Uso de regex para asegurar la complejidad de las contraseñas y validadores personalizados para el formato de importes.

### 4. Sistema de Diseño (Tailwind CSS 4)

Se ha implementado una estética corporativa que prioriza:

- **Legibilidad**: Uso de tipografías modernas y espaciados generosos.
- **Visual WOW**: Diseños inmersivos en las pantallas de acceso y layouts expansivos (`max-w-[1600px]`) en los paneles de gestión para aprovechar monitores modernos.
- **Feedback Visual**: Estados de carga, mensajes de error estilizados y transiciones suaves.

### 5. Calidad y Tipado

- **TypeScript**: Define contratos claros para las respuestas de la API, reduciendo errores en tiempo de ejecución.
- **ESLint**: Configuración para mantener un estilo de código limpio y detectar patrones problemáticos de React.

---

## 📅 Estructura del Proyecto

```text
src/
├── domain/            # Modelos e interfaces de negocio
├── application/       # Conversores y lógica de aplicación
├── infrastructure/    # Implementaciones técnicas
│   ├── adapters/      # Clientes API y DTOs
│   └── ui/            # React (Components, Pages, Context, Hooks)
├── assets/            # Recursos estáticos
└── main.tsx           # Punto de entrada
```

---

## 📈 Mejoras y Extensiones Futuras

- **Manejo de Caché con React Query**: Implementar @tanstack/react-query para una gestión más avanzada de la caché de la API y estados de sincronización.
- **Testing Unitario y E2E**: Integrar Vitest para lógica de dominio y conversores, y Playwright para flujos críticos de usuario (Login -> Solicitud de Préstamo).
- **Internacionalización (i18n)**: Implementar `react-i18next` para dar soporte a múltiples idiomas.
- **PWA (Progressive Web App)**: Permitir la instalación de la aplicación y el acceso offline básico.
- **Modo Oscuro Adaptativo**: Soporte completo para temas claros y oscuros basado en la preferencia del sistema.
