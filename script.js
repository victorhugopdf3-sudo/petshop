document.addEventListener("DOMContentLoaded", () => {

  // =================================
  // CONFIGURAÇÕES DO PET SHOP
  // =================================

  const CONFIG = {
    whatsapp: "5584999999999",
    nome: "Pata & Pelo Pet Shop"
  };

  // =================================
  // MENSAGENS DA PÁGINA INICIAL
  // =================================

  const descriptions = [
    "Muito mais que um pet shop: um espaço de carinho, cuidado e felicidade para quem faz parte da sua família.",

    "Banho, tosa e atenção especial para deixar seu melhor amigo confortável e feliz.",

    "Produtos, carinho e cuidados pensados para acompanhar cada fase da vida do seu companheiro.",

    "Aqui, cada rabinho abanando e cada ronronar fazem parte da nossa alegria!"
  ];

  let currentDescription = 0;

  const heroDescription =
    document.getElementById("heroDescription");

  if (heroDescription) {
    setInterval(() => {

      heroDescription.classList.add("changing");

      setTimeout(() => {

        currentDescription =
          (currentDescription + 1) % descriptions.length;

        heroDescription.textContent =
          descriptions[currentDescription];

        heroDescription.classList.remove("changing");

      }, 350);

    }, 4500);
  }

  // =================================
  // MENU PARA CELULAR
  // =================================

  const menuToggle =
    document.getElementById("menuToggle");

  const navLinks =
    document.getElementById("navLinks");

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

      const aberto =
        navLinks.classList.toggle("active");

      menuToggle.classList.toggle("active");

      menuToggle.setAttribute(
        "aria-expanded",
        String(aberto)
      );

    });

    navLinks.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute(
          "aria-expanded",
          "false"
        );

      });

    });

  }

  // =================================
  // ANO AUTOMÁTICO
  // =================================

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // =================================
  // WHATSAPP
  // =================================

  const mensagem =
    `Olá! Gostaria de conhecer os serviços do ${CONFIG.nome}.`;

  const linkWhatsApp =
    `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensagem)}`;

  document.querySelectorAll(".whatsapp-button").forEach(button => {
    button.href = linkWhatsApp;
  });

});