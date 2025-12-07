// scripts.js
// animações de scroll + parallax suave + feedback nos botões

document.addEventListener("DOMContentLoaded", () => {
  /* ===========================
     REVEAL ON SCROLL
  ============================ */
  const revelaveis = document.querySelectorAll(".js-reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visivel");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revelaveis.forEach((el) => observer.observe(el));

  /* ===========================
     PARALLAX LEVE
  ============================ */
  const parallaxEls = document.querySelectorAll(".js-parallax");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY || window.pageYOffset;
    parallaxEls.forEach((el) => {
      const velocidade = 0.08; // leve
      const desloc = scrollY * velocidade;
      el.style.transform = `translateY(${desloc}px)`;
    });
  });

  /* ===========================
     EFEITO NOS BOTÕES CTA
  ============================ */
  const ctas = document.querySelectorAll(".js-botao-cta");

  ctas.forEach((botao) => {
    botao.addEventListener("mousemove", (e) => {
      const rect = botao.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      botao.style.setProperty("--mx", `${x}px`);
      botao.style.setProperty("--my", `${y}px`);
    });

    botao.addEventListener("click", () => {
      botao.classList.add("clicado");
      setTimeout(() => botao.classList.remove("clicado"), 250);
    });
  });
});
