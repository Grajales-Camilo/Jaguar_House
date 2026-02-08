# Jaguar House Studio - Digital Temple

Experiencia web inmersiva para una industria de software inspirada en el álbum *Chaco* (1995). Rediseño completo ("Total Overhaul") enfocado en narrativa visual, misticismo digital y HAI (Human-Centered AI).

## 🌑 Concepto: "El Despertar del Jaguar"

Este no es un sitio corporativo estándar. Es un viaje iniciático.
La interfaz actúa como un portal donde el usuario atraviesa fases:
1. **La Jaula** (Estructuras rígidas, complejidad)
2. **El Despertar** (Animación de entrada, conciencia)
3. **El Túnel Dorado** (Transformación, iluminación)
4. **Alimento Espiritual** (Servicios que nutren)

## 🛠️ Tech Stack & Arquitectura

Aunque es un sitio estático (HTML/CSS/JS), utiliza librerías de alto rendimiento para lograr una experiencia "app-like".

- **GSAP (GreenSock):** Motor de animaciones para ScrollTrigger, Parallax y Timelines.
- **Lenis:** Smooth scrolling (desplazamiento suave) para una sensación premium.
- **CSS Avanzado:** Variables, Grid, Backdrop-Filters, Grain Overlays, Custom Cursors.

## 🎨 Dirección de Arte

- **Tipografía:** *Poppins* (Unified Round Sans). Grande, negrita, editorial.
- **Colores:**
  - `Deep Void Black` (#050505) - Fondo infinito.
  - `Spiritual Gold` (#fbbf24) - Acentos, halos.
  - `Cyber Teal` (#1dd4bf) - Energía, tecnología.
  - `Mystic Magenta` (#d946ef) - Alma, creatividad.
- **Textura:** Ruido analógico (Noise Overlay) para romper la frialdad digital.
- **Cursor:** Personalizado (magnético + seguidor).

## 🚀 Instalación y Uso

No requiere `npm install` (usa CDNs para facilidad de prueba inmediata).

### Ver Localmente
```powershell
# En la carpeta raíz
python -m http.server 5500
```
Visita: `http://localhost:5500/public/`

## 📂 Estructura de Archivos

```
/public
  ├── index.html       (Estructura semántica + CDNs)
  ├── styles.css       (Diseño visual avanzado)
  ├── script.js        (Lógica de animaciones GSAP + Lenis)
  └── images/
      └── JHS.png      (Totem/Logo)
```

---
**Jaguar House Studio** | *La jaula no existe más.*

