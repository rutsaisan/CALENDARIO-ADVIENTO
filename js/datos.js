/* =====================================================================
   ✏️  ARCHIVO DE PERSONALIZACIÓN — "Nuestro diciembre mágico"
   ---------------------------------------------------------------------
   Aquí está TODO el contenido del calendario. No hace falta tocar el
   HTML ni el resto del código para cambiar mensajes, fotos o juegos.

   Trucos para escribir los textos:
   · {nombre}  → se sustituye por el nombre de tu novio.
   · {yo}      → se sustituye por tu nombre.
   · {apodo}   → se sustituye por vuestro apodo de pareja.
   · Una línea en blanco dentro de un texto crea un párrafo nuevo.
   · Usa comillas invertidas `así` para textos largos de varias líneas.
   · Las fotos van en la carpeta assets/fotos/. Si una foto no existe,
     se mostrará un hueco bonito que te recuerda qué archivo falta.

   Cuidado con las comas: cada elemento de una lista termina en coma.
   ===================================================================== */

window.CALENDARIO = {

  /* ---------- 1. Datos básicos ---------- */
  anio: 2026,                         // Año del diciembre del calendario
  zonaHoraria: "Europe/Madrid",       // Hora de España
  nombreNovio: "Dani",                // ✏️ El nombre de tu novio
  tuNombre: "Ru",    // ✏️ Tu nombre (para las firmas)
  apodoPareja: "Nosotros dos",        // ✏️ Vuestro apodo de pareja
  fechaInicioRelacion: "2026-09-19",  // ✏️ AAAA-MM-DD: el día que empezó todo

  /* ---------- 2. Modo prueba (¡solo para ti!) ----------
     Pon activo: true para simular una fecha y ver cómo queda cada día.
     Se mostrará una franja amarilla para que no se te olvide.
     ⚠️ ANTES DE ENVIARLE EL ENLACE, déjalo en false. */
  modoPrueba: {
    activo: false,
    fecha: "2026-12-24"               // Fecha simulada AAAA-MM-DD
  },

  /* ---------- 3. Música ----------
     Si dejas "archivo" vacío, suena una cajita de música navideña
     generada por la propia web. Si quieres tu canción, pon un mp3 en
     assets/musica/ y escribe su ruta, p. ej. "assets/musica/cancion.mp3". */
  musica: {
    archivo: "",
    volumen: 0.45,
    sonarAlEmpezar: true              // Empieza al pulsar «Empezar la aventura»
  },

  /* ---------- 4. Pantalla de bienvenida ---------- */
  bienvenida: {
    titulo: "Nuestro diciembre mágico",
    subtitulo: "24 días, 24 sorpresas y una personita muy especial que las merece todas.",
    carta: `Hola, {nombre}:

Este diciembre he querido regalarte algo distinto: un pequeño mundo hecho a mano, solo para ti.

Cada día, del 1 al 24, se abrirá una casilla nueva con un regalo diferente: cartas, citas, juegos, recuerdos y alguna que otra sorpresa escondida. Algunas te harán reír, otras te harán pensar en nosotros… y espero que todas te hagan sonreír.

Solo hay una regla: nada de hacer trampas. Cada regalo llega en su día. 😉`,
    firma: "Con todo mi cariño, Tu bruja favorita",
    boton: "Empezar la aventura 🎁"
  },

  /* ---------- 5. Mensajes que cambian en cada visita ---------- */
  mensajesEntrada: [
    "Hoy también eres mi persona favorita. ✨",
    "Bienvenido de nuevo a tu rincón navideño, {nombre}. 🎄",
    "Cada día de diciembre es un poquito más bonito contigo.",
    "¿Preparado para la sorpresa de hoy? 🎁",
    "Si los copos de nieve supieran cuánto te quiero, nevaría todo el año. ❄️",
    "Este calendario está hecho con mucho amor (y algo de purpurina). 💫",
    "Respira hondo… huele a chocolate caliente y a nosotros. ☕",
    "Que la magia de hoy te pille sonriendo. 😊",
    "✨DANI TONTO✨"
  ],

  /* ---------- 6. Mensajes al pulsar una casilla bloqueada ---------- */
  mensajesBloqueo: [
    "¡Eh, tramposo! Este regalo todavía no toca 🎅",
    "La magia de este día aún no ha llegado…",
    "Los elfos siguen envolviendo este regalo 🧝",
    "Paciencia, {nombre}: lo bueno se hace esperar ⏳",
    "Ni lo intentes, Papá Noel te está mirando 👀",
    "Este regalo está bajo llave hasta su día 🔐"
    
  ],

  /* ---------- 7. Decoración del día (cambia cada día de diciembre) ---------- */
  decoraciones: [
    { emoji: "🕯️", texto: "Se enciende la primera vela" },
    { emoji: "🧦", texto: "Calcetines listos en la chimenea" },
    { emoji: "❄️", texto: "Ha caído el primer copo" },
    { emoji: "🍪", texto: "Huele a galletas recién hechas" },
    { emoji: "🦌", texto: "Los renos están entrenando" },
    { emoji: "⛄", texto: "Ha nacido un muñeco de nieve" },
    { emoji: "🎶", texto: "Suenan villancicos de fondo" },
    { emoji: "🌟", texto: "La estrella ya brilla en el árbol" },
    { emoji: "☕", texto: "Día de chocolate caliente" },
    { emoji: "🧣", texto: "Bufanda y abrazo obligatorios" },
    { emoji: "🎀", texto: "Lazos por todas partes" },
    { emoji: "🔔", texto: "Tintinean las campanas" },
    { emoji: "🌲", texto: "El bosque se viste de blanco" },
    { emoji: "🍊", texto: "Mandarinas en la mesa" },
    { emoji: "🧸", texto: "Los peluches también celebran" },
    { emoji: "🏠", texto: "Luces en todas las ventanas" },
    { emoji: "📮", texto: "La carta a Papá Noel va en camino" },
    { emoji: "🌙", texto: "Noche fría, corazón calentito" },
    { emoji: "🎄", texto: "El árbol está precioso" },
    { emoji: "✨", texto: "Purpurina en el aire" },
    { emoji: "🛷", texto: "El trineo está casi listo" },
    { emoji: "🍫", texto: "Turrón de chocolate a la vista" },
    { emoji: "🎅", texto: "Papá Noel ya hace las maletas" },
    { emoji: "❤️", texto: "Hoy es Nochebuena" }
  ],

  /* ---------- 8. Orden visual de las casillas (opcional) ----------
     Así quedan "desordenadas" como en un calendario de verdad. */
  ordenCasillas: [7, 1, 15, 3, 22, 10, 18, 5, 12, 2, 20, 9, 24, 13, 6, 16, 11, 4, 21, 14, 19, 8, 17, 23],

  /* =====================================================================
     9. LOS 24 REGALOS
     Cada día tiene:
       · tipo     → qué clase de regalo es (no lo cambies si no quieres
                    cambiar también sus campos; ver README).
       · titulo   → título que aparece al abrirlo.
       · icono    → emoji que se ve en la casilla ya abierta.
       · casilla  → aspecto en el calendario:
            forma:  regalo | sobre | puerta | estrella | bola | arbol
            color:  rojo | verde | crema | dorado
            tam:    1 (pequeña) | a (ancha) | l (alta) | g (grande)
     ===================================================================== */
  dias: [

    /* ───────── DÍA 1 · Carta en sobre ───────── */
    {
      dia: 1, tipo: "carta-sobre", titulo: "Una carta para empezar", icono: "💌",
      casilla: { forma: "sobre", color: "crema", tam: "g" },
      sobreTexto: "Para {nombre}",
      saludo: "Querido {nombre}:",
      texto: `Hoy empieza nuestra cuenta atrás hasta Navidad y no se me ocurría mejor manera de empezarla que diciéndote lo mucho que te quiero.

Gracias por cada risa, por cada abrazo cuando más falta hacía y por hacer que los días normales parezcan especiales. Nuestra historia comenzó de manera complicada, pero no por eso es menos especial, por eso quería hacerte una sorpresa igual de increíble que tú. Te mereces esto y más totuguita.

Prepárate, porque durante 24 días voy a mimarte un poquito más de lo normal.`,
      firma: "Te quiero un poquito, {yo} ❤️"
    },

    /* ───────── DÍA 2 · Cita: noche de pelis ───────── */
    {
      dia: 2, tipo: "cita", titulo: "Noche de pelis navideñas", icono: "🎬",
      casilla: { forma: "puerta", color: "verde", tam: "l" },
      ilustracion: "🎬🍿",
      cita: "Maratón de películas navideñas",
      descripcion: "Manta gigante, palomitas (saladas, jodete), luces apagadas y nuestras películas navideñas favoritas.",
      detalles: [
        { icono: "📅", texto: "Cuándo: el día que podamos" },
        { icono: "🧦", texto: "Código de vestimenta: pijama y calcetines gordos" },
        { icono: "🍿", texto: "Yo pongo las palomitas, tú eliges la primera peli" }
      ],
      vale: "Una noche de pelis acurrucados",
      validez: "Cualquier noche de diciembre",
      mensaje: "Me da igual la película: mi parte favorita siempre es estar a tu lado.(Bueno, pero que me guste la peli un poquito o la tendremos)."
    },

    /* ───────── DÍA 3 · Rasca y gana ───────── */
    {
      dia: 3, tipo: "rasca", titulo: "Rasca y descubre", icono: "🪙",
      casilla: { forma: "regalo", color: "dorado", tam: "a" },
      intro: "Hoy te ha tocado un boleto de la suerte. Rasca con el dedo para descubrir tu premio…",
      premioEmoji: "🥐",
      premio: "¡Una cena de sushi!",
      detalle: "Una maravillosa velada en el sushi. Canjeable el fin de semana que tú elijas."
    },

    /* ───────── DÍA 4 · Carta a máquina de escribir ───────── */
    {
      dia: 4, tipo: "carta-maquina", titulo: "Un mensaje que se escribe solo", icono: "⌨️",
      casilla: { forma: "estrella", color: "rojo", tam: "1" },
      texto: `Querido {nombre}:

Hay algo que no te digo lo suficiente…

Me encanta cómo te ríes, cómo me miras cuando crees que no me doy cuenta y cómo haces que todo parezca más fácil.

Me encanta cómo te brillan los ojos, tu sonrisa y, aunque a veces no lo parezca, tus abrazos. No hay lugar donde me sienta tan segura como entre tus brazos.

Te quiero muchísimo.`,
      firma: "— {yo}"
    },

    /* ───────── DÍA 5 · Quiz sobre vosotros ───────── */
    {
      dia: 5, tipo: "quiz", titulo: "¿Cuánto sabes de nosotros?", icono: "🧠",
      casilla: { forma: "bola", color: "verde", tam: "1" },
      intro: "Un pequeño examen sorpresa sobre nuestra historia. ¡Sin chuletas!",
      // ✏️ "correcta" es la posición de la respuesta buena empezando por 0
      preguntas: [
        { pregunta: "¿Dónde nos conocimos?", opciones: ["En el CEAC", "En una biblioteca", "En la cola del súper", "En otra vida"], correcta: 0, comentario: "¡Ese día cambió todo! ✨" },
        { pregunta: "¿Qué comimos en nuestra primera cita?", opciones: ["Pizza", "Sushi", "Fuet", "Nada, de los nervios"], correcta: 1, comentario: "Yo me acuerdo perfectamente 😌" },
        { pregunta: "¿Cuál es mi película favorita?", opciones: ["Los juegos del Hambre", "Amor y monstruos", "El corredor del laberinto", "Matrix"], correcta: 2, comentario: "¡Me conoces bien!" },
        { pregunta: "¿Qué es lo que más me gusta de ti?", opciones: ["Tu sonrisa", "Tus abrazos", "Cómo me cuidas", "Nada"], correcta: 3, comentario: "Na, es coña. Obviamente, TODO. ❤️ (bueno, casi todo)" },
        { pregunta: "¿Cuál es nuestra canción?", opciones: ["Tú vas sin fav", "Ameri", "El himno de la Champions", "Los pajaritos"], correcta: 0, comentario: "Ya la tienes en la cabeza, ¿a que sí? 🎶" }
      ],
      resultados: [
        { minimo: 5, texto: "¡Matrícula de honor! Eres el número uno en la asignatura «Nosotros». Premio: un beso por cada acierto. 💋" },
        { minimo: 3, texto: "¡Muy bien! Aprobado con nota. Pero te tocan clases particulares conmigo… 😏" },
        { minimo: 0, texto: "Ups… Vamos a tener que repasar nuestra historia juntos. Con una cena, por ejemplo. 😂" }
      ]
    },

    /* ───────── DÍA 6 · Cita: paseo de luces ───────── */
    {
      dia: 6, tipo: "cita", titulo: "Paseo entre luces", icono: "✨",
      casilla: { forma: "puerta", color: "rojo", tam: "a" },
      ilustracion: "🌟🏙️",
      cita: "Paseo para ver las luces de Navidad",
      descripcion: "Abrigos, bufanda compartida y un paseo sin prisa por las calles iluminadas. Pararemos en cada árbol bonito para hacernos una foto.",
      detalles: [
        { icono: "📍", texto: "Ruta: el centro de Valencia" },
        { icono: "🌰", texto: "Incluye castañas asadas o un dulce por el camino" },
        { icono: "📸", texto: "Mínimo una foto delante del árbol" }
      ],
      vale: "Un paseo de la mano entre luces",
      validez: "Una tarde de diciembre que no llueva",
      mensaje: "Las luces son bonitas, pero tú brillas más (sí, es cursi, y me da igual)."
    },

    /* ───────── DÍA 7 · Botón de cariño ───────── */
    {
      dia: 7, tipo: "carino", titulo: "Botón de emergencia", icono: "🫶",
      casilla: { forma: "regalo", color: "rojo", tam: "1" },
      intro: "Este botón es tuyo para siempre. Úsalo cada vez que lo necesites.",
      boton: "Necesito un poquito de cariño 🥺",
      mensajes: [
        "Ahora mismo te estoy mandando el abrazo más grande del mundo. 🤗",
        "Eres más fuerte de lo que crees y yo estoy siempre en tu equipo.",
        "Recuerda: tienes a alguien que piensa en ti muchísimas veces al día. Esa soy yo. ❤️",
        "Cierra los ojos, respira hondo… Imagina que te estoy dando un beso en la frente.",
        "Lo estás haciendo genial. De verdad.",
        "Si estuviera ahí, te haría un chocolate caliente y te taparía con la manta.",
        "Vale por un abrazo de 20 segundos. Canjeable en cuanto nos veamos.",
        "Tu sonrisa es mi cosa favorita. ¿Me regalas una ahora?",
        "Nada de lo que te preocupa hoy es más grande que lo que te quiero.",
        "Eres mi lugar seguro. Espero ser el tuyo. 🏡",
        "¿Sabes qué le dice una uva verde a una uva morada? ¡RESPIRA, HIJA, RESPIRAAA!"
      ]
    },

    /* ───────── DÍA 8 · Juego de parejas ───────── */
    {
      dia: 8, tipo: "parejas", titulo: "Encuentra las parejas", icono: "🃏",
      casilla: { forma: "sobre", color: "verde", tam: "l" },
      intro: "Encuentra todas las parejas. Como nosotros, que nos encontramos el uno al otro. 😌",
      // ✏️ Puedes poner fotos: { foto: "assets/fotos/pareja1.jpg", emoji: "🎄" }
      //    El emoji se usa si la foto no existe.
      cartas: [
        { foto: "", emoji: "🎄" },
        { foto: "", emoji: "⛄" },
        { foto: "", emoji: "🎁" },
        { foto: "", emoji: "🦌" },
        { foto: "", emoji: "❤️" },
        { foto: "", emoji: "🍪" },
        { foto: "", emoji: "🔔" },
        { foto: "", emoji: "⭐" }
      ],
      premio: "¡Lo conseguiste! Premio: tú eliges el plan del próximo sábado. 🏆"
    },

    /* ───────── DÍA 9 · Cita: chocolate caliente ───────── */
    {
      dia: 9, tipo: "cita", titulo: "Chocolate con churros", icono: "☕",
      casilla: { forma: "regalo", color: "crema", tam: "a" },
      ilustracion: "☕🥨",
      cita: "Cita para tomar chocolate caliente",
      descripcion: "Una tarde fría, una cafetería acogedora y dos tazas de chocolate espeso. Prometo no robarte (muchos) churros.",
      detalles: [
        { icono: "📍", texto: "Lugar: nuestra chocolatería favorita (que tenemos que descubrir)" },
        { icono: "🕔", texto: "Hora perfecta: cuando empiece a oscurecer" }
      ],
      vale: "Un chocolate calentito para dos",
      validez: "Cualquier tarde de frío",
      mensaje: "Contigo hasta el invierno más frío se vuelve calentito."
    },

    /* ───────── DÍA 10 · Contador de días juntos ───────── */
    {
      dia: 10, tipo: "contador", titulo: "Nuestro tiempo juntos", icono: "⏳",
      casilla: { forma: "bola", color: "rojo", tam: "1" },
      intro: "Desde que empezó lo nuestro, el reloj no ha dejado de contar…",
      datosCuriosos: [
        { emoji: "💋", texto: "besos (calculando por lo bajo)", porDia: 10 },
        { emoji: "🤗", texto: "abrazos", porDia: 8 },
        { emoji: "😂", texto: "carcajadas", porDia: 10000 },
        { emoji: "💭", texto: "veces que he pensado en ti", porDia: 100 }
      ],
      mensaje: "Y quiero que este contador no se pare nunca."
    },

    /* ───────── DÍA 11 · Carta que se despliega ───────── */
    {
      dia: 11, tipo: "carta-desplegable", titulo: "Una carta doblada con cuidado", icono: "📜",
      casilla: { forma: "puerta", color: "verde", tam: "l" },
      sobreTexto: "Ábreme despacito",
      // Cada parte es un pliegue de la carta que se despliega poco a poco
      partes: [
        "Mi querido {nombre}:\n\nEsta carta está doblada en varias partes, igual que lo que siento por ti: tiene muchas capas.",
        "Cuando te conocí y me dijiste lo que sentías, me di cuenta de que nunca me habían querido bien. Tú me enseñaste que no soy tan difícil de querer y que cuando alguien se quiere quedar y te quiere de verdad lucha por ti.",
        "Gracias porque, a pesar de nuestras peleas, siempre encontramos la forma de volver a ser un nosotros, y eso es algo que valoro mucho de nuestra relación.",
        "No sé cuánto durará esto, pero, como siempre decimos, que dure lo que tenga que durar, y pase lo que pase, siempre te querré, totuguita.\n\nTe quiero hoy, mañana y siempre.\n\n{yo}"
      ]
    },

    /* ───────── DÍA 12 · Ruleta de citas ───────── */
    {
      dia: 12, tipo: "ruleta", titulo: "La ruleta del amor", icono: "🎡",
      casilla: { forma: "estrella", color: "verde", tam: "g" },
      intro: "Gira la ruleta y descubre qué cita nos toca. Lo que diga la ruleta, va a misa.",
      permitirRepetir: true,
      opciones: [
        { emoji: "🎲", texto: "Juegos de mesa", detalle: "Noche de juegos de mesa o videojuegos. Quien pierda, prepara la cena." },
        { emoji: "🎁", texto: "Cita sorpresa", detalle: "Yo me encargo de todo. El destino se revelará más adelante… 🤫" },
        { emoji: "🧭", texto: "Tú eliges", detalle: "Día de elegir juntos una actividad nueva que nunca hayamos hecho." },
        { emoji: "📸", texto: "Recuerdos", detalle: "Noche de recuerdos: ver fotos y vídeos nuestros con una copa de algo rico." },
        { emoji: "🎤", texto: "Karaoke", detalle: "Karaoke en casa con villancicos (y lo que surja)." },
        { emoji: "🧺", texto: "Picnic en casa", detalle: "Mantel en el suelo del salón, velitas y picoteo." },
        { emoji: "🛁", texto: "Spa casero", detalle: "Mascarillas, masajes y música relajante." },
        { emoji: "⛸️", texto: "Patinaje", detalle: "Ir a patinar sobre hielo (y reírme cuando te mates)." }
      ]
    },

    /* ───────── DÍA 13 · Carta con foto ───────── */
    {
      dia: 13, tipo: "carta-foto", titulo: "Un recuerdo y unas palabras", icono: "📷",
      casilla: { forma: "sobre", color: "rojo", tam: "1" },
      foto: "assets/fotos/dia13.jpg",     // ✏️ Pon aquí vuestra foto
      pieFoto: "",
      saludo: "{nombre}:",
      texto: `Mi foto favorita nuestra ❤️.

Me encantan tus abrazos y en esa foto se nota.

Gracias por todos los recuerdos… y por todos los que nos quedan por hacer.`,
      firma: "{yo} ❤️"
    },

    /* ───────── DÍA 14 · Nuestra lista de canciones ───────── */
    {
      dia: 14, tipo: "playlist", titulo: "La banda sonora de lo nuestro", icono: "🎵",
      casilla: { forma: "regalo", color: "verde", tam: "a" },
      intro: "Canciones que, cuando suenan, me recuerdan a ti. Pulsa una para ponerla en el tocadiscos.",
      // ✏️ "enlace": pega el enlace de Spotify o YouTube. Si lo dejas vacío,
      //    se abrirá una búsqueda en YouTube con el título y el artista.
      canciones: [
        { titulo: "Tú vas sin fav", artista: "Reels B", enlace: "https://open.spotify.com/intl-es/track/6uiQ0DqbXTBc8tl0AUKZkR?si=668e9be62afd4b32", nota: "Primera canción que subiste y que me tomé como indirecta para mí, jeje" },
        { titulo: "Mala mía", artista: "Duki", enlace: "https://open.spotify.com/intl-es/track/7FfQ2E4LqvwKKOyKXyC2L2?si=38969c659ae84156", nota: "Siempre la cantamos en el coche 🚗" },
        { titulo: "LA GRACIOSA", artista: "Quevedo", enlace: "https://open.spotify.com/intl-es/track/0b3Bkp0UfCkNqquAUmoP5m?si=9d8cfb8956bf485f", nota: "Me recuerda a nuestro primer viaje" },
        { titulo: "Adán y Eva", artista: "Paulo Londra", enlace: "https://open.spotify.com/intl-es/track/132ALUzVLmqYB4UsBj5qD6?si=4240d8b35ca24086", nota: "Por nuestro primer concierto juntos dentro de poco" },
        { titulo: "Contigo", artista: "Lucho RK", enlace: "https://open.spotify.com/intl-es/track/4YfiXtaSvZsRKwHwdI0qcL?si=ad8c44f1852944f4", nota: "Porque contigo es todo lo que quiero en nuestra relación" }
      ]
    },

    /* ───────── DÍA 15 · Elige tu cita ───────── */
    {
      dia: 15, tipo: "elige-cita", titulo: "Diseña tu cita perfecta", icono: "🧩",
      casilla: { forma: "arbol", color: "verde", tam: "l" },
      intro: "Hoy decides tú. Elige una opción en cada paso y construiremos juntos la cita.",
      pasos: [
        { pregunta: "¿Qué ambiente te apetece?", opciones: [ { emoji: "🏠", texto: "Planazo en casa" }, { emoji: "🌆", texto: "Salir por la ciudad" }, { emoji: "🌲", texto: "Escapada a la naturaleza" } ] },
        { pregunta: "¿Y para comer?", opciones: [ { emoji: "🍕", texto: "Pizza" }, { emoji: "🍣", texto: "Sushi" }, { emoji: "🍝", texto: "Cocinamos juntos" }, { emoji: "🍔", texto: "Hamburguesas" } ] },
        { pregunta: "¿Cómo terminamos la noche?", opciones: [ { emoji: "🎬", texto: "Peli y mantita" }, { emoji: "💃", texto: "Bailando" }, { emoji: "🌌", texto: "Mirando las estrellas" } ] },
        { pregunta: "¿El toque final?", opciones: [ { emoji: "🍫", texto: "Algo muy dulce" }, { emoji: "💆", texto: "Un masaje" }, { emoji: "📝", texto: "Una carta escrita a mano" } ] }
      ],
      mensajeFinal: "¡Hecho! Haz captura de pantalla: esta es tu cita y yo me encargo de organizarla. 😘"
    },

    /* ───────── DÍA 16 · Tarjeta de corazones ───────── */
    {
      dia: 16, tipo: "tarjeta-corazones", titulo: "Razones por las que te quiero", icono: "💗",
      casilla: { forma: "bola", color: "crema", tam: "1" },
      titular: "Toca los corazones",
      texto: "Cada uno esconde una razón por la que te quiero.",
      razones: [
        "Por cómo te ríes de mis chistes malos.",
        "Porque contigo puedo ser yo sin filtros.",
        "Por tus abrazos, que lo arreglan todo.",
        "Porque me cuidas incluso cuando no te lo pido.",
        "Por cómo me miras.",
        "Porque haces que lo cotidiano sea una aventura.",
        "Por jugar conmigo aunque a veces acabemos a golpes.",
        "Porque eres tú. Y con eso ya está todo dicho."
      ],
      mensajeFinal: "Y podría seguir… pero no caben más corazones en la pantalla. ❤️"
    },

    /* ───────── DÍA 17 · Galería de recuerdos ───────── */
    {
      dia: 17, tipo: "galeria", titulo: "Galería de recuerdos", icono: "🖼️",
      casilla: { forma: "sobre", color: "dorado", tam: "a" },
      intro: "Un pequeño museo dedicado a nosotros. Desliza para ver cada recuerdo.",
      // ✏️ Pon vuestras fotos en assets/fotos/ con estos nombres o cambia las rutas
      fotos: [
        { foto: "assets/fotos/recuerdo1.jpg", frase: "El día que fuimos al Arenal", fecha: "2 de agosto de 2026" },
        { foto: "assets/fotos/recuerdo2.jpg", frase: "Nuestro primer viaje", fecha: "11 de junio de 2026" },
        { foto: "assets/fotos/recuerdo3.jpg", frase: "Aquella noche en la que nos reímos tanto", fecha: "" },
        { foto: "assets/fotos/recuerdo4.jpg", frase: "Mi foto favorita tuya", fecha: "" },
        { foto: "assets/fotos/recuerdo5.jpg", frase: "Y los que nos quedan…", fecha: "Próximamente" }
      ]
    },

    /* ───────── DÍA 18 · Minijuego: atrapa los regalos ───────── */
    {
      dia: 18, tipo: "atrapa-regalos", titulo: "El trineo de los regalos", icono: "🛷",
      casilla: { forma: "regalo", color: "rojo", tam: "g" },
      intro: "A Papá Noel se le están cayendo los regalos del cielo. ¡Ayúdale con el trineo! Si atrapas suficientes, te llevas un premio de verdad.",
      meta: 15,                 // regalos que hay que atrapar para ganar
      vidas: 3,                 // cuántos carbones puede tocar antes de perder
      jugador: "🛷",
      buenos: ["🎁", "🍪", "⭐", "❤️", "🧦", "🍫"],
      malo: "🪨",
      premio: "¡Vale por un masaje de 20 minutos! 💆",   // ✏️ cambia el premio si quieres
      detalle: "Canjeable cuando quieras. Con aceite y velitas incluidas 🕯️"
    },

    /* ───────── DÍA 19 · Cita: cena especial ───────── */
    {
      dia: 19, tipo: "cita", titulo: "Cena con estrella Michelin (casi)", icono: "🍷",
      casilla: { forma: "puerta", color: "crema", tam: "1" },
      ilustracion: "🍝🕯️",
      cita: "Cena especial preparada por mí",
      descripcion: "Mesa bonita, velas, música suave y un menú secreto cocinado con mucho amor (y con algún que otro tutorial).",
      detalles: [
        { icono: "📜", texto: "Menú: sorpresa (pero ya sé lo que te gusta 😉)" },
        { icono: "👔", texto: "Código de vestimenta: ponte guapo (más aún)" },
        { icono: "🍰", texto: "Postre incluido" }
      ],
      vale: "Una cena romántica a la luz de las velas",
      validez: "El sábado 20 de diciembre",
      mensaje: "Quiero cocinar para ti muchas veces más… aunque se me queme el arroz."
    },

    /* ───────── DÍA 20 · Máquina de regalos ───────── */
    {
      dia: 20, tipo: "maquina-regalos", titulo: "La máquina de sorpresas", icono: "🎰",
      casilla: { forma: "estrella", color: "rojo", tam: "a" },
      intro: "Gira la manivela y la máquina te dará una bolita con un premio. Tienes 3 tiradas, ¡úsalas bien!",
      tiradas: 3,
      premios: [
        { emoji: "💆", texto: "Vale por un masaje de 15 minutos" },
        { emoji: "🍳", texto: "Vale por un desayuno hecho por mí" },
        { emoji: "🎮", texto: "Vale por una tarde de videojuegos sin quejas" },
        { emoji: "🍕", texto: "Vale por una cena a domicilio que eliges tú" },
        { emoji: "🙊", texto: "Vale por ganar una discusión (solo una)" },
        { emoji: "📺", texto: "Vale por elegir la serie sin debate" },
        { emoji: "💋", texto: "Vale por 10 besos seguidos" },
        { emoji: "🧹", texto: "Vale por librarte de un favor que te pida" }
      ]
    },

    /* ───────── DÍA 21 · Minijuego: sopa de letras ───────── */
    {
      dia: 21, tipo: "sopa-letras", titulo: "La sopa de letras de lo nuestro", icono: "🔤",
      casilla: { forma: "arbol", color: "verde", tam: "l" },
      intro: "Hay palabras escondidas que hablan de nosotros. ¡Encuéntralas todas!",
      // ✏️ Palabras a esconder (sin espacios; las tildes se quitan solas). Máx. 10 letras cada una.
      palabras: ["DANI", "TOTUGUITA", "SUSHI", "CEAC", "ABRAZOS", "BICHITO", "BESOS", "NAVIDAD", "JOSICO", "ITTAKESTWO"],
      tamano: 20,               // tamaño de la cuadrícula (20 = 20x20)
      premio: "¡Vale por un plan sorpresa! 🎁",            // ✏️ cambia el premio si quieres
      mensajeFinal: "Cada una de estas palabras es un trocito de nuestra historia. Y la que más me gusta de todas eres tú. ❤️"
    },

    /* ───────── DÍA 22 · Preguntas que revelan un mensaje ───────── */
    {
      dia: 22, tipo: "preguntas-mensaje", titulo: "El mensaje escondido", icono: "🔐",
      casilla: { forma: "regalo", color: "dorado", tam: "a" },
      intro: "Hay un mensaje secreto escondido. Cada respuesta correcta revela una parte.",
      preguntas: [
        { pregunta: "¿Cuál es mi comida favorita?", opciones: ["Gnoquis", "Brócoli hervido", "Pasta carbonara"], correcta: 0, fragmento: "Eres" },
        { pregunta: "¿Qué estación del año me gusta más?", opciones: ["Primavera", "Verano", "Otoño", "Invierno"], correcta: 3, fragmento: "lo mejor" },
        { pregunta: "¿Qué es lo primero que hago al despertarme?", opciones: ["Ver el móvil", "Correr 10 km", "Meditar 2 horas"], correcta: 0, fragmento: "que me ha" },
        { pregunta: "¿Cuántos días faltan para Navidad hoy, día 22?", opciones: ["1", "3", "5"], correcta: 1, fragmento: "pasado" },
        { pregunta: "¿A quién quiero más que a nada?", opciones: ["A mi almohada", "Al chocolate", "A ti"], correcta: 1, fragmento: "en la vida ❤️" }
      ],
      mensajeFinal: "Y no lo digo por decir. Lo digo porque es verdad."
    },

    /* ───────── DÍA 23 · Adivina el regalo ───────── */
    {
      dia: 23, tipo: "adivina-regalo", titulo: "¿Qué hay en la caja?", icono: "❓",
      casilla: { forma: "bola", color: "verde", tam: "1" },
      intro: "Pronto recibirás un regalo físico… ¿Serás capaz de adivinar qué es? Desbloquea pistas si te atascas.",
      // ✏️ Pistas sobre tu regalo de verdad (de más difícil a más fácil)
      pistas: [
        "No se come (lo siento).",
        "Lo vas a usar muy a menudo.",
        "Es verde.",
        "Es lentito, como tú."
      ],
      opciones: ["Bichito", "Totugita", "Arbolito", "Un calcetín usado"],
      correcta: 1,
      mensajeAcierto: "¡Muy caliente! 🔥 Pero no te voy a confirmar nada… Lo descubrirás muy pronto. 😏",
      mensajesFallo: ["¡Frío, frío! ❄️", "Ni de lejos 😂", "Uy, casi… (no)", "Prueba otra vez, detective 🕵️"]
    },

    /* ───────── DÍA 24 · El gran final ───────── */
    {
      dia: 24, tipo: "final", titulo: "Nochebuena", icono: "🎁",
      casilla: { forma: "regalo", color: "rojo", tam: "g" },
      instruccion: "Toca el regalo para abrirlo",
      saludo: "Mi querido {nombre}:",
      // ✏️ Tu carta final de Navidad. Escribe todo lo que quieras.
      texto: `Ya es Nochebuena. Hemos llegado al final de este calendario, pero no al final de nada: esto solo es una pequeña parte de todo lo que quiero vivir contigo.

Durante estos 24 días he intentado regalarte un poquito de todo lo que me das tú a mí cada día: alegría, calma, risas y mucho, mucho amor.

Espero que te haya gustado esta pequeña sorpresa y poder mejorártela el año que viene. Gracias por tu cariño, amor y calor.

Gracias por ser mi persona. Gracias por elegirme. Y gracias por dejarme quererte así.

Feliz Navidad, mi amor.`,
      firma: "Para siempre, {yo} ❤️",
      botonFinal: "Tengo una última sorpresa para ti ❤️",
      // ✏️ La última sorpresa: una cita, un regalo físico, un viaje…
      ultimaSorpresa: {
        emoji: "✈️",
        titulo: "Nos vamos de escapada a otro mundo",
        texto: "Es hora de viajar juntos entre realidades. Espero que te guste.",
        foto: "assets/fotos/sorpresa.jpg"                       // opcional, p. ej. "assets/fotos/sorpresa.jpg"
      }
    }
  ]
};
