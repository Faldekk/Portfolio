(() => {
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (preference.matches || !("IntersectionObserver" in window) || !Element.prototype.animate) return;

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (preference.matches) continue;
      entry.target.animate(
        [{ opacity: 0.5, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" }],
        { duration: 480, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
    }
  }, { threshold: 0.12 });

  document.querySelectorAll(
    ".featured-grid a, .project-row, .project-layout, .project-tech, .project-architecture, .stack, .portfolio-extras",
  ).forEach((element) => observer.observe(element));
})();
