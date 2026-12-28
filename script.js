/* =====================================
   SOUND SYSTEM
===================================== */

const hoverSound = new Audio("Sounds/quick-hover.wav");
const clickSound = new Audio("Sounds/click.mp3");

hoverSound.volume = 0.01;
clickSound.volume = 0.1;

let soundsEnabled = localStorage.getItem("soundsEnabled") === "true";

function playSound(sound) {
  if (!soundsEnabled) return;

  sound.currentTime = 0;
  sound.play().catch(() => {});
}

/* =====================================
   NAVIGATION SOUNDS
===================================== */

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("mouseenter", () => {
    playSound(hoverSound);
  });

  link.addEventListener("click", () => {
    playSound(clickSound);
  });
});

/* =====================================
   SOUND TOGGLE
===================================== */

const soundToggle = document.querySelector("#sound-toggle");

function updateSoundToggle() {
  if (!soundToggle) return;

  soundToggle.textContent = soundsEnabled ? "SOUNDS: ON" : "SOUNDS: OFF";
}

if (soundToggle) {
  soundToggle.addEventListener("click", () => {
    soundsEnabled = !soundsEnabled;

    localStorage.setItem("soundsEnabled", soundsEnabled);

    updateSoundToggle();
  });
}

updateSoundToggle();

/* =====================================
   SCROLL POSITION RESTORATION
===================================== */

// Disable the browser's automatic scroll restoration.
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

const isGalleryPage =
  window.location.pathname.endsWith("projects.html") ||
  window.location.pathname.endsWith("other-work.html");

// Save scroll position before Live Server reloads.
if (!isGalleryPage) {
  window.addEventListener("pagehide", () => {
    sessionStorage.setItem("portfolioScrollY", window.scrollY);
  });
}

// Restore scroll position or navigate to the URL hash.
if (!isGalleryPage) {
  window.addEventListener("pageshow", async () => {
    // Wait for custom fonts to finish loading.
    if (document.fonts) {
      await document.fonts.ready;
    }

    // Wait for the browser to finish rendering.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        // If the URL contains a section ID,
        // prioritize that over saved scroll position.
        if (window.location.hash) {
          const target = document.querySelector(window.location.hash);

          if (target) {
            target.scrollIntoView({
              behavior: "instant",
              block: "start",
            });
          }
        } else {
          // Otherwise restore the previous position.
          const savedPosition = sessionStorage.getItem("portfolioScrollY");

          if (savedPosition !== null) {
            window.scrollTo({
              top: Number(savedPosition),
              behavior: "instant",
            });
          }
        }

        // Clear saved position after restoration.
        sessionStorage.removeItem("portfolioScrollY");
      });
    });
  });
}
