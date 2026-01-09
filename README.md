# Gestor de Proyectos

Aplicación web para la gestión de proyectos y tareas construida con Angular 17 y Supabase.

## 📋 Descripción

Sistema de gestión de proyectos que permite a los usuarios crear, organizar y dar seguimiento a proyectos y tareas. La aplicación cuenta con autenticación de usuarios, gestión de cuentas y una interfaz moderna construida con Tailwind CSS y Flowbite.

## 🚀 Características

- ✅ Autenticación de usuarios (login/registro)
- 📁 Gestión de proyectos
- ✔️ Gestión de tareas
- 👤 Administración de cuenta de usuario
- 🎨 Interfaz moderna y responsiva con Tailwind CSS
- 🔒 Guards de autenticación para rutas protegidas
- 📱 Notificaciones con SweetAlert2

## 🛠️ Tecnologías

- **Frontend:** Angular 17
- **Backend:** Supabase
- **Estilos:** Tailwind CSS + Flowbite
- **UI Components:** SweetAlert2
- **Utilidades:** date-fns, RxJS

## 📦 Instalación

1. Clonar el repositorio
```bash
git clone <url-del-repositorio>
cd "Gestor Proyectos"
```

2. Instalar dependencias
```bash
npm install
```

3. Configurar variables de entorno
   - Crear el archivo de configuración en `src/environments/`
   - Configurar las credenciales de Supabase en `environment.ts` y `environment.development.ts`

4. Ejecutar el proyecto
```bash
npm start
# o
ng serve -o
```

La aplicación estará disponible en `http://localhost:4200/`

## 🏗️ Estructura del Proyecto

```
src/app/
├── account/         # Módulo de gestión de cuenta
├── auth/            # Módulo de autenticación
├── components/      # Componentes compartidos
├── modal/           # Servicio de modales
├── projects/        # Módulo de proyectos
├── shared/          # Recursos compartidos (guards, servicios)
├── tasks/           # Módulo de tareas
└── environments/    # Configuración de entornos
```

## 🔧 Scripts Disponibles

- `npm start` - Inicia el servidor de desarrollo
- `npm run build` - Compila el proyecto para producción
- `npm test` - Ejecuta las pruebas unitarias
- `npm run watch` - Compila en modo watch

## 🧪 Testing

```bash
npm test
```

Ejecuta las pruebas unitarias usando Karma y Jasmine.

## 📝 Arquitectura

El proyecto sigue una arquitectura modular con separación de responsabilidades:

- **Features:** Componentes de funcionalidades específicas
- **Data Access:** Servicios para acceso a datos
- **Interfaces:** Modelos y tipos TypeScript
- **Guards:** Protección de rutas

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto fue creado como parte del curso de Gestión de Proyectos I.

## 👥 Autores

Proyecto desarrollado para la asignatura de Gestión de Proyectos I - 5to Semestre.

---

Generado con [Angular CLI](https://github.com/angular/angular-cli) version 17.0.5
