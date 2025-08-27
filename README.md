# WeatherApp - Aplicación de Clima

Una aplicación moderna de consulta de clima construida con React, TypeScript, Vite y Tailwind CSS. Obtén información meteorológica actualizada de cualquier ciudad del mundo.

## Características

- Búsqueda de clima por nombre de ciudad
- Información detallada del clima actual
- Tests unitarios con Vitest y Testing Library

## 🛠️ Tecnologías Utilizadas

- **Frontend Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + shadcn/ui
- **Testing**: Vitest + Testing Library
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Environment Variables**: Vite env variables

## 📦 Instalación y Ejecución

### Prerrequisitos

- Node.js 16+
- npm

### Pasos para instalar

1. **Clonar el repositorio**

   ```bash
   git clone https://github.com/gmmdevelopers/vite-weather-api.git
   cd vite-weather-api
   ```

2. **Instalar dependencias**

   ```bash
   npm install
   ```

3. **Configurar variables de entorno**

   ```bash
   cp .env.example .env.local
   # Editar el archivo .env.local con la api key proporcionada
   VITE_WEATHER_API_KEY=api_key_de_weatherapi
   ```

4. **Ejecutar en modo desarrollo**

   ```bash
   npm run dev
   ```

5. **Abrir en el navegador**
   http://localhost:5173

6. **Abrir en el navegador**

### Otros comandos disponibles

```bash
bash
# Build para producción
npm run build

# Preview del build de producción
npm run preview

# Ejecutar tests
npm run test

# Ejecutar tests en modo watch
npm run test:watch

# Generar reporte de cobertura
npm run test:coverage

# Linting
npm run lint

# Formateo de código
npm run format
```

### Decisiones Técnicas

1. **Framework y Herramientas**
   React + TypeScript: Para type safety y mejor experiencia de desarrollo
   Vite: Para desarrollo rápido y hot reload
   Tailwind CSS: Para estilos utilitarios y diseño consistente
   shadcn/ui: Para componentes accesibles y modernos

2. **Gestión de Estado**
   React Hooks: UseState, useEffect y custom hooks para gestión simple de estado

3. **Arquitectura**
   Componentes modulares: Separación clara de responsabilidades
   Custom hooks: Lógica reutilizable separada de UI

4. **Testing**
   Vitest: Más rápido que Jest y mejor integración con Vite
   Testing Library: Para tests centrados en el usuario
   Mocks: Para simular responses de API

5. **API**
   WeatherAPI.com: Por su amplia cobertura y datos completos
   Axios: Para peticiones http a la api de weather

### Ejemplos de Uso

**Búsqueda básica por ciudad**

```typescript
// El hook useWeather proporciona la funcionalidad completa
const { weatherData, loading, error, searchByCity } = useWeather();

// Buscar clima por ciudad
searchByCity("Santiago");
```

### Integración en componentes

```typescript
  const WeatherDashboard = () => {
  const { loading, searchByCity } = useWeather();

  return (
    <SearchForm handleSubmit={searchByCity} loading={loading} />
  );
}
```

### Ejemplo de test

```typescript
// Test para el hook useWeather
it("debería buscar datos del clima correctamente", async () => {
  const { result } = renderHook(() => useWeather());

  await act(async () => {
    await result.current.searchByCity("Madrid");
  });

  expect(result.current.weatherData?.location.name).toBe("Madrid");
});
```
