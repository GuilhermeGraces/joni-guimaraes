// Abre e fecha o menu no celular
const botao = document.querySelector(".menu-botao");
const menu = document.querySelector(".menu");

botao.addEventListener("click", () => {
  menu.classList.toggle("aberto");
});

// Fecha o menu ao clicar em um link
document.querySelectorAll(".menu a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("aberto");
  });
});
