// scripts.js
// reveal on scroll + parallax + micro efeito em botões principais

document.addEventListener("DOMContentLoaded", () => {
  /* REVEAL ON SCROLL */
  const revealEls = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal--visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  /* PARALLAX SUAVE */
  const parallaxEls = document.querySelectorAll(".parallax");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY || window.pageYOffset;
    parallaxEls.forEach((el) => {
      const speed = 0.08;
      const offset = scrollY * speed;
      el.style.transform = `translateY(${offset}px)`;
    });
  });

  /* EFEITO NOS BOTÕES CTA */
  const ctaButtons = document.querySelectorAll(".button--primary.button--cta");

  ctaButtons.forEach((button) => {
    button.addEventListener("mousemove", (event) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      button.style.setProperty("--mx", `${x}px`);
      button.style.setProperty("--my", `${y}px`);
    });

    button.addEventListener("click", () => {
      button.classList.add("button--clicked");
      setTimeout(() => button.classList.remove("button--clicked"), 200);
    });
  });
});
