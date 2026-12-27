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

// Navigation sounds
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("mouseenter", () => playSound(hoverSound));
  link.addEventListener("click", () => playSound(clickSound));
});

// Sound toggle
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

// Prevent the browser from independently restoring scroll.
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

// Save scroll position before Live Server reloads the page.
window.addEventListener("pagehide", () => {
  sessionStorage.setItem("portfolioScrollY", window.scrollY);
});

/* =====================================
   PORTFOLIO CONTENT
===================================== */

const projects = [
  {
    id: "project-1",
    title: "Project One",
    description: "A short description of this project.",

    panelSections: [
      { heading: "Category", text: "Web Development" },
      { heading: "Status", text: "Completed" },
    ],

    popupSections: [
      {
        heading: "Overview",
        paragraphs: [
          "Write a longer description of your project here.",
          "You can add as many paragraphs as you want.",
        ],
      },
      {
        heading: "Features",
        bullets: ["First feature", "Second feature", "Third feature"],
      },
      {
        heading: "Technologies",
        paragraphs: ["HTML, CSS and JavaScript."],
      },
    ],
  },

  {
    id: "project-2",
    title: "Project Two",
    description: "Another project description.",

    panelSections: [{ heading: "Category", text: "Programming" }],

    popupSections: [
      {
        heading: "About",
        paragraphs: ["Information about the second project."],
      },
    ],
  },

  {
    id: "project-3",
    title: "My New Project",
    description: "A description of my new project.",

    panelSections: [
      { heading: "Language", text: "JavaScript" },
      { heading: "Status", text: "In Progress" },
    ],

    popupSections: [
      {
        heading: "Introduction",
        paragraphs: ["This is my new project.", "Here is another paragraph."],
      },
      {
        heading: "What I Made",
        bullets: ["Feature one", "Feature two", "Feature three"],
      },
      {
        heading: "Development",
        paragraphs: ["Some information about how I developed this."],
      },
    ],
  },
];

const otherWork = [
  {
    id: "work-1",
    title: "Other Work One",
    description: "A description of something else I've done.",

    panelSections: [{ heading: "Type", text: "Creative Work" }],

    popupSections: [
      {
        heading: "Overview",
        paragraphs: ["Describe your other work here."],
      },
    ],
  },
];

/* =====================================
   PANEL GENERATION
===================================== */

const projectsContainer = document.querySelector("#projects-container");
const otherWorkContainer = document.querySelector("#other-work-container");

function createPanels(items, container, category) {
  if (!container) {
    console.warn(`Missing container for ${category}`);
    return;
  }

  // Avoid duplicate panels if this function is called again.
  container.replaceChildren();

  items.forEach((item) => {
    const panel = document.createElement("button");

    panel.className = "project-card";
    panel.type = "button";
    panel.dataset.id = item.id;
    panel.dataset.category = category;

    const title = document.createElement("h3");
    title.textContent = item.title;

    const description = document.createElement("p");
    description.textContent = item.description;

    panel.append(title, description);

    (item.panelSections || []).forEach((section) => {
      const sectionElement = document.createElement("div");
      sectionElement.className = "panel-section";

      const heading = document.createElement("h4");
      heading.textContent = section.heading;

      const text = document.createElement("p");
      text.textContent = section.text;

      sectionElement.append(heading, text);
      panel.appendChild(sectionElement);
    });

    panel.addEventListener("click", () => openPopup(item));

    container.appendChild(panel);
  });
}

// Generate both sets of panels.
createPanels(projects, projectsContainer, "projects");
createPanels(otherWork, otherWorkContainer, "other-work");

/* =====================================
   POPUP SYSTEM
===================================== */

const popupOverlay = document.querySelector("#popup-overlay");
const popupContent = document.querySelector("#popup-content");
const popupClose = document.querySelector("#popup-close");

function openPopup(item) {
  if (!popupOverlay || !popupContent) return;

  popupContent.replaceChildren();

  const title = document.createElement("h2");
  title.id = "popup-title";
  title.textContent = item.title;

  const description = document.createElement("p");
  description.textContent = item.description;

  popupContent.append(title, description);

  (item.popupSections || []).forEach((section) => {
    const sectionElement = document.createElement("section");
    sectionElement.className = "popup-section";

    const heading = document.createElement("h3");
    heading.textContent = section.heading;

    sectionElement.appendChild(heading);

    (section.paragraphs || []).forEach((paragraph) => {
      const p = document.createElement("p");
      p.textContent = paragraph;
      sectionElement.appendChild(p);
    });

    if (section.bullets) {
      const list = document.createElement("ul");

      section.bullets.forEach((bullet) => {
        const li = document.createElement("li");
        li.textContent = bullet;
        list.appendChild(li);
      });

      sectionElement.appendChild(list);
    }

    popupContent.appendChild(sectionElement);
  });

  popupOverlay.classList.add("active");
  document.body.classList.add("popup-open");

  if (popupClose) popupClose.focus();
}

function closePopup() {
  if (!popupOverlay) return;

  popupOverlay.classList.remove("active");
  document.body.classList.remove("popup-open");
}

if (popupClose) {
  popupClose.addEventListener("click", closePopup);
}

if (popupOverlay) {
  popupOverlay.addEventListener("click", (event) => {
    if (event.target === popupOverlay) {
      closePopup();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && popupOverlay?.classList.contains("active")) {
    closePopup();
  }
});

/* =====================================
   RESTORE SCROLL AFTER CONTENT GENERATION
===================================== */

window.addEventListener("load", () => {
  const savedPosition = sessionStorage.getItem("portfolioScrollY");

  if (savedPosition === null) return;

  // Wait for the browser to finish laying out the generated panels.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      window.scrollTo(0, Number(savedPosition));
      sessionStorage.removeItem("portfolioScrollY");
    });
  });
});
