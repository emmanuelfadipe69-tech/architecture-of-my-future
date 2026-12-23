
/* =========================================
   THE ARCHITECTURE OF MY FUTURE
   FIELD NOTES 001
   INTERACTION + MOTION SYSTEM
========================================= */

"use strict";

/* -----------------------------------------
   00. UTILITIES
----------------------------------------- */

const $ = (selector, root = document) =>
  root.querySelector(selector);

const $$ = (selector, root = document) =>
  [...root.querySelectorAll(selector)];

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const safeFocus = element => {
  if (element && typeof element.focus === "function") {
    element.focus({ preventScroll: true });
  }
};

/* -----------------------------------------
   01. BLUEPRINT LAYERS
----------------------------------------- */

const layerContent = {
  vision: {
    index: "LAYER / 01",
    overline: "THE NORTH STAR",
    title: "Build things that matter.",
    copy: "I am drawn to the space where engineering, computing, and real human problems meet. The goal is not to collect titles; it is to develop the ability to turn ideas into useful things.",
    tags: ["INVENTION", "USEFULNESS", "LONG-TERM THINKING"]
  },

  foundations: {
    index: "LAYER / 02",
    overline: "THE LOAD-BEARING STRUCTURE",
    title: "Learn how the world works.",
    copy: "Mathematics, physics, mechanics, computing, communication, and clear thinking. A strong foundation makes it possible to move between the physical world and the digital one without guessing.",
    tags: ["MATHEMATICS", "PHYSICS", "COMPUTING", "SYSTEMS"]
  },

  capabilities: {
    index: "LAYER / 03",
    overline: "THE TOOLS OF THE BUILDER",
    title: "Turn knowledge into capability.",
    copy: "Design, programming, prototyping, research, product thinking, and collaboration. Knowledge becomes powerful when I can use it to make, test, explain, and improve something.",
    tags: ["ENGINEERING", "SOFTWARE", "DESIGN", "LEADERSHIP"]
  },

  work: {
    index: "LAYER / 04",
    overline: "EVIDENCE, NOT JUST INTENTION",
    title: "Make ideas real. Then improve them.",
    copy: "Projects are experiments. AquaVanguard explores how communities can report water-source concerns and how reports might be reviewed. A CBT platform explores more adaptable exam practice. Each prototype should teach me what to build better next.",
    tags: ["AQUAVANGUARD", "CBT PLATFORM", "PROTOTYPES", "FEEDBACK"]
  }
};

const layerButtons = $$(".layer-button");
const layerDetail = $(".layer-detail");

function renderLayer(key, focus = false) {
  const data = layerContent[key];

  if (!data || !layerDetail) return;

  layerButtons.forEach(button => {
    const active = button.dataset.layer === key;

    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
  });

  const index = $("#detail-index");
  const overline = $("#detail-overline");
  const title = $("#detail-title");
  const copy = $("#detail-copy");
  const tags = $("#detail-tags");
  const symbol = $("#detail-symbol .symbol-core");

  if (index) index.textContent = data.index;
  if (overline) overline.textContent = data.overline;
  if (title) title.textContent = data.title;
  if (copy) copy.textContent = data.copy;
  if (symbol) symbol.textContent = data.index.slice(-2);

  if (tags) {
    tags.replaceChildren(
      ...data.tags.map(tag => {
        const span = document.createElement("span");
        span.textContent = tag;
        return span;
      })
    );
  }

  layerDetail.classList.remove("is-changing");

  requestAnimationFrame(() => {
    layerDetail.classList.add("is-changing");
  });

  if (focus) {
    safeFocus(
      layerButtons.find(
        button => button.dataset.layer === key
      )
    );
  }
}

layerButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    renderLayer(button.dataset.layer);
  });

  button.addEventListener("keydown", event => {
    let next = index;

    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        next = (index + 1) % layerButtons.length;
        break;

      case "ArrowUp":
      case "ArrowLeft":
        next = (index - 1 + layerButtons.length) %
          layerButtons.length;
        break;

      case "Home":
        next = 0;
        break;

      case "End":
        next = layerButtons.length - 1;
        break;

      default:
        return;
    }

    event.preventDefault();

    renderLayer(
      layerButtons[next].dataset.layer,
      true
    );
  });
});

/* -----------------------------------------
   02. CONNECTED SYSTEMS MAP
----------------------------------------- */

const systems = {
  core: [
    "THE BUILDER",
    "The connecting skill is systems thinking: seeing how parts influence each other, then deciding what to test or build next."
  ],

  engineering: [
    "ENGINEERING / PHYSICAL SYSTEMS",
    "Mechanical engineering helps explain forces, motion, energy, materials, and machines. It gives ideas a connection to the physical world."
  ],

  computing: [
    "COMPUTING / DIGITAL SYSTEMS",
    "Computer science gives a way to model problems, process information, automate tasks, and build tools that can reach many people."
  ],

  enterprise: [
    "ENTREPRENEURSHIP / VALUE SYSTEMS",
    "A useful invention still needs people, trust, distribution, a sustainable model, and a team capable of improving it."
  ],

  impact: [
    "REAL-WORLD PROBLEMS / PURPOSE",
    "A strong starting point is a real problem. Listening to people and understanding the context helps keep technology useful instead of building for its own sake."
  ]
};

const systemNodes = $$(".system-node");
const systemReadoutLabel = $("#system-readout-label");
const systemReadoutCopy = $("#system-readout-copy");
const systemReadout = $(".system-readout");

function selectSystem(button, focus = false) {
  if (!button) return;

  const data = systems[button.dataset.system];

  if (!data) return;

  systemNodes.forEach(node => {
    const selected = node === button;

    node.classList.toggle("selected", selected);
    node.setAttribute("aria-pressed", String(selected));
  });

  if (systemReadoutLabel) {
    systemReadoutLabel.textContent = data[0];
  }

  if (systemReadoutCopy) {
    systemReadoutCopy.textContent = data[1];
  }

  systemReadout?.classList.remove("is-updating");

  requestAnimationFrame(() => {
    systemReadout?.classList.add("is-updating");
  });

  if (focus) safeFocus(button);
}

systemNodes.forEach((button, index) => {
  button.setAttribute(
    "aria-pressed",
    String(button.classList.contains("selected"))
  );

  button.addEventListener("click", () => {
    selectSystem(button);
  });

  button.addEventListener("keydown", event => {
    let next = index;

    if (event.key === "ArrowRight" ||
        event.key === "ArrowDown") {
      next = (index + 1) % systemNodes.length;
    } else if (
      event.key === "ArrowLeft" ||
      event.key === "ArrowUp"
    ) {
      next = (index - 1 + systemNodes.length) %
        systemNodes.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = systemNodes.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    selectSystem(systemNodes[next], true);
  });
});

/* -----------------------------------------
   03. DECISION ENGINE
   Ten tokens are conserved on every change.
----------------------------------------- */

const allocation = {
  learning: 3,
  building: 3,
  exploring: 2,
  rest: 2
};

const allocationNames = Object.keys(allocation);
const tokenTotal = 10;

const allocationResult = $(".allocation-result");

function getAllocationTotal() {
  return allocationNames.reduce(
    (sum, key) => sum + allocation[key],
    0
  );
}

function chooseDonor(target) {
  return allocationNames
    .filter(key => key !== target && allocation[key] > 0)
    .sort((a, b) => allocation[b] - allocation[a])[0];
}

function chooseReceiver(target) {
  return allocationNames
    .filter(key => key !== target)
    .sort((a, b) => allocation[a] - allocation[b])[0];
}

function describeAllocation() {
  const total = getAllocationTotal();
  const totalElement = $("#token-total");

  if (totalElement) {
    totalElement.textContent = total;
  }

  allocationNames.forEach(key => {
    const valueElement = $(`#${key}-value`);
    const meterElement = $(`#meter-${key}`);

    if (valueElement) {
      valueElement.textContent = allocation[key];
    }

    if (meterElement) {
      meterElement.style.width =
        `${allocation[key] / tokenTotal * 100}%`;
    }
  });

  $$(".stepper button").forEach(button => {
    const target = button.dataset.target;
    const change = Number(button.dataset.change);

    if (!allocationNames.includes(target)) return;

    if (change < 0) {
      button.disabled = allocation[target] <= 0;
    } else {
      button.disabled = !allocationNames.some(
        key => key !== target && allocation[key] > 0
      );
    }
  });

  let label = "A BALANCED FOUNDATION";
  let title = "Make room for both learning and making.";
  let copy = "Your current model gives learning and building equal weight, while leaving space to explore and recover. A balanced plan can help you keep momentum without treating every week like a sprint.";

  if (allocation.rest === 0) {
    label = "RECOVERY HAS NO SPACE";
    title = "A plan needs room to recover.";
    copy = "This allocation leaves no tokens for rest and life. That may look productive on paper, but a sustainable plan needs recovery, relationships, and ordinary life too.";

  } else if (allocation.learning >= 5) {
    label = "FOUNDATION-FIRST MODEL";
    title = "Investing heavily in understanding.";
    copy = "You are prioritising fundamentals. That can make future work stronger, but remember to apply what you learn through small experiments and projects.";

  } else if (allocation.building >= 5) {
    label = "MAKER-HEAVY MODEL";
    title = "Learning by making and iterating.";
    copy = "You are giving projects a lot of room. Building teaches quickly, but make time to understand why something works so you can improve it rather than only patching it.";

  } else if (allocation.exploring >= 4) {
    label = "DISCOVERY-HEAVY MODEL";
    title = "Keeping possibilities open.";
    copy = "Exploration helps uncover better questions and opportunities. Give some of those discoveries a chance to become focused learning or a real prototype.";

  } else if (allocation.rest >= 4) {
    label = "RECOVERY-FOCUSED MODEL";
    title = "Protecting the energy to continue.";
    copy = "You are deliberately making room for recovery and life outside work. Rest supports attention, learning, and long-term consistency.";

  } else if (
    allocationNames.filter(key => allocation[key] >= 4).length >= 2
  ) {
    label = "MULTIPLE PRIORITIES";
    title = "Several areas are competing for attention.";
    copy = "Your week is spread across multiple priorities. Ask whether each one is moving something forward or simply keeping you busy.";
  }

  const resultLabel = $("#result-label");
  const resultTitle = $("#result-title");
  const resultCopy = $("#result-copy");

  if (resultLabel) resultLabel.textContent = label;
  if (resultTitle) resultTitle.textContent = title;
  if (resultCopy) resultCopy.textContent = copy;

  allocationResult?.classList.remove("is-updating");

  requestAnimationFrame(() => {
    allocationResult?.classList.add("is-updating");
  });
}

function changeAllocation(button) {
  const target = button.dataset.target;
  const change = Number(button.dataset.change);

  if (!allocationNames.includes(target)) return;
  if (change !== 1 && change !== -1) return;

  if (change > 0) {
    const donor = chooseDonor(target);

    if (!donor) return;

    allocation[donor]--;
    allocation[target]++;

  } else {
    if (allocation[target] <= 0) return;

    const receiver = chooseReceiver(target);

    if (!receiver) return;

    allocation[target]--;
    allocation[receiver]++;
  }

  // Safety invariant: never allow the total to drift.
  if (getAllocationTotal() !== tokenTotal) {
    console.error("Decision Engine token total changed unexpectedly.");
    return;
  }

  describeAllocation();
}

$$(".stepper button").forEach(button => {
  button.addEventListener("click", () => {
    changeAllocation(button);
  });
});

describeAllocation();

/* -----------------------------------------
   04. TIMELINE EXPANSION
----------------------------------------- */

$$(".timeline-toggle").forEach(button => {
  const panel = button.nextElementSibling;

  if (!panel || !panel.classList.contains("timeline-detail")) {
    return;
  }

  button.addEventListener("click", () => {
    const opening = panel.hidden;

    panel.hidden = !opening;

    button.setAttribute(
      "aria-expanded",
      String(opening)
    );

    const icon = button.querySelector("span");

    if (icon) {
      icon.textContent = opening ? "−" : "＋";
    }

    const label = opening
      ? "CLOSE FIELD NOTE "
      : "OPEN FIELD NOTE ";

    // Preserve the icon element while updating the label.
    const textNode = [...button.childNodes].find(
      node => node.nodeType === Node.TEXT_NODE
    );

    if (textNode) {
      textNode.textContent = label;
    }
  });
});

/* -----------------------------------------
   05. NEXT BRICK
   LOCAL BROWSER STORAGE
----------------------------------------- */

const saveButton = $("#save-brick");
const noteInput = $("#next-brick");
const feedback = $("#brick-feedback");
const pinnedNote = $("#pinned-note");
const pinnedNoteText = $("#pinned-note-text");
const clearBrick = $("#clear-brick");

const BRICK_KEY = "field-notes-001-next-brick";

function showPinnedBrick(note) {
  if (!pinnedNote || !pinnedNoteText) return;

  pinnedNote.hidden = !note;
  pinnedNoteText.textContent = note || "";

  if (noteInput) {
    noteInput.value = note || "";
  }
}

function storageAvailable() {
  try {
    const testKey = "__field_notes_storage_test__";

    localStorage.setItem(testKey, "1");
    localStorage.removeItem(testKey);

    return true;
  } catch {
    return false;
  }
}

const canUseStorage = storageAvailable();

if (canUseStorage) {
  try {
    const saved = localStorage.getItem(BRICK_KEY);

    if (saved) {
      showPinnedBrick(saved);

      if (feedback) {
        feedback.textContent =
          "Your current brick is saved in this browser on this device. It is not uploaded or shared.";
      }
    }
  } catch {
    if (feedback) {
      feedback.textContent =
        "Your browser could not restore the saved note.";
    }
  }
} else if (feedback) {
  feedback.textContent =
    "Local saving is unavailable in this browser. Your note can still be used while this page stays open.";
}

saveButton?.addEventListener("click", () => {
  if (!noteInput || !feedback) return;

  const note = noteInput.value.trim();

  if (!note) {
    feedback.textContent =
      "Add one small, specific action first. The next brick should be buildable.";

    noteInput.focus();
    return;
  }

  if (!canUseStorage) {
    feedback.textContent =
      "The browser cannot save this note permanently. It remains in the text field for this session.";

    showPinnedBrick(note);
    return;
  }

  try {
    localStorage.setItem(BRICK_KEY, note);

    showPinnedBrick(note);

    feedback.textContent =
      "PINNED TO THIS BROWSER. This note stays on this device and is not uploaded or shared.";

    saveButton.classList.add("saved");

    window.setTimeout(() => {
      saveButton.classList.remove("saved");
    }, 900);

  } catch {
    feedback.textContent =
      "The browser could not save this note. It remains in the text field for this session.";
  }
});

clearBrick?.addEventListener("click", () => {
  if (canUseStorage) {
    try {
      localStorage.removeItem(BRICK_KEY);
    } catch {
      // The visible note is still cleared for this session.
    }
  }

  showPinnedBrick("");

  if (feedback) {
    feedback.textContent =
      "The pinned note has been cleared from this browser.";
  }

  safeFocus(noteInput);
});

/* -----------------------------------------
   06. FIVE-STOP GUIDED EXPLORATION
----------------------------------------- */

const guide = $("#guide-dialog");
const startGuideButton = $("#start-guide");

const guideStops = [
  {
    target: "#blueprint",
    title: "Start with the direction.",
    copy: "This is a working model, not a fixed prediction. The first layer explains what the rest of the structure is trying to make possible."
  },

  {
    target: ".blueprint-section",
    title: "Inspect the foundations.",
    copy: "Move through the four layers. Each one answers a different question: direction, knowledge, capability, and evidence."
  },

  {
    target: "#systems",
    title: "See how the parts connect.",
    copy: "Select the nodes. Engineering, computing, enterprise, and real-world problems are treated as connected parts of one system."
  },

  {
    target: "#decisions",
    title: "Test a trade-off.",
    copy: "Move the ten tokens between learning, building, exploring, and rest. The total stays fixed, so every gain has an opportunity cost."
  },

  {
    target: "#field-notes",
    title: "Keep the questions open.",
    copy: "The timeline and field notes are prompts, not promises. Finish by pinning one next action to the blueprint."
  }
];

let guideIndex = 0;
let guideReturnFocus = null;

function highlightGuideTarget(selector) {
  const targets = $$(".guide-target-highlight");

  targets.forEach(target => {
    target.classList.remove("guide-target-highlight");
  });

  const target = $(selector);

  if (!target) return;

  target.classList.add("guide-target-highlight");

  if (!prefersReducedMotion()) {
    target.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  } else {
    target.scrollIntoView({
      behavior: "auto",
      block: "center"
    });
  }
}

function renderGuideStop() {
  if (!guide) return;

  const stop = guideStops[guideIndex];

  const step = $("#guide-step");
  const title = $("#guide-title");
  const copy = $("#guide-copy");
  const progress = $("#guide-progress-fill");
  const back = $("#guide-back");
  const next = $("#guide-next");

  if (step) {
    step.textContent = `STOP 0${guideIndex + 1} / 05`;
  }

  if (title) title.textContent = stop.title;
  if (copy) copy.textContent = stop.copy;

  if (progress) {
    progress.style.width =
      `${(guideIndex + 1) / guideStops.length * 100}%`;
  }

  if (back) {
    back.disabled = guideIndex === 0;
  }

  if (next) {
    next.textContent =
      guideIndex === guideStops.length - 1
        ? "FINISH TOUR ↗"
        : "NEXT STOP ↗";
  }

  highlightGuideTarget(stop.target);
}

function openGuide() {
  if (!guide) return;

  guideReturnFocus = document.activeElement;
  guideIndex = 0;

  renderGuideStop();

  if (typeof guide.showModal === "function") {
    if (!guide.open) guide.showModal();
  } else {
    guide.setAttribute("open", "");
  }

  safeFocus($("#guide-next"));
}

function closeGuide() {
  if (!guide) return;

  $$(".guide-target-highlight").forEach(target => {
    target.classList.remove("guide-target-highlight");
  });

  if (typeof guide.close === "function" && guide.open) {
    guide.close();
  } else {
    guide.removeAttribute("open");
  }

  if (guideReturnFocus) {
    safeFocus(guideReturnFocus);
  }
}

startGuideButton?.addEventListener("click", openGuide);

$("#close-guide")?.addEventListener(
  "click",
  closeGuide
);

$("#guide-back")?.addEventListener(
  "click",
  () => {
    guideIndex = Math.max(0, guideIndex - 1);
    renderGuideStop();
  }
);

$("#guide-next")?.addEventListener(
  "click",
  () => {
    if (guideIndex === guideStops.length - 1) {
      closeGuide();
      safeFocus($("#next-brick"));
      return;
    }

    guideIndex++;
    renderGuideStop();
  }
);

$("#guide-exit")?.addEventListener(
  "click",
  () => {
    closeGuide();
  }
);

guide?.addEventListener("click", event => {
  if (event.target === guide) {
    closeGuide();
  }
});

guide?.addEventListener("close", () => {
  $$(".guide-target-highlight").forEach(target => {
    target.classList.remove("guide-target-highlight");
  });
});

/* -----------------------------------------
   07. WORD-BY-WORD HEADING ANIMATION
----------------------------------------- */

function splitHeadingIntoWords(element) {
  if (element.dataset.wordsReady === "true") return;

  const walker = document.createTreeWalker(
    element,
    NodeFilter.SHOW_TEXT
  );

  const textNodes = [];

  while (walker.nextNode()) {
    textNodes.push(walker.currentNode);
  }

  textNodes.forEach(textNode => {
    const fragment = document.createDocumentFragment();

    const parts =
      textNode.textContent.match(/\s+|[^\s]+/g) || [];

    parts.forEach(part => {
      if (/^\s+$/.test(part)) {
        fragment.appendChild(
          document.createTextNode(part)
        );
      } else {
        const word = document.createElement("span");
        word.className = "word";

        const inner = document.createElement("span");
        inner.className = "word-inner";
        inner.textContent = part;

        word.appendChild(inner);
        fragment.appendChild(word);
      }
    });

    textNode.parentNode.replaceChild(
      fragment,
      textNode
    );
  });

  element.dataset.wordsReady = "true";
}

function prepareWordAnimations() {
  $$("[data-word-reveal]").forEach(heading => {
    splitHeadingIntoWords(heading);

    $$(".word-inner", heading).forEach(
      (word, index) => {
        word.style.setProperty(
          "--word-delay",
          `${Math.min(index * 55, 550)}ms`
        );
      }
    );
  });
}

/* -----------------------------------------
   08. REPLAYABLE SECTION REVEALS
----------------------------------------- */

let revealObserver = null;

function initialiseScrollReveals() {
  const revealElements = new Set([
    ...$$("[data-reveal], [data-word-reveal]"),
    ...$$(
      ".architecture-layout, .systems-map, .decision-console, .closing-section, .field-note"
    )
  ]);

  if (
    prefersReducedMotion() ||
    !("IntersectionObserver" in window)
  ) {
    revealElements.forEach(element => {
      element.classList.add("is-visible");

      if (element.matches("[data-word-reveal]")) {
        element.classList.add("word-revealed");
      }
    });

    return;
  }

  revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        const element = entry.target;

        element.classList.toggle(
          "is-visible",
          entry.isIntersecting
        );

        if (element.matches("[data-word-reveal]")) {
          element.classList.toggle(
            "word-revealed",
            entry.isIntersecting
          );
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealElements.forEach(element => {
    const parent = element.parentElement;

    const index = parent
      ? [...parent.children].indexOf(element)
      : 0;

    element.style.setProperty(
      "--reveal-delay",
      `${Math.min(index * 85, 350)}ms`
    );

    revealObserver.observe(element);
  });
}

/* -----------------------------------------
   09. HERO DEPTH
----------------------------------------- */

function initialiseHeroDepth() {
  const heroVisual = $("[data-parallax]");
  const hero = $(".hero");

  if (
    !heroVisual ||
    !hero ||
    prefersReducedMotion()
  ) {
    return;
  }

  let ticking = false;

  function update() {
    const movement = Math.min(
      Math.max(window.scrollY * 0.16, 0),
      hero.offsetHeight * 0.22
    );

    heroVisual.style.transform =
      `translate3d(0, ${movement}px, 0)`;

    ticking = false;
  }

  function requestUpdate() {
    if (ticking) return;

    ticking = true;
    requestAnimationFrame(update);
  }

  window.addEventListener(
    "scroll",
    requestUpdate,
    { passive: true }
  );

  window.addEventListener(
    "resize",
    requestUpdate
  );

  update();
}

/* -----------------------------------------
   10. FIELD NOTE DETAILS
----------------------------------------- */

function initialiseFieldNotes() {
  $$(".field-note").forEach(note => {
    if (!(note instanceof HTMLDetailsElement)) return;

    note.addEventListener("toggle", () => {
      note.classList.toggle("is-open", note.open);
    });
  });
}

/* -----------------------------------------
   11. INITIALISE EXPERIENCE
----------------------------------------- */

function initialiseExperience() {
  prepareWordAnimations();

  // Add this only after the script has loaded.
  document.body.classList.add("motion-ready");

  initialiseScrollReveals();
  initialiseHeroDepth();
  initialiseFieldNotes();

  // Ensure the initial blueprint tab has correct semantics.
  const activeLayer = layerButtons.find(
    button => button.classList.contains("active")
  );

  if (activeLayer) {
    layerButtons.forEach(button => {
      const active = button === activeLayer;

      button.setAttribute("aria-selected", String(active));
      button.tabIndex = active ? 0 : -1;
    });
  }

  // Ensure the initial system selection has correct semantics.
  systemNodes.forEach(node => {
    node.setAttribute(
      "aria-pressed",
      String(node.classList.contains("selected"))
    );
  });

  // Ensure the initial timeline state is accurate.
  $$(".timeline-toggle").forEach(button => {
    const panel = button.nextElementSibling;

    if (!panel?.classList.contains("timeline-detail")) {
      return;
    }

    button.setAttribute(
      "aria-expanded",
      String(!panel.hidden)
    );
  });
}

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initialiseExperience,
    { once: true }
  );
} else {
  initialiseExperience();
}
