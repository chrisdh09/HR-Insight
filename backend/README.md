# HR Insight Backend

Este backend usa Node.js, Express y MySQL para exponer los mismos endpoints REST que usaba el backend Django.

## Pasos para correrlo

1. Copia `backend/.env.example` a `backend/.env`.
2. Ajusta los valores de MySQL si es necesario.
3. Instala dependencias desde `backend`:
   ```bash
   npm install
   ```
4. Ejecuta el servidor en modo desarrollo:
   ```bash
   npm run dev
   ```

## Endpoints disponibles

- `GET /api/dashboard/`
- `GET /api/employees/`
- `GET /api/climate-metrics/`
- `GET /api/absences/`
- `GET /health`

## Notas

- El frontend ya está configurado para apuntar por defecto a `http://127.0.0.1:8000`.
- Si quieres inicializar datos de ejemplo, deja `SEED_DB=true` en `backend/.env`.
