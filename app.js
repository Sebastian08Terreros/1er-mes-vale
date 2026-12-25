const audio = document.querySelector("#main-audio");
const status = document.querySelector("#music-status");
let startRequest;
async function startMusic() {
 if (!audio || !audio.paused) return;
 if (startRequest) return startRequest;
 startRequest = audio.play().catch(() => {
  status.textContent = "El celular bloqueó el inicio automático. Toca una vez cualquier parte de la página para iniciar la canción.";
 }).finally(() => { startRequest = undefined; });
 return startRequest;
}
audio.addEventListener("play", () => {
 status.textContent = "La canción sigue mientras recorres las postales.";
});
audio.addEventListener("ended", () => { if (audio.loop) startMusic(); });
document.addEventListener("pointerdown", startMusic, { once: true });
startMusic();
