const canvas = document.getElementById("cielo");
const ctx = canvas.getContext("2d");
const sobre = document.getElementById("sobre");
const carta = document.getElementById("carta");
const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;
const EMOJIS = ["💖", "💕", "💗", "🌸", "😘", "💋", "🥰", "🎀", "✨"];
let particulas = [];
let ancho, alto;

function ajustar() {
  const dpr = window.devicePixelRatio || 1;
  ancho = innerWidth;
  alto = innerHeight;
  canvas.width = ancho * dpr;
  canvas.height = alto * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
addEventListener("resize", ajustar);
ajustar();

const azar = (min, max) => min + Math.random() * (max - min);

function caer(texto, x = azar(0, ancho), y = -20) {
  particulas.push({ texto, x, y, vx: azar(-.4, .4), vy: azar(.5, 1.6), g: 0, t: azar(12, 22) });
}

function explotar(x, y, cantidad = 70) {
  if (sinMovimiento) return;
  for (let i = 0; i < cantidad; i++) {
    particulas.push({
      texto: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      x, y, vx: azar(-6, 6), vy: azar(-11, 2), g: .18, t: azar(16, 34)
    });
  }
}

function animar() {
  ctx.clearRect(0, 0, ancho, alto);
  ctx.textAlign = "center";
  for (const p of particulas) {
    p.vy += p.g;
    p.x += p.vx;
    p.y += p.vy;
    ctx.font = `${p.t}px serif`;
    ctx.fillStyle = "#ffd1e1";
    ctx.fillText(p.texto, p.x, p.y);
  }
  particulas = particulas.filter(p => p.y < alto + 40);
  requestAnimationFrame(animar);
}

if (!sinMovimiento) {
  animar();
  setInterval(() => {
    if (document.hidden) return;
    caer(Math.random() < .7 ? "❄" : "💗");
  }, 250);
}

sobre.addEventListener("click", () => {
  sobre.disabled = true;
  sobre.classList.add("abierto");
  const r = sobre.getBoundingClientRect();
  explotar(r.left + r.width / 2, r.top + r.height / 2, 100);

  setTimeout(() => {
    document.getElementById("portada").hidden = true;
    carta.hidden = false;
    carta.focus({ preventScroll: true });
    scrollTo(0, 0);

    // Cada párrafo aparece al llegar a él
    const observador = new IntersectionObserver(entradas => {
      entradas.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          observador.unobserve(e.target);
        }
      });
    });
    carta.querySelectorAll("p").forEach(p => observador.observe(p));
  }, 1200);
});

document.getElementById("besos").addEventListener("click", e => {
  const r = e.target.getBoundingClientRect();
  explotar(r.left + r.width / 2, r.top, 80);
});
