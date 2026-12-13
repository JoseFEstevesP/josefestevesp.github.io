# Portfolio de José Esteves - Desarrollador Full Stack

Este repositorio contiene el código fuente del portfolio personal de José Esteves, un desarrollador Full Stack con enfoque en tecnologías web frontend y backend.

## 📋 Descripción

Este portfolio es una aplicación web que muestra la información profesional de José Esteves, incluyendo sus proyectos, habilidades técnicas y herramientas que domina. La aplicación está construida utilizando componentes web personalizados (Web Components) y JavaScript vanilla, sin frameworks adicionales.

## 🚀 Características

- Diseño responsive adaptable a diferentes dispositivos
- Componentes web personalizados reutilizables
- Carga dinámica de datos desde archivos JSON
- Sección de información personal y contacto
- Visualización de proyectos con etiquetas de tecnologías
- Secciones de tecnologías y herramientas dominadas
- Soporte para modo oscuro (prefers-color-scheme)

## 🛠️ Tecnologías Utilizadas

- HTML5
- CSS (CSS nesting, color-mix, variables CSS)
- JavaScript (ES6+)
- Web Components
- Fetch API

## 📁 Estructura del Proyecto

```
.
├── README.md                # Documentación del proyecto
├── assets                   # Recursos estáticos
│   ├── css                  # Archivos de estilos CSS
│   ├── cv                   # Currículum en PDF
│   ├── icon                 # Iconos y favicon
│   └── img                  # Imágenes y perfil
├── components               # Componentes web personalizados
│   ├── info                 # Componente de información personal
│   ├── project              # Componente de proyectos
│   ├── technologyTools      # Componente de tecnologías y herramientas
│   └── welcome              # Componente de bienvenida
├── data                     # Archivos de datos en formato JSON
│   ├── projects.json        # Información de proyectos
│   ├── technology.json      # Tecnologías dominadas
│   └── tools.json           # Herramientas utilizadas
├── index.html               # Página principal
└── main.js                  # Script principal de la aplicación
```

## 🔧 Instalación y Uso

1. Clona este repositorio:

   ```bash
   git clone https://github.com/JoseFEstevesP/josefestevesp.github.io.git
   cd josefestevesp.github.io
   ```

2. Abre el archivo `index.html` en tu navegador web preferido o utiliza un servidor local:

   ```bash
   # Si tienes Python instalado
   python -m http.server

   # Si tienes Node.js instalado
   pnpm dlx serve
   ```

3. Para realizar modificaciones:
   - Edita los archivos JSON en la carpeta `data` para actualizar proyectos, tecnologías o herramientas
   - Modifica los componentes en la carpeta `components` para cambiar la estructura o comportamiento
   - Actualiza los estilos en la carpeta `assets/css`

## 📄 Personalización

### Modificar Información Personal

Para cambiar la información personal, edita los atributos del componente `info-component` en el archivo `index.html`:

```html
<info-component
	email="tu-email@ejemplo.com"
	location="Tu Ubicación"
	github-url="https://github.com/tu-usuario"
	linkedIn-url="https://www.linkedin.com/in/tu-usuario"
	cv-path="./ruta/a/tu/cv.pdf"
	profile-image="./ruta/a/tu/imagen.jpg"
></info-component>
```

### Agregar Nuevos Proyectos

Para añadir nuevos proyectos, edita el archivo `data/projects.json` siguiendo la estructura existente:

```json
{
	"title": "Nombre del Proyecto",
	"description": "Descripción del proyecto",
	"image": "./ruta/a/la/imagen.png",
	"tags": ["Tecnología1", "Tecnología2"],
	"link": "https://enlace-al-proyecto.com" // Opcional
}
```

### Agregar Nuevas Tecnologías o Herramientas

Para añadir nuevas tecnologías o herramientas, edita los archivos `data/technology.json` o `data/tools.json` respectivamente:

```json
{
	"name": "Nombre de la Tecnología",
	"icon": "nombre-del-icono"
}
```

## 💼 Proyectos Destacados

| Proyecto | Descripción | Stack | Enlace |
|----------|-------------|-------|--------|
| financeVZ | App Android de finanzas personales con Rust, Dioxus y SQLite | Rust, Dioxus, SQLite, Android | [GitHub](https://github.com/JoseFEstevesP/financeVZ) |
| Inventory System | Sistema de inventario, ventas y compras | NestJS, TypeScript, PostgreSQL, React | [GitHub](https://github.com/JoseFEstevesP/inventorySystem) |
| Workshop Management | Gestión de taller mecánico: citas, órdenes, facturación | React, TypeScript, TanStack Query, Zustand | [GitHub](https://github.com/JoseFEstevesP/workshopManagement) |
| Farmapatria | Entrega de medicamentos a pacientes | React, TypeScript, NestJS, PostgreSQL | |
| Balanceador de carga | Gestión de balanceador de carga de servidor | Docker, Nginx, Shell | [GitHub](https://github.com/JoseFEstevesP/web-balancer) |
| Generador de pack de iconos | Generador de packs de iconos a partir de SVG | JavaScript, NodeJS | [GitHub](https://github.com/JoseFEstevesP/generate-pack-svg-icons) |

## 👤 Contacto

- **Nombre**: José Esteves
- **Email**: joseesteves199930@gmail.com
- **GitHub**: [https://github.com/josefestevesp](https://github.com/josefestevesp)
- **LinkedIn**: [https://www.linkedin.com/in/joseFEstevesP](https://www.linkedin.com/in/joseFEstevesP)
- **Ubicación**: Caracas, Venezuela

## 📝 Licencia

Este proyecto está disponible como código abierto bajo los términos de la licencia MIT.