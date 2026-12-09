// JavaScript Interaction — William Yang (2026)
// Shared by all three pages of "Photographing the Moon".
// Each page feature checks that its elements exist before running,
// so one external script can serve every page.

/* ---------------------------------------------------------------
   1. COLOR MODE (all pages)
   Clicking the moon/sun icon switches between a light and a dark
   palette by toggling the "dark-mode" class on <html>. The palette
   itself lives in style.css as CSS custom properties. The choice is
   saved in localStorage so it carries over to the other pages.
---------------------------------------------------------------- */
const root = document.documentElement;
const modeToggle = document.querySelector("#mode-toggle");

function applyColorMode(mode) {
  if (mode === "dark") {
    root.classList.add("dark-mode");
    modeToggle.setAttribute("aria-label", "Switch to light mode");
    modeToggle.setAttribute("title", "Switch to light mode");
  } else {
    root.classList.remove("dark-mode");
    modeToggle.setAttribute("aria-label", "Switch to dark mode");
    modeToggle.setAttribute("title", "Switch to dark mode");
  }
}

function toggleColorMode() {
  const newMode = root.classList.contains("dark-mode") ? "light" : "dark";
  applyColorMode(newMode);
  localStorage.setItem("moon-color-mode", newMode);
}

if (modeToggle) {
  applyColorMode(localStorage.getItem("moon-color-mode") || "light");
  modeToggle.addEventListener("click", toggleColorMode);
}

/* ---------------------------------------------------------------
   2. TELECONVERTER PREVIEW (Overview page)
   Each button changes a CSS property (the photo's transform scale)
   to preview how much larger the Moon appears, and updates the text
   with the matching focal length and f-number.
---------------------------------------------------------------- */
const zoomButtons = document.querySelectorAll("[data-zoom]");
const moonPhoto = document.querySelector("#moon-photo");
const zoomReadout = document.querySelector("#zoom-readout");

function previewTeleconverter(event) {
  const button = event.currentTarget;
  const zoom = Number(button.dataset.zoom);

  // Change a CSS property: enlarge the photo inside its frame.
  moonPhoto.style.transform = "scale(" + zoom + ")";

  // Update page content: describe the lens combination.
  const focalLength = 400 * zoom;
  const fNumber = (2.8 * zoom).toFixed(1);
  const stopsLost = Math.round(Math.log2(zoom * zoom));
  let message = "Canon RF400mm alone: 400mm at f/2.8.";
  if (zoom > 1) {
    message = "With a " + zoom + "× extender: " + focalLength + "mm at about f/" +
      fNumber + ", losing " + stopsLost + (stopsLost === 1 ? " stop" : " stops") + " of light.";
  }
  zoomReadout.textContent = message;

  zoomButtons.forEach(function (b) {
    b.setAttribute("aria-pressed", b === button ? "true" : "false");
  });
}

if (moonPhoto && zoomReadout) {
  zoomButtons.forEach(function (button) {
    button.addEventListener("click", previewTeleconverter);
  });
}

/* ---------------------------------------------------------------
   3. PHASE PICKER (Planning by Phase page)
   Choosing a phase updates the description text and swaps in the
   matching shooting advice.
---------------------------------------------------------------- */
const phaseInfo = {
  crescent: {
    name: "Crescent",
    rating: "Great for detail",
    text: "A thin lit edge with long shadows along the terminator. Look for earthshine on the dark side shortly after sunset."
  },
  quarter: {
    name: "First quarter",
    rating: "Best for craters",
    text: "The terminator crosses the middle of the disk, so craters and mountains near the center cast the strongest shadows."
  },
  gibbous: {
    name: "Gibbous",
    rating: "Good balance",
    text: "Most of the disk is lit, but the terminator still shows texture along one edge. A good compromise between brightness and detail."
  },
  full: {
    name: "Full",
    rating: "Flat surface",
    text: "Sunlight comes from directly behind you, so shadows disappear. Use it for moonrise landscapes and the bright crater rays."
  },
  waning: {
    name: "Waning crescent",
    rating: "Early risers",
    text: "Rises before dawn. The shadows mirror the evening crescent, and the morning air is often calmer and sharper."
  }
};

const phaseButtons = document.querySelectorAll("[data-phase]");
const phaseName = document.querySelector("#phase-name");
const phaseRating = document.querySelector("#phase-rating");
const phaseText = document.querySelector("#phase-text");

function showPhase(event) {
  const button = event.currentTarget;
  const info = phaseInfo[button.dataset.phase];

  // Update page content with the chosen phase.
  phaseName.textContent = info.name;
  phaseRating.textContent = info.rating;
  phaseText.textContent = info.text;

  phaseButtons.forEach(function (b) {
    b.setAttribute("aria-pressed", b === button ? "true" : "false");
  });
}

if (phaseName && phaseText) {
  phaseButtons.forEach(function (button) {
    button.addEventListener("click", showPhase);
  });
}

/* ---------------------------------------------------------------
   4. SECTION FOCUS (Camera Settings page)
   Clicking a topic button highlights that section by changing its
   CSS border color and dims the others with CSS opacity.
---------------------------------------------------------------- */
const topicButtons = document.querySelectorAll("[data-topic]");
const topicSections = document.querySelectorAll(".topic");

function focusTopic(event) {
  const button = event.currentTarget;
  const chosen = button.dataset.topic;
  const showAll = chosen === "all";

  topicSections.forEach(function (section) {
    const match = showAll || section.id === chosen;
    section.style.opacity = match ? "1" : "0.35";
    section.style.borderLeftColor = match && !showAll ? "var(--nyu-purple)" : "transparent";
  });

  topicButtons.forEach(function (b) {
    b.setAttribute("aria-pressed", b === button ? "true" : "false");
  });
}

topicButtons.forEach(function (button) {
  button.addEventListener("click", focusTopic);
});
