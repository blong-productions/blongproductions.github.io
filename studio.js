const $ = selector => document.querySelector(selector);
const languages = document.querySelectorAll(".langs button");
const feature = $(".feature");
const vera = $(".vera");
const loopToggle = $(".loop-toggle");
const cinema = $("#cinema");
const hall = $("#hall");
const album = $("#album");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
let lang = "es";

function setLanguage(value) {
  lang = value === "en" ? "en" : "es";
  document.documentElement.lang = lang;
  document.title = "Blong Productions · " + (lang === "es" ? "Producciones audiovisuales" : "Audiovisual Productions") + " · 03:17";
  updateLoopToggle();
  languages.forEach(button => button.setAttribute("aria-pressed", button.lang === lang));
  document.querySelectorAll("[data-en]").forEach(element => {
    element.dataset.es ??= element.textContent;
    element.textContent = element.dataset[lang];
  });
  document.querySelectorAll("[data-label]").forEach(element => {
    element.dataset.original ??= element.getAttribute("aria-label");
    element.setAttribute("aria-label", lang === "es" ? element.dataset.original : element.dataset.label);
  });
}

try { setLanguage(localStorage.getItem("blong-productions-lang")) }
catch { setLanguage("es") }
languages.forEach(button => button.addEventListener("click", () => {
  setLanguage(button.lang);
  try { localStorage.setItem("blong-productions-lang", lang) }
  catch { /* Offline viewing also works without storage. */ }
}));

// The clip includes a three-second hold and a dissolve back to the opening shot.
function updateLoopToggle() {
  const paused = vera.paused;
  const label = paused
    ? (lang === "es" ? "Reproducir entrada" : "Play intro")
    : (lang === "es" ? "Pausar entrada" : "Pause intro");
  loopToggle.title = label;
  loopToggle.setAttribute("aria-label", label);
  loopToggle.querySelector("use").setAttribute("href", paused ? "#play" : "#pause");
}
vera.addEventListener("play", updateLoopToggle);
vera.addEventListener("pause", updateLoopToggle);
loopToggle.addEventListener("click", () => {
  if (vera.paused) vera.play().catch(updateLoopToggle);
  else vera.pause();
});

let introTimer;
function landOnTitle() {
  clearTimeout(introTimer);
  feature.classList.remove("before");
  if (!reduceMotion.matches) feature.classList.add("strike");
}
function intro() {
  clearTimeout(introTimer);
  feature.classList.remove("strike", "arrival");
  void feature.offsetWidth;
  feature.classList.add("before", "arrival");
  vera.muted = true;
  vera.currentTime = 0;
  introTimer = setTimeout(landOnTitle, 2250);
  vera.play().catch(() => {
    clearTimeout(introTimer);
    introTimer = setTimeout(landOnTitle, 700);
  });
}
vera.addEventListener("timeupdate", () => {
  if (vera.currentTime >= .56 && feature.classList.contains("before")) landOnTitle();
});
vera.addEventListener("ended", landOnTitle);
$(".replay-position .replay").addEventListener("click", () => {
  feature.scrollIntoView({block: "start", behavior: "instant"});
  intro();
});
vera.loop = !reduceMotion.matches;
if (vera.loop) intro();
reduceMotion.addEventListener("change", event => {
  vera.loop = !event.matches;
  if (event.matches) {
    vera.pause();
    landOnTitle();
    hall.pause();
  }
});

document.querySelectorAll("dialog").forEach(dialog => {
  dialog.querySelector(".close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const {left, right, top, bottom} = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
  });
});

function showFilm() {
  cinema.showModal();
  cinema.scrollTop = 0;
}
$(".intro .watch").addEventListener("click", showFilm);
$("#see-film").addEventListener("click", showFilm);
$("#watch-youtube").addEventListener("click", () => cinema.close());

const albums = {
  character: [
    ["luz",
      ["Dos luces, una misma cara", "Probé cómo cambiaba el gesto de Vera al pasar del azul de la habitación al ámbar del pasillo. Conservé sus pecas y sus ojos violetas en ambas luces."],
      ["Two lights, one face", "I explored how Vera’s expression changed between the cool blue bedroom and the amber hallway. I kept her freckles and violet eyes consistent in both."]],
    ["vistas",
      ["Vera de cuerpo entero", "El pelo cobrizo, la remera verde y los pies descalzos definen su silueta desde cada ángulo."],
      ["Vera from every angle", "Copper hair, a green shirt and bare feet define her silhouette from every angle."]],
    ["expresiones",
      ["Pruebas de expresión", "Probé cuánto podía contar Vera con los párpados y las cejas, desde la somnolencia hasta el sobresalto."],
      ["Expression studies", "I tested how much Vera could say with her eyelids and brows as she went from sleepy to startled."]]
  ],
  light: [
    ["pasillo",
      ["Una puerta al fondo", "La luz de la ventana atraviesa el pasillo. Entre las lámparas, la vista se va sola hacia la puerta."],
      ["A door at the far end", "Moonlight spills across the hallway. Between the lamps, your gaze drifts toward the door."]],
    ["ventana",
      ["Antes del portazo", "Las ramas y las cortinas se mueven con el viento. El primer indicio de que hay alguien más llega por el sonido."],
      ["Before the door slams", "Branches and curtains move in the wind. The first hint of another person comes through sound."]],
    ["dormitorio",
      ["Un minuto antes", "En el dormitorio casi todo es azul. Un único detalle rojo marca la hora en la mesa de luz."],
      ["One minute earlier", "Almost everything in the bedroom is blue. One small patch of red marks the time on the bedside table."]],
    ["lampara",
      ["La luz del pasillo", "Al otro lado de la puerta, el ámbar de las lámparas recorta la cara de Vera."],
      ["Hallway light", "On the other side of the door, amber light traces the contours of Vera’s face."]]
  ]
};
let currentAlbum, currentSlide;
function slide(n) {
  const slides = albums[currentAlbum];
  currentSlide = (n + slides.length) % slides.length;
  const item = slides[currentSlide];
  const [title, copy] = item[lang === "es" ? 1 : 2];
  $("#sheet").src = "assets/film/" + item[0] + ".webp?v=97";
  $("#sheet").alt = title;
  $(".caption b").textContent = title;
  $(".caption p").textContent = copy;
  $(".number").textContent = (currentSlide + 1) + " / " + slides.length;
}
function showAlbum(card, image) {
  currentAlbum = card.dataset.album;
  $("#sheet-title").textContent = card.querySelector("small").textContent;
  const index = albums[currentAlbum].findIndex(item => item[0] === image);
  slide(Math.max(0, index));
  album.showModal();
  album.scrollTop = 0;
}
document.querySelectorAll("[data-album]").forEach(card => card.addEventListener("click", () => showAlbum(card)));
$("#see-expressions").addEventListener("click", () => showAlbum($('[data-album="character"]'), "expresiones"));
$("#prev").addEventListener("click", () => slide(currentSlide - 1));
$("#next").addEventListener("click", () => slide(currentSlide + 1));
album.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") slide(currentSlide + 1);
  if (event.key === "ArrowLeft") slide(currentSlide - 1);
});

function throughTheDoor() {
  hall.muted = true;
  hall.currentTime = 0;
  hall.play().catch(() => { /* The still frame remains visible. */ });
}
$("#look").addEventListener("click", () => {
  $("#lens").showModal();
  if (!reduceMotion.matches) throughTheDoor();
});
$("#lens .replay").addEventListener("click", throughTheDoor);
$("#lens").addEventListener("close", () => hall.pause());
