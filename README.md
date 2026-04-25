# Cantaloupe - RRHH SaaS App

Aplicación SaaS de Recursos Humanos enfocada en la toma de decisiones basada en datos. Construida con React, Vite, Tailwind CSS y Lucide Icons.

## Características

- **Dashboard de Control**: KPIs clave (Rotación, Clima, Desempeño).
- **Gestión de Empleados**: Perfil detallado con línea de tiempo (Reclutamiento, Evaluaciones, Vacaciones), niveles de riesgo y áreas de mejora.
- **Reclutamiento**: Pipeline estilo Kanban para seguimiento de candidatos con IA.
- **Clima Organizacional**: Métricas detalladas por departamento.
- **Gestión de Ausencias**: Calendario y solicitudes de vacaciones/incapacidades.

## Requisitos Previos

- [Node.js](https://nodejs.org/) (v18 o superior recomendado)
- [npm](https://www.npmjs.com/) o [yarn](https://yarnpkg.com/)

## Configuración Local

Sigue estos pasos para ejecutar el proyecto en tu máquina (Visual Studio Code):

1. **Clonar o Descargar**: Descarga el código fuente de AI Studio.
2. **Instalar dependencias del frontend**:
   ```bash
   npm install
   ```
3. **Configurar el backend Node.js**:
   - Copia `backend/.env.example` a `backend/.env`.
   - Ajusta los valores de MySQL si es necesario.
   - Dentro de `backend`, ejecuta:
     ```bash
     npm install
     ```
4. **Arrancar el backend**:
   ```bash
   cd backend
   npm run dev
   ```
5. **Arrancar el frontend**:
   ```bash
   cd ..
   npm run dev
   ```
   La aplicación estará disponible en `http://localhost:3000`.

## Estructura del Proyecto

- `src/components`: Componentes de la interfaz organizados por módulos.
- `src/data`: Datos simulados (Mock Data).
- `src/types.ts`: Definiciones de interfaces de TypeScript.
- `src/lib`: Utilidades y configuración de librerías.

## Scripts Disponibles

- `npm run dev`: Inicia el servidor de desarrollo.
- `npm run build`: Genera la versión de producción en la carpeta `dist`.
- `npm run preview`: Previsualiza la versión de producción localmente.
- `npm run lint`: Ejecuta el verificador de tipos de TypeScript.
