# TUP Roadmap

Aplicación web para visualizar y gestionar el progreso académico de la TUP de la UTN.

## Características

- Visualización de todas las materias del plan de estudios.
- Seguimiento de materias cursadas y aprobadas.
- Desbloqueo de materias según correlatividades.
- Cálculo del progreso general de la carrera.
- Indicadores visuales de materias:
  - Bloqueadas.
  - Disponibles para cursar.
  - Cursadas.
  - Aprobadas.
- Persistencia de datos en el navegador (localStorage).

## Tecnologías

- React
- JavaScript
- CSS
- Tailwind
- Driver.js
- DaisyUI
- HeroIcons

## Estados de una materia

| Estado | Descripción |
|----------|----------|
| Bloqueada | No cumple las correlatividades necesarias |
| Disponible | Puede cursarse |
| Cursada | Fue cursada pero aún no está aprobada |
| Aprobada | Materia aprobada |

## Correlatividades

La aplicación soporta dos tipos de requisitos:

- **Cursada**: requiere haber cursado una materia.
- **Aprobada**: requiere haber aprobado una materia.

Ejemplo:

```js
{
  id: 9,
  name: "Programación III",
  requirements: [
    { id: 5, type: "taken" },
    { id: 7, type: "taken" },
    { id: 1, type: "passed" }
  ]
}
```

## Objetivo

Facilitar el seguimiento del avance académico y ayudar a planificar la cursada de futuras materias mediante una visualización clara de las correlatividades y el progreso de la carrera.

## Contacto

¿Encontraste un error, tienes una sugerencia o quieres colaborar en el proyecto? Puedes contactarme a través de cualquiera de los siguientes medios:

- 📧 Email: <luisgonz.dev@gmail.com>
- 💼 LinkedIn: <https://linkedin.com/in/luisgonzr>
- 🐙 GitHub: <https://github.com/luisgonzr>
- 🌐 Portfolio: <https://luisgonzdev.online>

Las sugerencias, reportes de errores y contribuciones son siempre bienvenidas.