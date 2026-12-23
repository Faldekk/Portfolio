(() => {
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const surprise = document.querySelector(".header-surprise");
  const flight = document.querySelector(".origami-flight");
  const crane = flight?.querySelector(".origami-flight-crane");

  if (surprise && flight && crane) {
    surprise.hidden = false;
    surprise.addEventListener("click", () => {
      if (preference.matches || !crane.animate || !CSS.supports("offset-path", 'path("M 0 0 L 10 10")')) {
        surprise.classList.toggle("is-revealed");
        return;
      }
      if (!flight.hidden) return;

      const rect = surprise.getBoundingClientRect();
      const startX = rect.left + rect.width / 2;
      const startY = rect.top + rect.height / 2;
      const width = document.documentElement.clientWidth;
      const height = window.innerHeight;
      const route = [
        "M " + startX + " " + startY,
        "C " + width * 0.18 + " " + height * 0.08 + ", " + width * 0.19 + " " + height * 0.82 + ", " + width * 0.4 + " " + height * 0.60,
        "S " + width * 0.68 + " " + height * 0.22 + ", " + width * 0.8 + " " + height * 0.42,
        "S " + width * 0.94 + " " + height * 0.56 + ", " + (width + 200) + " " + height * 0.20,
      ].join(" ");

      crane.style.offsetPath = 'path("' + route + '")';
      flight.hidden = false;
      surprise.classList.add("is-playing");

      const animation = crane.animate(
        [
          { offsetDistance: "0%", opacity: 0.35, transform: "scale(0.65)" },
          { offsetDistance: "9%", opacity: 1, transform: "scale(1)", offset: 0.09 },
          { offsetDistance: "100%", opacity: 1, transform: "scale(1)" },
        ],
        { duration: 4800, easing: "linear", fill: "forwards" },
      );

      const finish = () => {
        flight.hidden = true;
        surprise.classList.remove("is-playing");
        animation.cancel();
      };
      animation.finished.then(finish, finish);
    });
  }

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
