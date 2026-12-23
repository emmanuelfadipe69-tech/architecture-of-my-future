
/* =========================================
   THE ARCHITECTURE OF MY FUTURE
   FIELD NOTES 001
   INTERACTION + MOTION SYSTEM
========================================= */

"use strict";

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

const layerButtons = [
  ...document.querySelectorAll(".layer-button")
];

const layerDetail = document.querySelector(".layer-detail");

function renderLayer(key, focus = false) {
  const data = layerContent[key];

  if (!data || !layerDetail) return;

  layerButtons.forEach(button => {
    const active = button.dataset.layer === key;

    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
  });

  const index = document.querySelector("#detail-index");
  const overline = document.querySelector("#detail-overline");
  const title = document.querySelector("#detail-title");
  const copy = document.querySelector("#detail-copy");
  const tags = document.querySelector("#detail-tags");
  const symbol = document.querySelector("#detail-symbol .symbol-core");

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
    layerButtons
      .find(button => button.dataset.layer === key)
      ?.focus();
  }
}

layerButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    renderLayer(button.dataset.layer);
  });

  button.addEventListener("keydown", event => {
    let next = index;

    if (
      event.key === "ArrowDown" ||
      event.key === "ArrowRight"
    ) {
      next = (index + 1) % layerButtons.length;
    } else if (
      event.key === "ArrowUp" ||
      event.key === "ArrowLeft"
    ) {
      next = (index - 1 + layerButtons.length) % layerButtons.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = layerButtons.length - 1;
    } else {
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

const systemNodes = [
  ...document.querySelectorAll(".system-node")
];

const systemReadoutLabel = document.querySelector(
  "#system-readout-label"
);

const systemReadoutCopy = document.querySelector(
  "#system-readout-copy"
);

const systemReadout = document.querySelector(
  ".system-readout"
);

function selectSystem(button) {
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
}

systemNodes.forEach(button => {
  button.setAttribute(
    "aria-pressed",
    String(button.classList.contains("selected"))
  );

  button.addEventListener("click", () => {
    selectSystem(button);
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

const allocationResult = document.querySelector(
  ".allocation-result"
);

function describeAllocation() {
  const total = allocationNames.reduce(
    (sum, key) => sum + allocation[key],
    0
  );

  const totalElement = document.querySelector("#token-total");

  if (totalElement) {
    totalElement.textContent = total;
  }

  allocationNames.forEach(key => {
    const valueElement = document.querySelector(`#${key}-value`);
    const meterElement = document.querySelector(`#meter-${key}`);

    if (valueElement) {
      valueElement.textContent = allocation[key];
    }

    if (meterElement) {
      meterElement.style.width =
        `${allocation[key] / tokenTotal * 100}%`;
    }
  });

  document.querySelectorAll(".stepper button").forEach(button => {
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

  const resultLabel = document.querySelector("#result-label");
  const resultTitle = document.querySelector("#result-title");
  const resultCopy = document.querySelector("#result-copy");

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
    const donor = allocationNames.find(
      key => key !== target && allocation[key] > 0
    );

    if (!donor) return;

    allocation[donor]--;
    allocation[target]++;

  } else {
    if (allocation[target] <= 0) return;

    const receiver = allocationNames.find(
      key => key !== target
    );

    allocation[target]--;
    allocation[receiver]++;
  }

  describeAllocation();
}

document.querySelectorAll(".stepper button").forEach(button => {
  button.addEventListener("click", () => {
    changeAllocation(button);
  });
});

describeAllocation();

/* -----------------------------------------
   04. TIMELINE EXPANSION
----------------------------------------- */

document.querySelectorAll(".timeline-toggle").forEach(button => {
  button.addEventListener("click", () => {
    const panel = button.nextElementSibling;

    if (!panel || !panel.classList.contains("timeline-detail")) {
      return;
    }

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

    button.firstChild.textContent = opening
      ? "CLOSE FIELD NOTE "
      : "OPEN FIELD NOTE ";
  });
});

/* -----------------------------------------
   05. NEXT BRICK
   LOCAL BROWSER STORAGE
----------------------------------------- */

const saveButton = document.querySelector("#save-brick");
const noteInput = document.querySelector("#next-brick");
const feedback = document.querySelector("#brick-feedback");
const pinnedNote = document.querySelector("#pinned-note");
const pinnedNoteText = document.querySelector("#pinned-note-text");
const clearBrick = document.querySelector("#clear-brick");

const BRICK_KEY = "field-notes-001-next-brick";

function showPinnedBrick(note) {
  if (!pinnedNote || !pinnedNoteText) return;

  pinnedNote.hidden = !note;
  pinnedNoteText.textContent = note || "";

  if (noteInput) {
    noteInput.value = note || "";
  }
}

try {
  const saved = localStorage.getItem(BRICK_KEY);

  if (saved) {
    showPinnedBrick(saved);

    if (feedback) {
      feedback.textContent =
        "Your current brick is saved in this browser on this device. It is not uploaded or shared.";
    }
  }
} catch (error) {
  if (feedback) {
    feedback.textContent =
      "This browser session does not allow local saving. Your note can still be used while this page stays open.";
  }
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

  try {
    localStorage.setItem(BRICK_KEY, note);

    showPinnedBrick(note);

    feedback.textContent =
      "PINNED TO THIS BROWSER. This note stays on this device and is not uploaded or shared.";

    saveButton.classList.add("saved");

    window.setTimeout(() => {
      saveButton.classList.remove("saved");
    }, 900);

  } catch (error) {
    feedback.textContent =
      "The browser could not save this note. It remains in the text field for this session.";
  }
});

clearBrick?.addEventListener("click", () => {
  try {
    localStorage.removeItem(BRICK_KEY);
  } catch (error) {
    // Browser storage may be blocked.
  }

  showPinnedBrick("");

  if (feedback) {
    feedback.textContent =
      "The pinned note has been cleared from this browser.";
  }
});

/* -----------------------------------------
   06. FIVE-STOP GUIDED EXPLORATION
----------------------------------------- */

const guide = document.querySelector("#guide-dialog");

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

function renderGuideStop() {
  if (!guide) return;

  const stop = guideStops[guideIndex];

  const step = document.querySelector("#guide-step");
  const title = document.querySelector("#guide-title");
  const copy = document.querySelector("#guide-copy");
  const progress = document.querySelector("#guide-progress-fill");
  const back = document.querySelector("#guide-back");
  const next = document.querySelector("#guide-next");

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
}

function openGuide() {
  if (!guide) return;

  guideIndex = 0;
  renderGuideStop();

  if (typeof guide.showModal === "function") {
    guide.showModal();
  } else {
    guide.setAttribute("open", "");
  }
}

function closeGuide() {
  if (!guide) return;

  if (typeof guide.close === "function" && guide.open) {
    guide.close();
  } else {
    guide.removeAttribute("open");
  }
}

document.querySelector("#start-guide")?.addEventListener(
  "click",
  openGuide
);

document.querySelector("#close-guide")?.addEventListener(
  "click",
  closeGuide
);

document.querySelector("#guide-back")?.addEventListener(
  "click",
  () => {
    guideIndex = Math.max(0, guideIndex - 1);
    renderGuideStop();
  }
);

document.querySelector("#guide-next")?.addEventListener(
  "click",
  () => {
    if (guideIndex === guideStops.length - 1) {
      closeGuide();
      document.querySelector("#next-brick")?.focus();
      return;
    }

    guideIndex++;
    renderGuideStop();
  }
);

document.querySelector("#guide-exit")?.addEventListener(
  "click",
  closeGuide
);

guide?.addEventListener("click", event => {
  if (event.target === guide) {
    closeGuide();
  }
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
  document.querySelectorAll("[data-word-reveal]").forEach(
    heading => {
      splitHeadingIntoWords(heading);

      heading.querySelectorAll(".word-inner").forEach(
        (word, index) => {
          word.style.setProperty(
            "--word-delay",
            `${Math.min(index * 55, 550)}ms`
          );
        }
      );
    }
  );
}

/* -----------------------------------------
   08. REPLAYABLE SECTION REVEALS
----------------------------------------- */

function initialiseScrollReveals() {
  const revealElements = new Set([
    ...document.querySelectorAll(
      "[data-reveal], [data-word-reveal]"
    ),

    ...document.querySelectorAll(
      ".architecture-layout, .systems-map, .decision-console, .closing-section, .field-note"
    )
  ]);

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (
    reducedMotion ||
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

  const observer = new IntersectionObserver(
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

    observer.observe(element);
  });
}

/* -----------------------------------------
   09. HERO DEPTH
----------------------------------------- */

function initialiseHeroDepth() {
  const heroVisual = document.querySelector("[data-parallax]");
  const hero = document.querySelector(".hero");

  if (
    !heroVisual ||
    !hero ||
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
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
   10. INITIALISE EXPERIENCE
----------------------------------------- */

function initialiseExperience() {
  prepareWordAnimations();

  document.body.classList.add("motion-ready");

  initialiseScrollReveals();
  initialiseHeroDepth();

  layerButtons.forEach(button => {
    const active = button.classList.contains("active");

    button.setAttribute(
      "aria-selected",
      String(active)
    );

    button.tabIndex = active ? 0 : -1;
  });

  systemNodes.forEach(node => {
    node.setAttribute(
      "aria-pressed",
      String(node.classList.contains("selected"))
    );
  });
}

initialiseExperience();
