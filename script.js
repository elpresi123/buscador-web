const datos = [
  { titulo: "Google", url: "https://www.google.com", descripcion: "El motor de búsqueda más popular." },
  { titulo: "Wikipedia", url: "https://www.wikipedia.org", descripcion: "Enciclopedia libre en línea." },
  { titulo: "YouTube", url: "https://www.youtube.com", descripcion: "Plataforma para compartir videos." },
  { titulo: "OpenAI", url: "https://www.openai.com", descripcion: "Organización de investigación en IA." },
  { titulo: "Hotmail", url: "https://www.hotmail.com", descripcion: "Correo electrónico de Microsoft." },
  { titulo: "Hacker News", url: "https://news.ycombinator.com", descripcion: "Noticias sobre tecnología y startups." },
  { titulo: "HTML5", url: "https://developer.mozilla.org/es/docs/Web/Guide/HTML/HTML5", descripcion: "Estándar para estructurar páginas web." },
  { titulo: "CSS3", url: "https://developer.mozilla.org/es/docs/Web/CSS", descripcion: "Lenguaje de estilos para páginas web." },
  { titulo: "JavaScript", url: "https://developer.mozilla.org/es/docs/Web/JavaScript", descripcion: "Lenguaje de programación para la web." }
];

const busquedaInput = document.getElementById("busqueda");
const sugerenciasDiv = document.getElementById("sugerencias");
const resultadosDiv = document.getElementById("resultados");
const btnBuscar = document.getElementById("btnBuscar");

// Extrae palabras únicas de los títulos y descripciones para sugerencias
function obtenerPalabrasUnicas() {
  const palabras = new Set();
  datos.forEach(item => {
    const tituloPalabras = item.titulo.toLowerCase().split(/\W+/);
    const descPalabras = item.descripcion.toLowerCase().split(/\W+/);
    tituloPalabras.concat(descPalabras).forEach(p => {
      if (p) palabras.add(p);
    });
  });
  return Array.from(palabras);
}

const palabrasUnicas = obtenerPalabrasUnicas();

function mostrarSugerencias() {
  const texto = busquedaInput.value.toLowerCase().trim();
  sugerenciasDiv.innerHTML = "";

  if (texto === "") {
    sugerenciasDiv.style.display = "none";
    return;
  }

  const sugerencias = palabrasUnicas.filter(palabra => palabra.startsWith(texto));

  if (sugerencias.length === 0) {
    sugerenciasDiv.style.display = "none";
    return;
  }

  sugerenciasDiv.style.display = "block";

  sugerencias.forEach(palabra => {
    const div = document.createElement("div");
    div.classList.add("sugerencia-item");
    div.textContent = palabra;

    div.addEventListener("click", () => {
      busquedaInput.value = palabra;
      sugerenciasDiv.style.display = "none";
      busquedaInput.focus();
    });

    sugerenciasDiv.appendChild(div);
  });
}

function buscar() {
  const texto = busquedaInput.value.toLowerCase().trim();
  resultadosDiv.innerHTML = "";
  sugerenciasDiv.style.display = "none";

  if (texto === "") {
    resultadosDiv.innerHTML = "<p>Por favor, escribe algo para buscar.</p>";
    return;
  }

  let resultados = datos.filter(item =>
    item.titulo.toLowerCase().includes(texto) ||
    item.descripcion.toLowerCase().includes(texto)
  );

  // Si no encuentra nada, muestra un resultado aleatorio
  if (resultados.length === 0) {
    const aleatorio = datos[Math.floor(Math.random() * datos.length)];
    resultados = [aleatorio];
  }

  resultados.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("resultado");

    div.innerHTML = `
        <span class="titulo">${item.titulo}</span>
        <p class="descripcion">${item.descripcion}</p>
      `;

    resultadosDiv.appendChild(div);
  });
}

busquedaInput.addEventListener("input", mostrarSugerencias);
btnBuscar.addEventListener("click", buscar);
busquedaInput.addEventListener("keyup", e => {
  if (e.key === "Enter") buscar();
});

// Cerrar sugerencias si se hace clic afuera
document.addEventListener('click', (e) => {
  if (!e.target.closest('.buscador-container')) {
    sugerenciasDiv.style.display = 'none';
  }
});
