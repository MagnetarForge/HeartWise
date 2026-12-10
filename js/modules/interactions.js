// Shared page interactions: balanced plate, scroll progress, reveal and print.
export function initInteractions() {
  const plateCopy = {
    veg: "Fill half the plate with vegetables. Choose lauki, tori, kaddu, beans, carrots and other seasonal sabzi.",
    protein: "Add dal, chana, rajma or another suitable protein. Ask the doctor if kidney disease changes the right amount.",
    grain: "Choose whole-wheat roti or a small serving of rice. The right amount may change with other health needs."
  };

  document.querySelectorAll(".plateBtn").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".plateBtn").forEach((item) => item.setAttribute("aria-pressed", "false"));
      button.setAttribute("aria-pressed", "true");
      const explanation = document.getElementById("plateExplain");
      if (explanation) {
        explanation.textContent = plateCopy[button.dataset.plate] || "";
        explanation.classList.remove("is-updating");
        void explanation.offsetWidth;
        explanation.classList.add("is-updating");
      }
      document.querySelectorAll(".plate-zone").forEach((zone) => zone.classList.remove("is-active"));
      document.querySelector(`.zone-${button.dataset.plate}`)?.classList.add("is-active");
    });
  });

  const progress = document.getElementById("scrollProgress");
  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const percent = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = `${Math.min(100, Math.max(0, percent))}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  const revealTargets = document.querySelectorAll(
    "main section .sectionHead, .meal, .dayPanel, .foodPanel, .meatCard, .medicineBox, .rule, .habit, .alert"
  );
  revealTargets.forEach((element) => element.classList.add("reveal"));
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealTargets.forEach((element) => observer.observe(element));
  } else {
    revealTargets.forEach((element) => element.classList.add("is-visible"));
  }

  document.getElementById("printBtn")?.addEventListener("click", () => window.print());
}
