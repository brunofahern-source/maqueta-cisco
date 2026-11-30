/**
 * Efecto ScrollFade ligero inspirado en scrollfade.js (CSS Script)
 * Muestra los elementos con clase .scrollFade al entrar en el viewport.
 */
const fadeElements = document.getElementsByClassName("scrollFade");

function scrollFade() {
  const viewportBottom = window.scrollY + window.innerHeight;

  for (let i = 0; i < fadeElements.length; i++) {
    const elem = fadeElements[i];
    const rect = elem.getBoundingClientRect();
    const elemTop = rect.top + window.scrollY;
    const elemBottom = elemTop + elem.offsetHeight;

    // Si el elemento entra en la zona visible
    if (viewportBottom > elemTop + 60 && window.scrollY < elemBottom) {
      elem.classList.add("scrollFade--visible", "scrollFade--animate");
      elem.classList.remove("scrollFade--hidden");
    } else if (elemTop > viewportBottom) {
      // Permanece oculto hasta que el usuario baja hacia él
      elem.classList.add("scrollFade--hidden");
      elem.classList.remove("scrollFade--visible");
    }
  }
}

document.addEventListener("scroll", scrollFade);
window.addEventListener("resize", scrollFade);
document.addEventListener("DOMContentLoaded", scrollFade);