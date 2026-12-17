/* =========================================
   THE ARCHITECTURE OF MY FUTURE
   FIELD NOTES 001
========================================= */


/* -----------------------------------------
   01. BLUEPRINT LAYER CONTENT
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


const layerButtons = document.querySelectorAll(".layer-button");
const layerDetail = document.querySelector(".layer-detail");

function renderLayer(key) {
  const data = layerContent[key];

  if (!data) return;

  layerButtons.forEach(button => {
    const isActive = button.dataset.layer === key;

    button.classList.toggle("active", isActive);
    button.setAttribute("aria-selected", String(isActive));
    button.setAttribute("tabindex", isActive ? "0" : "-1");
  });

  document.querySelector("#detail-index").textContent = data.index;
  document.querySelector("#detail-overline").textContent = data.overline;
  document.querySelector("#detail-title").textContent = data.title;
  document.querySelector("#detail-copy").textContent = data.copy;

  const tagsContainer = document.querySelector("#detail-tags");
  tagsContainer.replaceChildren();

  data.tags.forEach(tag => {
    const element = document.createElement("span");
    element.textContent = tag;
    tagsContainer.appendChild(element);
  });

  document.querySelector("#detail-symbol .symbol-core").textContent =
    data.index.slice(-2);

  // Replay the detail transition.
  layerDetail.classList.remove("is-changing");

  requestAnimationFrame(() => {
    layerDetail.classList.add("is-changing");
  });
}


layerButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    renderLayer(button.dataset.layer);
  });

  // Keyboard navigation for the layer tabs.
  button.addEventListener("keydown", event => {
    let nextIndex = index;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % layerButtons.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + layerButtons.length) % layerButtons.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = layerButtons.length - 1;
    } else {
      return;
    }

    event.preventDefault();

    const nextButton = layerButtons[nextIndex];
    nextButton.focus();
    renderLayer(nextButton.dataset.layer);
  });
});


/* -----------------------------------------
   02. CONNECTED SYSTEMS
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


const systemNodes = document.querySelectorAll(".system-node");

systemNodes.forEach(button => {
  button.addEventListener("click", () => {
    const data = systems[button.dataset.system];

    if (!data) return;

    systemNodes.forEach(node => {
      node.classList.remove("selected");
      node.setAttribute("aria-pressed", "false");
    });

    button.classList.add("selected");
    button.setAttribute("aria-pressed", "true");

    document.querySelector("#system-readout-label").textContent = data[0];
    document.querySelector("#system-readout-copy").textContent = data[1];
  });
});


/* -----------------------------------------
   03. WEEKLY ATTENTION ALLOCATION
----------------------------------------- */

const allocation = {
  learning: 3,
  building: 3,
  exploring: 2,
  rest: 2
};

const names = ["learning", "building", "exploring", "rest"];

const totalTokens = 10;


function describeAllocation() {
  const total = names.reduce(
    (sum, key) => sum + allocation[key],
    0
  );

  document.querySelector("#token-total").textContent = total;

  names.forEach(key => {
    const value = allocation[key];

    document.querySelector(`#${key}-value`).textContent = value;

    document.querySelector(`#meter-${key}`).style.width =
      `${value / totalTokens * 100}%`;
  });


  // Update button states.
  document.querySelectorAll(".stepper button").forEach(button => {
    const target = button.dataset.target;
    const change = Number(button.dataset.change);

    if (change < 0) {
      button.disabled = allocation[target] <= 0;
    } else {
      const donorAvailable = names.some(
        key => key !== target && allocation[key] > 0
      );

      button.disabled = !donorAvailable;
    }
  });


  const active = names.filter(key => allocation[key] >= 4);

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

    copy = "You are deliberately making room for recovery and life outside work. Rest is not wasted time; it supports attention, learning, and long-term consistency.";

  } else if (active.length >= 2) {
    label = "MULTIPLE PRIORITIES";
    title = "Several areas are competing for attention.";

    copy = "Your week is spread across multiple priorities. That can be useful, but ask whether each one is moving something forward or simply keeping you busy.";
  }


  document.querySelector("#result-label").textContent = label;
  document.querySelector("#result-title").textContent = title;
  document.querySelector("#result-copy").textContent = copy;
}


document.querySelectorAll(".stepper button").forEach(button => {
  button.addEventListener("click", () => {
    const target = button.dataset.target;
    const change = Number(button.dataset.change);

    if (!names.includes(target)) return;

    if (change > 0) {
      const donor = names.find(
        key => key !== target && allocation[key] > 0
      );

      if (!donor) return;

      allocation[donor]--;
      allocation[target]++;

    } else {
      if (allocation[target] <= 0) return;

      const receiver = names.find(key => key !== target);

      allocation[target]--;
      allocation[receiver]++;
    }

    describeAllocation();
  });
});


describeAllocation();


/* -----------------------------------------
   04. NEXT BRICK NOTE
----------------------------------------- */

const saveButton = document.querySelector("#save-brick");
const noteInput = document.querySelector("#next-brick");
const feedback = document.querySelector("#brick-feedback");


saveButton.addEventListener("click", () => {
  const note = noteInput.value.trim();

  if (!note) {
    feedback.textContent =
      "Add one small, specific action first. The next brick should be buildable.";

    noteInput.focus();
    return;
  }

  feedback.textContent =
    `PINNED TO THIS SESSION: “${note}” — Keep it small enough to begin.`;

  saveButton.classList.add("saved");

  window.setTimeout(() => {
    saveButton.classList.remove("saved");
  }, 900);
});


/* -----------------------------------------
   05. WORD-BY-WORD HEADING ANIMATION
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
    const text = textNode.textContent;
    const fragment = document.createDocumentFragment();

    const parts = text.match(/\s+|[^\s]+/g) || [];

    parts.forEach(part => {
      if (/^\s+$/.test(part)) {
        fragment.appendChild(document.createTextNode(part));
        return;
      }

      const word = document.createElement("span");
      word.className = "word";

      const inner = document.createElement("span");
      inner.className = "word-inner";
      inner.textContent = part;

      word.appendChild(inner);
      fragment.appendChild(word);
    });

    textNode.parentNode.replaceChild(fragment, textNode);
  });

  element.dataset.wordsReady = "true";
}


function prepareWordAnimations() {
  const headings = document.querySelectorAll("[data-word-reveal]");

  headings.forEach(heading => {
    splitHeadingIntoWords(heading);

    const words = heading.querySelectorAll(".word-inner");

    words.forEach((word, index) => {
      word.style.setProperty(
        "--word-delay",
        `${Math.min(index * 55, 550)}ms`
      );
    });
  });
}


/* -----------------------------------------
   06. SCROLL REVEAL SYSTEM
----------------------------------------- */

function initialiseScrollReveals() {
  const revealElements = document.querySelectorAll(
    "[data-reveal], [data-word-reveal]"
  );

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach(element => {
      element.classList.add("is-visible", "word-revealed");
    });

    document.querySelectorAll(".systems-map").forEach(map => {
      map.classList.add("is-visible");
    });

    return;
  }


  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const element = entry.target;

      element.classList.add("is-visible");
      element.classList.add("word-revealed");

      if (element.classList.contains("systems-map")) {
        element.classList.add("is-visible");
      }

      currentObserver.unobserve(element);
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -55px 0px"
  });


  revealElements.forEach((element, index) => {
    const siblings = Array.from(element.parentElement.children);
    const siblingIndex = siblings.indexOf(element);

    element.style.setProperty(
      "--reveal-delay",
      `${Math.min(siblingIndex * 85, 350)}ms`
    );

    observer.observe(element);
  });


  // The systems map has its own assembly animation.
  const systemsMap = document.querySelector(".systems-map");

  if (systemsMap) {
    const mapObserver = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        systemsMap.classList.add("is-visible");
        currentObserver.unobserve(systemsMap);
      });
    }, {
      threshold: 0.18
    });

    mapObserver.observe(systemsMap);
  }
}


/* -----------------------------------------
   07. SCROLL PROGRESS + HERO DEPTH
----------------------------------------- */

function initialiseScrollMotion() {
  const progressBar = document.querySelector("#reading-progress-bar");
  const heroVisual = document.querySelector("[data-parallax]");
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let ticking = false;


  function updateScrollMotion() {
    const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollableHeight > 0
      ? window.scrollY / scrollableHeight
      : 0;

    progressBar.style.width = `${progress * 100}%`;


    if (heroVisual && !reducedMotion) {
      const heroHeight = document.querySelector(".hero").offsetHeight;

      const movement = Math.min(
        Math.max(window.scrollY * 0.16, 0),
        heroHeight * 0.22
      );

      heroVisual.style.transform = `translate3d(0, ${movement}px, 0)`;
    }

    ticking = false;
  }


  window.addEventListener("scroll", () => {
    if (ticking) return;

    ticking = true;
    window.requestAnimationFrame(updateScrollMotion);
  }, { passive:true });


  window.addEventListener("resize", () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScrollMotion);
    }
  });

  updateScrollMotion();
}


/* -----------------------------------------
   08. INITIALISE THE EXPERIENCE
----------------------------------------- */

function initialiseExperience() {
  prepareWordAnimations();

  // Only hide reveal elements after the animation system is ready.
  document.body.classList.add("motion-ready");

  initialiseScrollReveals();
  initialiseScrollMotion();

  // Make the initial system node accessible.
  systemNodes.forEach(node => {
    node.setAttribute(
      "aria-pressed",
      String(node.classList.contains("selected"))
    );
  });

  // Set initial tab keyboard focus.
  layerButtons.forEach(button => {
    button.setAttribute(
      "tabindex",
      button.classList.contains("active") ? "0" : "-1"
    );
  });
}


initialiseExperience();