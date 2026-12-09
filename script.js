// Ouverture et fermeture du menu sur téléphone
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const ouvert = navigation.classList.toggle("open");

  menuButton.setAttribute("aria-expanded", ouvert);
});

// Fermeture du menu après avoir choisi une rubrique
navigation.querySelectorAll("a").forEach((lien) => {
  lien.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});
