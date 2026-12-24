const hero = document.querySelector(".hero");
const compare = document.querySelector("#compare");
const posters = document.querySelectorAll(".poster");
const gallery = document.querySelector(".gallery");
const langButtons = document.querySelectorAll(".language button");
const filters = document.querySelectorAll(".filters button");
const dialog = document.querySelector("#sample");
const actions = dialog.querySelector(".actions");
let lang = "es";

function setPressed(button, on) {
  button.setAttribute("aria-pressed", String(on));
}

function compareLabel() {
  const pencil = hero.classList.contains("sketch");
  const labels = lang === "es" ? ["Ver boceto", "Ver a color"] : ["View sketch", "View in color"];
  setPressed(compare, pencil);
  compare.querySelector("span").textContent = labels[Number(pencil)];
  compare.querySelector("use").setAttribute("href", pencil ? "#paint" : "#pen");
}

function language(code) {
  lang = code === "en" ? "en" : "es";
  document.documentElement.lang = lang;
  document.title = "Blong Productions · " + (lang === "es" ? "Estudio de animación 2D" : "2D Animation Studio");
  langButtons.forEach(button => setPressed(button, button.lang === lang));
  document.querySelectorAll("[data-en]").forEach(item => {
    item.dataset.es ??= item.textContent;
    item.textContent = item.dataset[lang];
  });
  document.querySelectorAll("[data-label-en]").forEach(item => {
    item.dataset.labelEs ??= item.getAttribute("aria-label");
    item.setAttribute("aria-label", lang === "es" ? item.dataset.labelEs : item.dataset.labelEn);
  });
  posters.forEach(poster => {
    const excerpt = poster.querySelector(".excerpt");
    if (excerpt) excerpt.textContent = stories[poster.dataset.story][lang].lines[0];
  });
  compareLabel();
}

try { language(localStorage.getItem("blong-productions-lang")) }
catch { language("es") }

langButtons.forEach(button => button.addEventListener("click", () => {
  language(button.lang);
  try { localStorage.setItem("blong-productions-lang", lang) }
  catch { /* The page also works without browser storage. */ }
}));

compare.addEventListener("click", () => {
  hero.classList.toggle("sketch");
  compareLabel();
});

filters.forEach(button => button.addEventListener("click", () => {
  const active = button.dataset.filter;
  filters.forEach(other => setPressed(other, other === button));
  posters.forEach(poster => {
    poster.hidden = active !== "all" && poster.dataset.type !== active;
  });
  gallery.dataset.count = gallery.querySelectorAll(".poster:not([hidden])").length;
}));

function showStep(story, index, moveFocus = false) {
  const isChoice = story.choices && index === 0;
  const end = story.choices ? index !== 0 : index === story.lines.length - 1;
  const count = (index + 1) + " / " + story.lines.length;
  dialog.querySelector(".step").textContent = story.choices
    ? (isChoice ? story.step : (lang === "es" ? "Tu final" : "Your ending"))
    : story.step + "  " + count;
  dialog.querySelector(".fragment").textContent = story.lines[index];
  actions.replaceChildren();

  function option(label, target) {
    const button = document.createElement("button");
    button.textContent = label;
    button.addEventListener("click", () => showStep(story, target, true));
    actions.append(button);
  }
  if (isChoice) story.choices.forEach((choice, n) => option(choice, n + 1));
  else option(end ? story.restart : story.next, end ? 0 : index + 1);
  if (moveFocus) actions.firstElementChild.focus();
}

function openSample(poster) {
  const story = stories[poster.dataset.story][lang];
  dialog.querySelector(".still").src = poster.querySelector("img").src;
  dialog.querySelector("#kind").textContent = poster.querySelector(".format-name").textContent;
  dialog.querySelector("#sample-title").textContent = story.title;
  dialog.querySelector("#sample-mode").textContent = story.mode;
  showStep(story, 0);
  dialog.showModal();
  dialog.scrollTop = 0;
}

posters.forEach(poster => poster.addEventListener("click", () => openSample(poster)));
dialog.querySelector(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
