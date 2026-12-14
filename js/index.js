(() => {
  "use strict";

  // ===== CONFIGURACIÓN =====
  // true  = reproducir el video también en móviles
  // false = en móviles se muestra solo la imagen de respaldo (ahorra datos y batería)
  const VIDEO_EN_MOVIL = true;

  // Índice de cada enlace para la entrada escalonada (stagger).
  // Así puedes añadir o quitar tarjetas en el HTML sin tocar nada más.
  document.querySelectorAll(".menu .card").forEach((card, i) => {
    card.style.setProperty("--i", i);
  });

  const video = document.getElementById("bg-video");
  if (!video) return;

  const reducirMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pantallaPequena = matchMedia("(max-width: 768px)").matches;
  const ahorroDatos = navigator.connection && navigator.connection.saveData;

  // Sin video: se quita la fuente y el navegador muestra el poster.
  if (reducirMovimiento || ahorroDatos || (pantallaPequena && !VIDEO_EN_MOVIL)) {
    video.pause();
    video.removeAttribute("autoplay");
    video.querySelectorAll("source").forEach((s) => s.remove());
    video.load();
    return;
  }

  const reproducir = () => {
    const promesa = video.play();
    if (promesa && promesa.catch) {
      // Si el móvil bloquea el autoplay (p. ej. modo de bajo consumo en iPhone),
      // el video arranca con el primer toque en la pantalla.
      promesa.catch(() => {
        document.addEventListener("touchstart", reproducir, { once: true, passive: true });
      });
    }
  };

  video.muted = true; // algunos móviles lo exigen como propiedad, no solo como atributo
  reproducir();

  // Pausa el video cuando la pestaña no está visible.
  document.addEventListener("visibilitychange", () => {
    document.hidden ? video.pause() : reproducir();
  });
})();
