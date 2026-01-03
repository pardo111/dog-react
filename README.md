# Dog & Pokémon React App

Proyecto frontend desarrollado con **React + Vite**, que consume APIs públicas para mostrar información de **perros y Pokémon**, con navegación por rutas y manejo de estado moderno.

---

## 🚀 Requisitos previos

* Node.js **v18 o superior**
* npm (incluido con Node)

---

## 📦 Instalación

1. Clona el repositorio:

```bash
git clone 
cd dog-react
```

2. Instala las dependencias:

```bash
npm install
```

---

## ▶️ Ejecutar el proyecto

Levanta el servidor de desarrollo con:

```bash
npm run dev
```

En consola se mostrará una URL similar a:

```
http://localhost:5173/
```

👉 **Solo haz click en esa ruta** o ábrela en el navegador para acceder a **todo el trabajo**.

---

## 🔊 Importante (audio)

⚠️ **Asegúrate de tener el volumen de tu dispositivo encendido**, ya que la aplicación reproduce sonidos en ciertas interacciones.

---

## notas

* ❌ **NO** se utilizó un archivo genérico `useFetch.js`
* ✅ Se implementaron **hooks personalizados** para separar responsabilidades:

  * `usePokemon`
  * `useBreeds`

Esto permite:

* Mejor organización del código
* Reutilización de lógica
* Mayor control sobre estados, efectos y peticiones

---

## 🧰 Dependencias principales

### Producción

* **React 19** – Librería principal
* **React Router DOM** – Navegación por rutas
* **Axios** – Peticiones HTTP
* **Zustand** – Manejo de estado global
* **TailwindCSS** – Estilos utilitarios
* **SweetAlert2** – Alertas visuales
* **AOS** – Animaciones on scroll
* **FontAwesome** – Iconos

---
## 🧠 Decisiones técnicas

* Se optó por **Zustand** para el manejo del estado global (por ejemplo, Pokémon capturados).
* Manejar estado global **desde cero con hooks y props** tiende a volverse complejo y poco mantenible conforme crece la aplicación.
* Usar `useContext` para este caso resulta **casi equivalente en complejidad**, ya que también provoca re-renders globales y mayor acoplamiento.
* **Zustand** ofrece una solución más limpia, simple y escalable:

  * No requiere providers anidados
  * Permite seleccionar solo el estado necesario (menos renders)
  * Integración sencilla con `localStorage`
---
## nota final
    * si se uso ia para crear el readme porque como lo planteo es bastante plano...