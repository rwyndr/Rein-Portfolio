const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
const currentYear = document.querySelector("#current-year");

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    }
  });
}

const revealTargets = document.querySelectorAll(
  ".service-card, .recent-project-card, .certification-card, .certification-stat",
);

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("reveal-ready");

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal", "is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12 },
  );

  revealTargets.forEach((target) => revealObserver.observe(target));
}

document.querySelectorAll("[data-project-preview]").forEach((preview) => {
  const slideButtons = [...preview.querySelectorAll("[data-slide-to]")];
  const slideLabel = preview.querySelector("[data-preview-label]");
  const firstSlideLabel = slideLabel ? slideLabel.textContent : "";

  const showSlide = (slide) => {
    const slideCount = slideButtons.length;
    const activeSlide = ((slide % slideCount) + slideCount) % slideCount;
    preview.dataset.slide = String(activeSlide);
    preview.classList.toggle("is-alternate", activeSlide !== 0);

    slideButtons.forEach((button, index) => {
      button.setAttribute("aria-pressed", String(index === activeSlide));
    });

    if (slideLabel) {
      slideLabel.textContent =
        activeSlide === 0 ? firstSlideLabel : slideLabel.dataset.previewLabelAlt;
    }
  };

  preview.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }

    const button = event.target.closest("button");
    if (!button || !preview.contains(button)) {
      return;
    }

    if (button.hasAttribute("data-slide-direction")) {
      showSlide(Number(preview.dataset.slide) + Number(button.dataset.slideDirection));
    } else if (button.hasAttribute("data-slide-to")) {
      showSlide(Number(button.dataset.slideTo));
    }
  });
});
