# 🎄 Nuestro diciembre mágico

Calendario de Adviento digital, hecho a mano, con 24 sorpresas distintas: cartas, citas, minijuegos y mini programas. Es HTML, CSS y JavaScript sin dependencias: no hace falta instalar nada.

---

## 📁 Estructura

```
Calendario de Adviento/
├── index.html            ← la página (no hace falta tocarla)
├── css/estilos.css       ← colores, formas y animaciones
├── js/
│   ├── datos.js          ← ✏️ TODO EL CONTENIDO EDITABLE (textos, fotos, juegos…)
│   ├── app.js            ← lógica: fechas, desbloqueo, progreso, día 24
│   ├── regalos.js        ← los tipos de regalo (cartas, juegos, ruleta…)
│   └── sonido.js         ← efectos y música (Web Audio)
└── assets/
    ├── fotos/            ← vuestras fotos
    └── musica/           ← (opcional) tu propia canción en mp3
```

---

## ✏️ Cómo personalizarlo

**Solo tienes que editar `js/datos.js`.** Ábrelo con cualquier editor (VS Code, el Bloc de notas…). Todo está comentado.

### 1. Datos básicos (arriba del archivo)

| Campo | Qué es |
|---|---|
| `nombreNovio` | Su nombre |
| `tuNombre` | Tu nombre (para las firmas) |
| `apodoPareja` | Vuestro apodo |
| `fechaInicioRelacion` | `"AAAA-MM-DD"`. La usa el contador del día 10 |
| `anio` | El año del diciembre del calendario |

En cualquier texto puedes escribir `{nombre}`, `{yo}` o `{apodo}` y se sustituyen solos.
Una línea en blanco dentro de un texto crea un párrafo nuevo.

### 2. Los textos marcados con ✏️

Busca `✏️` en `datos.js` (Ctrl+F): son los huecos donde va algo vuestro, como recuerdos, respuestas del quiz, pistas del tesoro, canciones o lugares. Cambia el texto y borra el ✏️.

### 3. Los 24 regalos

Cada día es un bloque `{ dia: N, tipo: "...", ... }`. Puedes cambiar el texto de cualquier campo. Si quieres cambiar el **tipo** de un día, copia un bloque de otro día que ya tenga ese tipo, porque cada tipo usa sus propios campos:

| Tipo | Qué hace | Campos principales |
|---|---|---|
| `carta-sobre` | Sobre que se abre y saca una carta | `saludo`, `texto`, `firma` |
| `carta-maquina` | Mensaje que se escribe letra a letra | `texto`, `firma` |
| `carta-desplegable` | Carta que se despliega pliegue a pliegue | `partes` (lista) |
| `carta-foto` | Polaroid + carta manuscrita | `foto`, `pieFoto`, `texto` |
| `tarjeta-corazones` | Corazones que esconden razones | `razones` (lista) |
| `cita` | Tarjeta de cita con un vale canjeable | `cita`, `descripcion`, `detalles`, `vale` |
| `quiz` | Quiz sobre la relación | `preguntas` (`correcta` = posición, empezando en 0) |
| `parejas` | Memory con fotos o emojis | `cartas` (máx. 8) |
| `rasca` | Rasca y gana | `premio`, `detalle` |
| `elige-cita` | Elige opciones y construye la cita | `pasos` |
| `tesoro` | Búsqueda del tesoro con palabras secretas | `pistas` (`respuestas`) |
| `atrapa-regalos` | Minijuego: mueve el trineo y atrapa regalos sin tocar el carbón | `meta`, `vidas`, `premio`, `detalle` |
| `sopa-letras` | Sopa de letras con palabras vuestras | `palabras`, `tamano`, `premio`, `mensajeFinal` |
| `preguntas-mensaje` | Cada acierto revela un trozo de un mensaje | `preguntas` (`fragmento`) |
| `maquina-regalos` | Máquina de bolitas con premios | `premios`, `tiradas` |
| `ruleta` | Ruleta de citas | `opciones` |
| `carino` | Botón «Necesito un poquito de cariño» | `mensajes` |
| `galeria` | Carrusel de recuerdos | `fotos` |
| `contador` | Tiempo juntos en directo | `datosCuriosos` |
| `playlist` | Tocadiscos con vuestras canciones | `canciones` (`enlace` de Spotify/YouTube) |
| `mapa` | Mapa ilustrado con chinchetas | `lugares` (`x`, `y` en %) |
| `adivina-regalo` | Pistas para adivinar el regalo físico | `pistas`, `opciones`, `correcta` |
| `final` | El gran final del día 24 | `texto`, `ultimaSorpresa` |

**Aspecto de cada casilla** (`casilla:`):
- `forma`: `regalo`, `sobre`, `puerta`, `estrella`, `bola` o `arbol`
- `color`: `rojo`, `verde`, `crema` o `dorado`
- `tam`: `1` (pequeña), `a` (ancha), `l` (alta) o `g` (grande)

> Si cambias tamaños, mantén la misma cantidad de cada uno (4 `g`, 7 `a`, 5 `l` y 8 `1`) para que el mosaico quede sin huecos.

### 4. Fotos

Copia las fotos a `assets/fotos/` y escribe su ruta en `datos.js`, por ejemplo `foto: "assets/fotos/playa.jpg"`. Si una foto falta, aparece un hueco que indica qué archivo poner. Mejor que pesen menos de 500 KB.

### 5. Música

Por defecto suena una cajita de música navideña generada por la web, así que no hace falta ningún archivo. Si prefieres tu canción, pon un mp3 en `assets/musica/` y escribe su ruta en `musica.archivo`. La música y los sonidos solo empiezan cuando él pulsa algo, y tiene botones para apagarlos (🎵 y 🔔).

---

## 🧪 Probar cómo queda cada día (modo prueba)

1. En `datos.js` pon `modoPrueba: { activo: true, fecha: "2026-12-24" }`.
2. Abre la página: verás una franja amarilla y podrás abrir los días hasta esa fecha.
3. Con el botón **Borrar progreso** de la franja empiezas de cero.
4. ⚠️ **Antes de publicarlo, vuelve a poner `activo: false`.**

### Ver la página en tu ordenador

Haz doble clic en `index.html`. Si alguna cosa no carga bien, abre una terminal en la carpeta y ejecuta:

```powershell
python -m http.server 8000
```

Después visita `http://localhost:8000`.

---

## 🔒 Cómo funciona el desbloqueo

- Usa la fecha del dispositivo convertida a la **hora de España (Europe/Madrid)**.
- Del 1 al 24 de diciembre se puede abrir la casilla de cada día y las anteriores. Antes del 1 de diciembre todo está cerrado. A partir del 25 todo queda abierto.
- Las casillas disponibles se **calculan cada vez a partir de la fecha** y nunca se guardan, así que recargar la página no desbloquea nada. A medianoche la casilla nueva se abre sola, aunque la página siga abierta.
- Las casillas abiertas y el estado de los juegos (quiz, tesoro, ruleta…) se guardan en `localStorage` del navegador de su móvil.
- Si un día el progreso desaparece (por ejemplo, por cambiar de navegador), los regalos siguen ahí: solo hay que volver a abrirlos.

> Ten en cuenta que es una web estática: alguien que sepa programar podría cambiar la fecha de su móvil o leer `datos.js`. Para un regalo es más que suficiente 😉

---

## 🚀 Publicarlo gratis en GitHub Pages

1. Crea una cuenta en [github.com](https://github.com) si no tienes.
2. Pulsa **New repository** (botón verde o el **+** de arriba a la derecha).
   - Nombre: por ejemplo `diciembre-magico`.
   - Déjalo como **Public**. GitHub Pages gratis necesita repositorio público; nadie lo encontrará si no tiene el enlace.
   - Pulsa **Create repository**.
3. En la página del repositorio, pulsa **uploading an existing file** (o **Add file → Upload files**).
4. Arrastra **el contenido** de la carpeta del proyecto: `index.html`, `css`, `js` y `assets`. `index.html` tiene que quedar en la raíz, no dentro de otra carpeta.
5. Pulsa **Commit changes**.
6. Ve a **Settings → Pages**.
   - En **Source** elige **Deploy from a branch**.
   - En **Branch** elige `main` y carpeta `/ (root)`. Pulsa **Save**.
7. Espera uno o dos minutos y recarga la página de Settings → Pages. Aparecerá tu enlace, por ejemplo:
   `https://tu-usuario.github.io/diciembre-magico/`
8. Ábrelo desde el móvil para comprobarlo… y envíaselo. ❤️

**Para hacer cambios después:** en el repositorio abre el archivo (por ejemplo `js/datos.js`), pulsa el lápiz ✏️, edítalo y pulsa **Commit changes**. En un minuto se actualiza la web. Si en su móvil se sigue viendo la versión antigua, basta con recargar.

> Consejo: como el repositorio es público, no pongas datos privados (direcciones exactas, teléfonos…). Si te da apuro que se vean las fotos o las cartas, puedes usar [Netlify Drop](https://app.netlify.com/drop) o [Cloudflare Pages](https://pages.cloudflare.com/): arrastras la carpeta y te dan un enlace, sin repositorio público.

---

## ✅ Lista antes de enviárselo

- [ ] Nombre, tu firma, apodo y fecha de inicio cambiados
- [ ] Ningún ✏️ pendiente en `datos.js`
- [ ] Fotos subidas a `assets/fotos/` y con el nombre exacto
- [ ] Respuestas del quiz, del tesoro y del día 22 comprobadas
- [ ] Palabras secretas del tesoro escondidas en casa 🗺️
- [ ] `modoPrueba.activo` en `false`
- [ ] Probado en el móvil

¡Feliz Navidad! 🎁
