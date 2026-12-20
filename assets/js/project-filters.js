const filters = document.querySelector(".filters");
const queryInput = document.querySelector("#project-query");
const technologySelect = document.querySelector("#project-technology");
const results = document.querySelector(".results");
const quickFilters = document.querySelectorAll(".quick-filters button");

function normalize(value) {
  return value
    .toLocaleLowerCase("pl")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replaceAll("ł", "l");
}

const projects = Array.from(
  document.querySelectorAll(".project-list article"),
  (card) => ({
    card,
    searchText: normalize(card.innerText),
    technologies: Array.from(
      card.querySelectorAll(".project-stack .technology-link"),
      (item) => item.textContent.trim(),
    ),
  }),
);

const technologies = [
  ...new Set(projects.flatMap((project) => project.technologies)),
];
technologies.sort((first, second) => first.localeCompare(second, "pl"));
for (const technology of technologies) {
  technologySelect.add(new Option(technology, technology));
}

function updateProjects() {
  const terms = normalize(queryInput.value)
    .trim()
    .split(/\s+/u)
    .filter(Boolean);
  const technology = technologySelect.value;
  let visibleCount = 0;

  for (const project of projects) {
    const matchesQuery = terms.every((term) =>
      project.searchText.includes(term),
    );
    const matchesTechnology =
      !technology || project.technologies.includes(technology);
    project.card.hidden = !matchesQuery || !matchesTechnology;
    if (!project.card.hidden) visibleCount++;
  }

  for (const button of quickFilters) {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.technology === technology),
    );
  }
  results.classList.toggle("empty", visibleCount === 0);
  results.textContent = visibleCount
    ? window.portfolioLanguage === "en" ? `Projects: ${visibleCount} of ${projects.length}` : `Projekty: ${visibleCount} z ${projects.length}`
    : (window.portfolioLanguage === "en" ? "No projects match your filters." : "Brak projektów pasujących do filtrów.");
}

queryInput.addEventListener("input", updateProjects);
technologySelect.addEventListener("change", updateProjects);
filters.addEventListener("submit", (event) => event.preventDefault());
function clearFilters() {
  queryInput.value = "";
  technologySelect.value = "";
  updateProjects();
}

filters.addEventListener("reset", (event) => {
  event.preventDefault();
  clearFilters();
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
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    queryInput.value = "";
    technologySelect.value = link.dataset.technology;
    updateProjects();
    technologySelect.focus({ preventScroll: true });
    document.querySelector("#projekty").scrollIntoView();
  });
}

updateProjects();
filters.hidden = false;
results.hidden = false;
