# 🎨 Placeholders Temporales Activos

## ✅ Problema Resuelto

Los errores 500 en consola se han solucionado. Ahora la página usa **gradientes de color** como placeholders temporales hasta que subas tus imágenes reales.

---

## 🌈 Estado Actual

### Hero Principal
- **Actual**: Gradiente rojo (colores de marca)
- **Archivo**: `AboutHero.tsx` líneas 16-25

### Historia/Timeline  
- **Fundación 2003**: Gradiente naranja/ámbar
- **Expansión 2012**: Gradiente azul/cyan
- **Presente 2024**: Gradiente verde/esmeralda
- **Archivo**: `OurStory.tsx` líneas 88-97

### Valores
- **Calidad**: Gradiente azul
- **Tradición**: Gradiente rojo/rosa
- **Compromiso**: Gradiente amarillo/naranja
- **Excelencia**: Gradiente verde
- **Archivo**: `ValuesSection.tsx` líneas 91-101

### Equipo
- **Equipo en Acción**: Gradiente rojo/rosa
- **Proceso**: Gradiente azul/índigo
- **Productos**: Gradiente verde/teal
- **Archivo**: `TeamSection.tsx` líneas 66-75

---

## 🔄 Cómo Reemplazar con Tus Imágenes

### Paso 1: Organiza tus imágenes

Crea la estructura de carpetas:
```bash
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

### Paso 2: Edita los Componentes

#### Para AboutHero.tsx
```typescript
// BUSCA (líneas 16-25):
<div className="w-full h-full bg-gradient-to-br from-primary-700..." />
{/* Cuando tengas la imagen, reemplaza el div de arriba con: */}

// REEMPLAZA CON:
<Image
  src="/images/about/hero/hero-background.jpg"
  alt="Cielo Carnes"
  fill
  className="object-cover"
  priority
/>
// Elimina el comentario y el div del gradiente
```

#### Para OurStory.tsx
```typescript
// BUSCA (líneas 88-97):
{/* Placeholder temporal - reemplazar cuando subas imagen real */}
<div className={`absolute inset-0 ${milestone.placeholder}`} />
{/* Descomentar cuando subas la imagen: */}

// REEMPLAZA CON:
<Image
  src={milestone.image}
  alt={milestone.title}
  fill
  className="object-cover"
/>
// Elimina el div del placeholder y los comentarios
```

#### Para ValuesSection.tsx
```typescript
// BUSCA (líneas 91-101):
{/* Placeholder temporal - Gradient de fondo */}
<div className={`absolute inset-0 bg-gradient-to-br ${value.color}`}></div>

// REEMPLAZA CON:
<Image
  src={value.image}
  alt={value.title}
  fill
  className="object-cover transition-transform duration-700 group-hover:scale-110"
/>
<div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-60 group-hover:opacity-70 transition-opacity duration-300`}></div>
// El segundo div es el overlay de color sobre la imagen
```

#### Para TeamSection.tsx
```typescript
// BUSCA (líneas 66-75):
{/* Placeholder temporal */}
<div className={`absolute inset-0 ${item.placeholder}`} />

// REEMPLAZA CON:
<Image
  src={item.src}
  alt={item.title}
  fill
  className="object-cover transition-transform duration-500 group-hover:scale-110"
/>
```

---

## 📝 Checklist de Reemplazo

### Hero
- [ ] Subir `hero-background.jpg` a `/public/images/about/hero/`
- [ ] Editar `AboutHero.tsx` líneas 16-25
- [ ] Verificar que la imagen carga correctamente

### Historia (3 imágenes)
- [ ] Subir `historia-1.jpg`, `historia-2.jpg`, `historia-3.jpg` a `/public/images/about/story/`
- [ ] Editar `OurStory.tsx` líneas 88-97
- [ ] Verificar las 3 imágenes

### Valores (4 imágenes)
- [ ] Subir 4 imágenes a `/public/images/about/values/`
- [ ] Editar `ValuesSection.tsx` líneas 91-101
- [ ] Verificar las 4 cards

### Equipo (3 imágenes)
- [ ] Subir 3 imágenes a `/public/images/about/team/`
- [ ] Editar `TeamSection.tsx` líneas 66-75
- [ ] Verificar la galería

---

## 💡 Tips

### 1. Optimiza las Imágenes Antes de Subirlas
- Usa [TinyPNG.com](https://tinypng.com) o [Squoosh.app](https://squoosh.app)
- Mantén el tamaño bajo 200KB por imagen
- Usa formato WebP si es posible (mejor compresión)

### 2. Dimensiones Recomendadas
- **Hero**: 1920x800px (landscape amplio)
- **Historia**: 800x600px (landscape estándar)
- **Valores**: 600x600px (cuadrado)
- **Equipo**: 800x600px (landscape estándar)

### 3. Verifica el Resultado
Después de reemplazar cada imagen:
1. Guarda el archivo
2. Recarga el navegador (Ctrl+R o Cmd+R)
3. Verifica que no haya errores en consola
4. Prueba el hover effect (pasar el mouse)

---

## ⚠️ Notas Importantes

1. **NO borres** las líneas que dicen `{/* Placeholder temporal */}` hasta que hayas verificado que las imágenes cargan correctamente

2. **Mantén los nombres exactos** de los archivos como se especifican (ejemplo: `historia-1.jpg` no `Historia-1.JPG`)

3. **Los gradientes se mantendrán** como overlays en Valores para darle el efecto de color característico

4. **Si tienes problemas**, revisa la consola del navegador (F12) para ver errores específicos

---

## 🎨 Personalización de Colores (Opcional)

Si quieres cambiar los colores de los gradientes en Valores:

```typescript
// En ValuesSection.tsx, líneas 14, 21, 28, 35
color: 'from-blue-500 to-cyan-500'     // Azul
color: 'from-red-500 to-pink-500'      // Rojo
color: 'from-yellow-500 to-orange-500' // Amarillo
color: 'from-green-500 to-emerald-500' // Verde

// Puedes usar:
// - from-purple-500 to-violet-500  (Púrpura)
// - from-indigo-500 to-blue-500    (Índigo)
// - from-rose-500 to-red-500       (Rosa fuerte)
// - from-amber-500 to-orange-500   (Ámbar)
```

---

**La página funciona perfectamente con placeholders. Reemplázalos cuando tengas tus imágenes listas! ✨**
