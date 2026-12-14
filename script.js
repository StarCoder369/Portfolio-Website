const hoverSound = new Audio("Sounds/quick-hover.wav");
const clickSound = new Audio("Sounds/click.mp3");

hoverSound.volume = 0.01;
clickSound.volume = 0.1;

// Makes it so sound settings are remembered.
let soundsEnabled = localStorage.getItem("soundsEnabled") !== "false";

// Play sound function
function playSound(sound) {
  if (!soundsEnabled) return;

  sound.currentTime = 0;
  sound.play();
}

// Hover sounds
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("mouseenter", () => {
    playSound(hoverSound);
  });

  link.addEventListener("click", () => {
    playSound(clickSound);
  });
});

// Toggle for the sound
const soundToggle = document.querySelector("#sound-toggle");

function updateSoundToggle() {
  soundToggle.textContent = soundsEnabled ? "Sounds: ON" : "Sounds: OFF";
}

soundToggle.addEventListener("click", () => {
  soundsEnabled = !soundsEnabled;

  localStorage.setItem("soundsEnabled", soundsEnabled);

  updateSoundToggle();
});

updateSoundToggle();
