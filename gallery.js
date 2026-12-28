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

  // Add more projects below.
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

  // Add more other work below.
];

/* =====================================
   PAGE DETECTION
===================================== */

const isProjectsGallery = window.location.pathname.endsWith("projects.html");

const isOtherWorkGallery = window.location.pathname.endsWith("other-work.html");

const isGallery = isProjectsGallery || isOtherWorkGallery;

/* =====================================
   PANEL GENERATION
===================================== */

const projectsContainer = document.querySelector("#projects-container");

const otherWorkContainer = document.querySelector("#other-work-container");

function createPanels(items, container, category) {
  if (!container) return;

  container.replaceChildren();

  // Main website: only show the first three.
  // Gallery pages: show every item.
  const visibleItems = isGallery ? items : items.slice(0, 3);

  visibleItems.forEach((item) => {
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

/* =====================================
   GENERATE PANELS
===================================== */

if (isProjectsGallery) {
  createPanels(projects, projectsContainer, "projects");
} else if (isOtherWorkGallery) {
  createPanels(otherWork, otherWorkContainer, "other-work");
} else {
  createPanels(projects, projectsContainer, "projects");
  createPanels(otherWork, otherWorkContainer, "other-work");
}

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
