# Práctica de Angular: Galería y Autenticación Reactiva

Este proyecto es una aplicación desarrollada con **Angular 21** que demuestra la implementación de componentes reactivos, manipulación avanzada del DOM mediante directivas y gestión de flujos de datos asíncronos con **RxJS**.

## 🚀 Hitos del Proyecto

### 1. Gestión de Estado y RxJS (Autenticación)

Uno de los puntos clave ha sido la transformación del servicio de autenticación para simular un comportamiento de red real:

- **Flujo Asíncrono:** Uso del operador `of()` para crear observables y `delay(2000)` para simular latencia de servidor.
- **Efectos Secundarios:** Implementación del operador `tap()` para persistir el estado de la sesión en el `localStorage` sin interferir en la emisión del dato principal.
- **Gestión de la UI:** El componente de Login utiliza el bloque `complete` de la suscripción para ocultar el indicador de carga (`mat-spinner`), asegurando que la interfaz se libere independientemente del resultado del login.

### 2. Directivas Personalizadas y Manipulación del DOM

Se ha desarrollado la directiva `appRotate` para gestionar la rotación de elementos:

- **Lógica Diferenciada:** La directiva detecta el tipo de etiqueta (tagName) para aplicar rotaciones horarias (imágenes) o antihorarias (títulos).
- **Seguridad:** Uso de `Renderer2` para modificar estilos, siguiendo las buenas prácticas de Angular para evitar el acceso directo al DOM.

### 3. Pipes y Transformación de Datos

- **Filtros Personalizados:** Creación de pipes para formatear metadatos de las fotos y gestionar la información de paginación.
- **Paginación de Miniaturas:** Lógica de "slicing" para mostrar grupos de 3 imágenes, mejorando la experiencia de usuario en galerías extensas.

### 4. Experiencia de Usuario y Accesibilidad (UX/A11y)

- **Feedback Visual:** Implementación de un estado `isLoading` que deshabilita acciones y muestra retroalimentación visual durante procesos asíncronos.
- **Estándares de Seguridad:** Inclusión de atributos `autocomplete` ("username" y "current-password") y etiquetas `mat-label` para cumplir con las recomendaciones de accesibilidad de Chromium.

## 🛠️ Tecnologías Utilizadas

- **Angular Material:** Para componentes de interfaz (Cards, Buttons, Spinners, Icons).
- **SCSS:** Estilos modulares y variables para una interfaz limpia y centrada.
- **TypeScript:** Tipado estricto para modelos de datos (Interfaces de Fotos y Credenciales).

## 📦 Instalación y Ejecución

1. Ejecutar `npm install` para instalar las dependencias.
2. Ejecutar `ng serve` para iniciar el servidor de desarrollo.
3. Acceder a `http://localhost:4200`.

_Credenciales de prueba:_

- **Usuario:** `admin`
- **Contraseña:** `1234`
