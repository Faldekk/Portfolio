const filters = document.querySelector(".filters");
const queryInput = document.querySelector("#project-query");
const technologySelect = document.querySelector("#project-technology");
const results = document.querySelector(".results");
const quickFilters = document.querySelectorAll(".quick-filters button");
const carousel = document.querySelector("#project-carousel");
const carouselControls = document.querySelector(".carousel-controls");
const carouselPosition = document.querySelector(".carousel-position");
const previousProject = document.querySelector(".carousel-prev");
const nextProject = document.querySelector(".carousel-next");
const isEnglish = window.portfolioLanguage === "en";
const projectViewSwitch = document.querySelector(".project-view");
const projectViewButtons = projectViewSwitch.querySelectorAll("button");
let projectView = "carousel";

try {
  if (localStorage.getItem("portfolio-project-view") === "stack") {
    projectView = "stack";
  }
} catch {
  // The selected view still works when storage is unavailable.
}

if (isEnglish) {
  carousel.setAttribute("aria-label", "Project carousel");
  carouselControls.setAttribute("aria-label", "Carousel navigation");
  previousProject.setAttribute("aria-label", "Previous project");
  nextProject.setAttribute("aria-label", "Next project");
  projectViewSwitch.setAttribute("aria-label", "Project view");
  projectViewButtons[0].textContent = "Carousel";
  projectViewButtons[1].textContent = "List";
}

function normalize(value) {
  return value
    .toLocaleLowerCase(isEnglish ? "en" : "pl")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replaceAll("ł", "l");
}

const projects = Array.from(carousel.querySelectorAll("article"), (card) => ({
  card,
  searchText: normalize(card.innerText),
  technologies: Array.from(
    card.querySelectorAll(".project-stack .technology-link"),
    (item) => item.dataset.technology,
  ),
}));

const technologies = [
  ...new Set(projects.flatMap((project) => project.technologies)),
];
technologies.sort((first, second) =>
  first.localeCompare(second, isEnglish ? "en" : "pl"),
);
for (const technology of technologies) {
  technologySelect.add(new Option(technology, technology));
}

let visibleProjects = projects;
let cardStep = 0;
let cardsPerView = 1;

function updateCarouselControls() {
  const maxScroll = Math.max(0, carousel.scrollWidth - carousel.clientWidth);
  carouselControls.hidden = projectView === "stack" || maxScroll < 2;
  previousProject.disabled = carousel.scrollLeft < 2;
  nextProject.disabled = carousel.scrollLeft >= maxScroll - 2;

  const count = visibleProjects.length;
  const lastStart = Math.max(0, count - cardsPerView);
  const position = cardStep > 0 ? Math.round(carousel.scrollLeft / cardStep) : 0;
  const first = Math.min(Math.max(0, position), lastStart) + 1;
  const last = Math.min(first + cardsPerView - 1, count);
  const range = first === last ? String(first) : `${first}–${last}`;
  carouselPosition.textContent = count ? `${range} / ${count}` : "";
}

function updateCarouselLayout() {
  if (projectView === "stack") {
    cardStep = 0;
    updateCarouselControls();
    return;
  }

  const style = getComputedStyle(carousel);
  const firstCard = visibleProjects[0]?.card;
  cardsPerView = Number(style.getPropertyValue("--cards-per-view")) || 1;
  cardStep = firstCard
    ? firstCard.getBoundingClientRect().width + parseFloat(style.columnGap)
    : 0;
  updateCarouselControls();
}

function scrollToProject(left) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  carousel.scrollTo({
    left,
    behavior: reducedMotion ? "auto" : "smooth",
  });
}

function moveCarousel(direction) {
  if (!cardStep) return;
  const position = Math.round(carousel.scrollLeft / cardStep);
  scrollToProject((position + direction) * cardStep);
}

previousProject.addEventListener("click", () => moveCarousel(-1));
nextProject.addEventListener("click", () => moveCarousel(1));
carousel.addEventListener("scroll", updateCarouselControls, { passive: true });

if ("ResizeObserver" in window) {
  const carouselResize = new ResizeObserver(updateCarouselLayout);
  carouselResize.observe(carousel);
} else {
  window.addEventListener("resize", updateCarouselLayout);
}

carousel.addEventListener("keydown", (event) => {
  if (event.target !== carousel || projectView !== "carousel") return;
  switch (event.key) {
    case "ArrowLeft":
      event.preventDefault();
      moveCarousel(-1);
      break;
    case "ArrowRight":
      event.preventDefault();
      moveCarousel(1);
      break;
    case "Home":
      event.preventDefault();
      scrollToProject(0);
      break;
    case "End":
      event.preventDefault();
      scrollToProject(carousel.scrollWidth);
      break;
  }
});

// Touchscreens and trackpads use the native horizontal scrolling.
let drag = null;
let suppressClick = false;

carousel.addEventListener("pointerdown", (event) => {
  suppressClick = false;
  if (
    event.pointerType !== "mouse" ||
    event.button !== 0 ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.altKey ||
    event.target.closest(".technology-link") ||
    carouselControls.hidden
  ) {
    return;
  }

  drag = {
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    startScroll: carousel.scrollLeft,
    moving: false,
  };
});

carousel.addEventListener("pointermove", (event) => {
  if (!drag || drag.pointerId !== event.pointerId) return;

  const delta = event.clientX - drag.startX;
  if (!drag.moving) {
    if (Math.abs(delta) < 8) return;
    if (Math.abs(delta) < Math.abs(event.clientY - drag.startY)) {
      drag = null;
      return;
    }
    drag.moving = true;
    suppressClick = true;
    carousel.classList.add("is-dragging");
    carousel.setPointerCapture(event.pointerId);
  }

  event.preventDefault();
  carousel.scrollLeft = drag.startScroll - delta;
});

function finishDrag(event) {
  if (!drag || drag.pointerId !== event.pointerId) return;

  const wasMoving = drag.moving;
  drag = null;

  if (wasMoving) {
    const target = cardStep
      ? Math.round(carousel.scrollLeft / cardStep) * cardStep
      : carousel.scrollLeft;
    carousel.classList.remove("is-dragging");
    if (carousel.hasPointerCapture(event.pointerId)) {
      carousel.releasePointerCapture(event.pointerId);
    }
    scrollToProject(target);
  }
}

carousel.addEventListener("pointerup", finishDrag);
carousel.addEventListener("pointercancel", finishDrag);
carousel.addEventListener("lostpointercapture", finishDrag);
carousel.addEventListener("pointerleave", () => {
  if (drag && !drag.moving) drag = null;
});
carousel.addEventListener("dragstart", (event) => event.preventDefault());
carousel.addEventListener("click", (event) => {
  if (suppressClick && event.detail !== 0) {
    event.preventDefault();
    event.stopPropagation();
    suppressClick = false;
  }
}, true);

function setProjectView(view) {
  const changed = projectView !== view;
  projectView = view;
  const isStack = view === "stack";
  carousel.classList.toggle("is-stack", isStack);
  carousel.setAttribute("aria-label", isStack
    ? (isEnglish ? "Project list" : "Lista projektów")
    : (isEnglish ? "Project carousel" : "Karuzela projektów"));
  carousel.tabIndex = isStack ? -1 : 0;

  for (const button of projectViewButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.projectView === view));
  }

  carousel.scrollLeft = 0;
  updateCarouselLayout();

  if (changed && carousel.animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    carousel.animate([{ opacity: 0.55 }, { opacity: 1 }], { duration: 270, easing: "ease-out" });
  }

  try {
    localStorage.setItem("portfolio-project-view", view);
  } catch {
    // The current page still reflects the selected view.
  }
}

for (const button of projectViewButtons) {
  button.addEventListener("click", () => setProjectView(button.dataset.projectView));
}
function updateProjects() {
  const terms = normalize(queryInput.value)
    .trim()
    .split(/\s+/u)
    .filter(Boolean);
  const technology = technologySelect.value;

  visibleProjects = projects.filter((project) => {
    const matchesQuery = terms.every((term) => project.searchText.includes(term));
    const matchesTechnology =
      !technology || project.technologies.includes(technology);
    const matches = matchesQuery && matchesTechnology;
    project.card.hidden = !matches;
    return matches;
  });

  for (const button of quickFilters) {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.technology === technology),
    );
  }

  const count = visibleProjects.length;
  carousel.hidden = count === 0;
  carousel.scrollLeft = 0;
  updateCarouselLayout();

  results.classList.toggle("empty", count === 0);
  if (count) {
    results.textContent = isEnglish
      ? `Projects: ${count} of ${projects.length}`
      : `Projekty: ${count} z ${projects.length}`;
  } else {
    results.textContent = isEnglish
      ? "No projects match your filters."
      : "Brak projektów pasujących do filtrów.";
  }
}

queryInput.addEventListener("input", updateProjects);
technologySelect.addEventListener("change", updateProjects);
filters.addEventListener("submit", (event) => event.preventDefault());
filters.addEventListener("reset", (event) => {
  event.preventDefault();
  queryInput.value = "";
  technologySelect.value = "";
  updateProjects();
});

for (const button of quickFilters) {
  button.addEventListener("click", () => {
    technologySelect.value = button.dataset.technology;
    updateProjects();
  });
}

const requestedTechnology = new URLSearchParams(window.location.search).get(
  "technology",
);
if (technologies.includes(requestedTechnology)) {
  technologySelect.value = requestedTechnology;
}

for (const link of document.querySelectorAll(".technology-link")) {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    queryInput.value = "";
    technologySelect.value = link.dataset.technology;
    updateProjects();
    technologySelect.focus({ preventScroll: true });
    document.querySelector("#projekty").scrollIntoView();
  });
}

setProjectView(projectView);
updateProjects();
projectViewSwitch.hidden = false;
filters.hidden = false;
results.hidden = false;
