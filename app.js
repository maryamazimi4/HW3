const video = document.getElementById("video");

const statusPill = document.getElementById("statusPill");

const playBtn = document.getElementById("playBtn");
const pauseBtn = document.getElementById("pauseBtn");
const rewindBtn = document.getElementById("rewindBtn");
const forwardBtn = document.getElementById("forwardBtn");
const muteBtn = document.getElementById("muteBtn");
const volSlider = document.getElementById("volSlider");

function setStatus(text) {
  statusPill.textContent = text;
}

function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n));
}

playBtn.addEventListener("click", async () => {
  try {
    await video.play();
  } catch (e) {
    setStatus("Play blocked");
    console.error(e);
  }
});

pauseBtn.addEventListener("click", () => {
  video.pause();
});

rewindBtn.addEventListener("click", () => {
  video.currentTime = Math.max(0, video.currentTime - 10);
});

forwardBtn.addEventListener("click", () => {
  video.currentTime = Math.min(video.duration || 1e9, video.currentTime + 10);
});

muteBtn.addEventListener("click", () => {
  video.muted = !video.muted;
  muteBtn.textContent = video.muted ? "Unmute" : "Mute";
  setStatus(video.muted ? "Muted" : (video.paused ? "Paused" : "Playing"));
});

volSlider.addEventListener("input", () => {
  video.volume = clamp(Number(volSlider.value), 0, 1);
  if (video.volume > 0) video.muted = false;
  muteBtn.textContent = video.muted ? "Unmute" : "Mute";
});

video.addEventListener("loadedmetadata", () => setStatus("Ready"));
video.addEventListener("play", () => setStatus(video.muted ? "Muted" : "Playing"));
video.addEventListener("pause", () => setStatus(video.muted ? "Muted" : "Paused"));
video.addEventListener("error", () => setStatus("Video error"));
