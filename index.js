document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("portada");
  const contenedorg = document.getElementById("portada_g");

  setTimeout(() => {
    contenedor.classList.add("portada2");
  }, 100);
  setTimeout(() => {
    contenedorg.classList.add("portada2g");
  }, 200);
});


document.addEventListener("DOMContentLoaded", () => {
  const botonMenu = document.getElementById("boton_menu");
  const menu = document.getElementById("menu");

  botonMenu.addEventListener("click", () => {
    // Intercambia las clases (las pone si no están, las quita si ya están)
    menu.classList.toggle("bar_cont_botono_mostrado");
    botonMenu.classList.toggle("rotated");

  });

  const botonMenu2 = document.getElementById("boton_menu2");
  const menu2 = document.getElementById("menu2");
  botonMenu2.addEventListener("click", () => {
    // Intercambia las clases (las pone si no están, las quita si ya están)
    menu2.classList.toggle("bar_cont_botono_mostrado");
    botonMenu2.classList.toggle("rotated");

  });
});


document.addEventListener("DOMContentLoaded", () => {
  const footer = document.createElement("footer");


  footer.innerHTML = `
    <div class="fool rowdies-regular" style="font-size: 1.1rem">
        No intentes enamorarte de tu arte. ¡Enamórate de tu proceso! Eso es lo que te diferenciará siempre de otras personas.
    </div>
  `;

  document.body.appendChild(footer);
});