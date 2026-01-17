document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".fill").forEach(barra => {
    const valor = barra.dataset.valor;
    setTimeout(() => {
      barra.style.width = valor + "%";
    }, 700);
  });
});

