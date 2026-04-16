// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "You know", time: 5 },
  { text: "I've always been collected, calm and chill", time: 7 },
  { text: "And you know", time: 11 },
  { text: "I never look for conflict for the thrill", time: 14 },
  { text: "But if I’m feeling", time: 15 },
  { text: "Someone stepping towards you, can't describe", time: 19 },
  { text: "Just what I'm feeling", time: 22 },
  { text: "For you, I’d go", time: 26 },
  { text: "Step to a dude much bigger than me", time: 29 },
  { text: "For you, I know", time: 32 },
  { text: "I would get messed up, weigh 153", time: 35 },
  { text: "For you", time: 38 },
  { text: "I would get beat to smithereens", time: 40 },
  { text: "You know", time: 56 },
  { text: "I'll be in the corner taking notes", time: 59 },
  { text: "And you know", time: 62 },
  { text: "I got your six while you're working votes", time: 65 },
  { text: "But if I'm feeling", time: 67 },
  { text: "Someone stepping towards you, can't describe", time: 70 },
  { text: "Just what I'm feeling", time: 72 },
  { text: "For you, I'd go", time: 76 },
  { text: "Step to a dude much bigger than me", time: 80},
  { text: "For you", time: 84 },
  { text: "I would get beat to smithereens", time: 87},
  { text: "(Fight fight fight fight fight)", time: 96 },
  { text: "(I would get beat to)", time: 100 },
  { text: "You know I had to do one", time: 103 },
  { text: "You know I had to do one", time: 105 },
  { text: "You know I had to do one on the record (For you)", time: 109 },
  { text: "You know I had to do one on the record for her like this", time: 111 },
  { text: "You know I had to do one on the record for her like this", time: 114 },
  { text: "You know I had to do one on the record for her like this", time: 117},
  { text: "You know I had to do one on the record for her", time: 120 },
  { text: "If I'm feeling", time: 122 },
  { text: "Someone stepping towards you, can’t describe", time: 124 },
  { text: "Just what I’m feeling", time: 131 },
  { text: "For you, I'd go", time: 134 },
  { text: "Write a slick song just to show you the world", time: 137 },
  { text: "For you, I know", time: 140 },
  { text: "They think it’s messed up to sell out for your girl", time: 142 },
  { text: "For you, I'd go", time: 144 },
  { text: "Step to a dude much bigger than me", time: 146 },
  { text: "For you, I know", time: 148 },
  { text: "I would get messed up, weigh 153", time: 151 },
  { text: "For you", time: 155 },
  { text: "I would get beat to smithereens", time: 159 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 3.2
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);