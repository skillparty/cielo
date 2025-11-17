# 📘 Guía del Módulo "Nosotros"

## 🎨 Resumen del Diseño Implementado

He renovado completamente la página "Nosotros" con animaciones modernas y un diseño impactante que mejora la experiencia del usuario mientras hace scroll.

### ✨ Características Principales

1. **Animaciones de Scroll** - Los elementos aparecen suavemente cuando entran en la vista
2. **Parallax Effects** - Efecto de profundidad en el hero
3. **Timeline Interactiva** - Historia visual con imágenes
4. **Cards Animadas** - Valores con imágenes de fondo y gradientes
5. **Galería de Equipo** - Fotos del equipo en acción
6. **Hover Effects** - Efectos sutiles al pasar el mouse
7. **Responsive Design** - Funciona perfectamente en todos los dispositivos

---

## 📂 Archivos Modificados/Creados

### Nuevos Archivos Creados

1. **`/src/hooks/useScrollAnimation.ts`**
   - Hook personalizado para detectar cuando elementos entran en la vista
   - Controla las animaciones de scroll
   - No requiere modificación

2. **`/public/images/about/README.md`**
   - Guía completa de organización de imágenes
   - Lista de todas las imágenes necesarias
   - Especificaciones de tamaño y formato

### Archivos Modificados

1. **`/src/components/about/AboutHero.tsx`**
   - Hero principal con imagen de fondo
   - Animación de parallax
   - Indicador de scroll animado

2. **`/src/components/about/OurStory.tsx`**
   - Timeline de la historia de la empresa
   - 3 hitos principales con imágenes
   - Animaciones de entrada lateral

3. **`/src/components/about/ValuesSection.tsx`**
   - 4 valores principales
   - Cards con imágenes de fondo y gradientes de color
   - Iconos animados

4. **`/src/components/about/TeamSection.tsx`**
   - Galería de 3 imágenes del equipo
   - Estadísticas animadas
   - Efectos hover en las imágenes

---

## 🖼️ Gestión de Imágenes

### Estructura de Carpetas a Crear

Crea esta estructura en `/public/images/about/`:

```
/public/images/about/
├── hero/
│   └── hero-background.jpg
├── story/
│   ├── historia-1.jpg
│   ├── historia-2.jpg
│   └── historia-3.jpg
├── values/
│   ├── calidad.jpg
│   ├── tradicion.jpg
│   ├── compromiso.jpg
│   └── excelencia.jpg
└── team/
    ├── team-1.jpg
    ├── team-2.jpg
    └── team-3.jpg
```

### Lista de Imágenes Necesarias (15 imágenes en total)

#### 1. HERO (1 imagen)
- **hero-background.jpg** (1920x800px)
  - Imagen principal de la página
  - Puede ser: instalaciones, equipo trabajando, productos premium
  - Debe tener buena iluminación

#### 2. HISTORIA (3 imágenes)
- **historia-1.jpg** (800x600px) - Fundación/Inicios
- **historia-2.jpg** (800x600px) - Crecimiento/Expansión  
- **historia-3.jpg** (800x600px) - Actualidad/Presente

#### 3. VALORES (4 imágenes)
- **calidad.jpg** (600x600px) - Representa calidad premium
- **tradicion.jpg** (600x600px) - Representa tradición familiar
- **compromiso.jpg** (600x600px) - Representa compromiso
- **excelencia.jpg** (600x600px) - Representa excelencia

#### 4. EQUIPO (3 imágenes)
- **team-1.jpg** (800x600px) - Equipo trabajando
- **team-2.jpg** (800x600px) - Proceso de producción
- **team-3.jpg** (800x600px) - Productos/Resultado final

---

## ✏️ Cómo Editar el Contenido

### 1. Editar Textos del Hero

**Archivo:** `/src/components/about/AboutHero.tsx`

```typescript
// Línea 40: Título principal
Nuestra Historia

// Líneas 49-51: Subtítulo
Más de 20 años de tradición familiar,
calidad excepcional y compromiso con Bolivia
```

### 2. Editar la Timeline de Historia

**Archivo:** `/src/components/about/OurStory.tsx`

```typescript
// Líneas 8-26: Array de hitos
const milestones = [
  { 
    year: '2003',                           // ← Editar año
    title: 'Fundación',                     // ← Editar título
    desc: 'Inicio como negocio familiar...', // ← Editar descripción
    image: '/images/about/story/historia-1.jpg'
  },
  // ... más hitos
]

// Líneas 42-43: Título de sección
Nuestra Trayectoria

// Líneas 45-46: Subtítulo
Una historia de dedicación, calidad y compromiso...
```

### 3. Editar Valores

**Archivo:** `/src/components/about/ValuesSection.tsx`

```typescript
// Líneas 8-37: Array de valores
const values = [
  {
    icon: Shield,                          // No cambiar
    title: 'Calidad Premium',              // ← Editar título
    description: 'Rigurosos controles...', // ← Editar descripción
    image: '/images/about/values/calidad.jpg',
    color: 'from-blue-500 to-cyan-500'     // ← Cambiar colores si quieres
  },
  // ... más valores
]

// Opciones de colores disponibles:
// - from-blue-500 to-cyan-500 (Azul)
// - from-red-500 to-pink-500 (Rojo)
// - from-yellow-500 to-orange-500 (Amarillo/Naranja)
// - from-green-500 to-emerald-500 (Verde)
// - from-purple-500 to-pink-500 (Púrpura)
```

### 4. Editar Sección de Equipo

**Archivo:** `/src/components/about/TeamSection.tsx`

```typescript
// Líneas 8-24: Imágenes del equipo
const teamImages = [
  {
    src: '/images/about/team/team-1.jpg',
    title: 'Nuestro Equipo en Acción',      // ← Editar título
    description: 'Profesionales dedicados...' // ← Editar descripción
  },
  // ... más imágenes
]

// Líneas 90-103: Estadísticas
20+ - Profesionales Dedicados  // ← Editar números
25+ - Años de Experiencia      // ← Editar textos
100% - Pasión y Compromiso
```

---

## 🎬 Animaciones Implementadas

### Tipos de Animaciones

1. **Fade In + Slide Up**
   - Los títulos y textos aparecen desde abajo
   - Duración: 0.6-0.8 segundos

2. **Fade In + Slide Lateral**
   - La timeline alterna izquierda/derecha
   - Cada elemento tiene delay escalonado

3. **Scale + Fade**
   - Las cards de valores crecen al aparecer
   - Efecto de zoom suave

4. **Parallax**
   - El hero tiene efecto de profundidad
   - La imagen se mueve más lento que el scroll

5. **Hover Effects**
   - Imágenes hacen zoom al pasar el mouse
   - Iconos rotan 360° en hover
   - Transiciones suaves en todos los elementos

---

## 🎨 Paleta de Colores Utilizada

```css
/* Colores Principales */
Primary: #8B2635 (Rojo carne)
Secondary: #D4A574 (Dorado)

/* Gradientes de Valores */
Azul: from-blue-500 to-cyan-500
Rojo: from-red-500 to-pink-500
Amarillo: from-yellow-500 to-orange-500
Verde: from-green-500 to-emerald-500

/* Neutros */
Texto: neutral-900, neutral-700, neutral-600
Fondos: white, neutral-50
```

---

## 📱 Responsive Design

La página se adapta automáticamente a:

- **Mobile** (< 768px): 1 columna, elementos apilados
- **Tablet** (768px - 1024px): 2 columnas en algunos grid
- **Desktop** (> 1024px): Layout completo con 3-4 columnas

No requieres hacer ajustes adicionales, todo está implementado.

---

## ✅ Checklist de Implementación

### Paso 1: Preparar Imágenes
- [ ] Crear carpeta `/public/images/about/`
- [ ] Crear subcarpetas: hero/, story/, values/, team/
- [ ] Optimizar imágenes (máx 200KB cada una)
- [ ] Renombrar según nomenclatura especificada
- [ ] Subir imágenes a las carpetas correspondientes

### Paso 2: Editar Contenidos
- [ ] Modificar textos del Hero
- [ ] Actualizar hitos de la timeline
- [ ] Personalizar valores
- [ ] Ajustar descripciones del equipo
- [ ] Revisar estadísticas

### Paso 3: Verificar
- [ ] Abrir página /about en el navegador
- [ ] Hacer scroll lento para ver animaciones
- [ ] Verificar que todas las imágenes carguen
- [ ] Probar en mobile (inspeccionar > responsive)
- [ ] Verificar hover effects funcionan

---

## 🚀 Cómo Ver los Cambios

1. **Servidor debe estar corriendo:**
   ```bash
   cd frontend
   npm run dev
   ```

2. **Visita en el navegador:**
   ```
   http://localhost:3000/about
   ```

3. **Haz scroll lentamente** para ver las animaciones en acción

---

## 💡 Tips para Mejores Resultados

### Imágenes
- Usa fotos reales de tu negocio para mayor autenticidad
- Asegúrate de buena iluminación
- Evita fondos muy recargados
- Mantén coherencia en el estilo de fotografía

### Textos
- Sé conciso y directo
- Usa lenguaje cercano pero profesional
- Resalta tus diferenciadores
- Cuenta una historia genuina

### Animaciones
- Ya están optimizadas, no requieren ajustes
- Si quieres desactivarlas temporalmente, puedes comentar el `animate` prop

---

## 🎓 Archivos para Editar - Resumen Rápido

| Sección | Archivo | Qué Editar |
|---------|---------|------------|
| Hero Principal | `AboutHero.tsx` | Título y subtítulo |
| Historia/Timeline | `OurStory.tsx` | Años, títulos, descripciones |
| Valores | `ValuesSection.tsx` | 4 valores con títulos y textos |
| Equipo | `TeamSection.tsx` | Descripciones y stats |

---

## 🆘 Soporte

Si necesitas ayuda con:
- ✅ Cambiar textos → Edita los archivos .tsx indicados
- ✅ Cambiar imágenes → Reemplaza los archivos manteniendo los nombres
- ✅ Ajustar colores → Modifica el array `color` en ValuesSection
- ✅ Cambiar animaciones → Ajusta los valores `duration` y `delay`

---

**¡La página "Nosotros" está lista para impresionar a tus visitantes! 🎉**
