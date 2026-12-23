"use strict";

const projectDetails = {
  smartstorage: {
    type: "Application Windows · Stockage et fichiers",
    title: "SmartStorage Pro",
    problem: "Consulter l’espace disque et organiser des fichiers sans envoyer les données personnelles vers un service externe.",
    approach: "Application Windows avec tableau de bord des disques, aperçu avant tri et annulation, et recherche des doublons dans un dossier choisi. Les fichiers restent sur le PC.",
    tags: ["Python", "CustomTkinter", "PyInstaller", "Windows"]
  },
  easystock: {
    type: "Gestion de stock · Client & administration",
    title: "EasyStock",
    problem: "Gérer produits et commandes à travers une interface client et un outil d’administration.",
    approach: "Deux applications publiques : un site client développé en PHP avec MySQL et une application d’administration Electron/Node.js reliée à la même base MySQL.",
    tags: ["PHP", "MySQL", "Electron", "Node.js", "Client", "Administration"]
  },
  hib: {
    type: "Application web · Gestion de restaurant",
    title: "HIB — Gestion de restaurant",
    problem: "Réunir les opérations du restaurant dans une application claire, avec des espaces adaptés aux clients, aux gérants et à la direction.",
    approach: "Application web servie par Node.js 22.5 ou plus récent, avec des espaces client, gérant et direction et des opérations enregistrées dans une base SQLite locale. Une version portable avec Node.js inclus est également disponible.",
    tags: ["HTML", "CSS", "JavaScript", "Node.js", "SQLite"]
  },
  streamflix: {
    type: "Site web · Catalogue de films et séries",
    title: "Streamflix",
    problem: "Créer une interface de streaming complète qui permette de parcourir des films et séries, consulter leurs détails et mémoriser une sélection.",
    approach: "Application web HTML/CSS/JavaScript connectée à l’API TMDB via une fonction serveur afin de préserver les informations d’accès côté serveur.",
    tags: ["HTML", "CSS", "JavaScript", "API TMDB", "Vercel"],
    liveUrl: "https://streamflix-rosy.vercel.app",
    repoUrl: "https://github.com/chiro-perfect/streamflix"
  },
  mindcolor: {
    type: "Mini-jeu web · Mémoire et couleurs",
    title: "MindColor",
    problem: "Proposer un jeu rapide et amusant qui entraîne la mémoire visuelle avec une progression simple.",
    approach: "Mini-jeu navigateur basé sur des séquences de couleurs, avec une grille interactive et une logique de mémorisation.",
    tags: ["HTML", "CSS", "TypeScript", "Jeu"],
    liveUrl: "https://mindcolorr.vercel.app",
    repoUrl: "https://github.com/chiro-perfect/mindcolorr"
  },
  pokebot: {
    type: "Bot Discord · Jeu et collection",
    title: "PokeBot",
    problem: "Créer une expérience de jeu Pokémon persistante directement dans Discord.",
    approach: "Bot Python Discord.py connecté à PokeAPI avec collection de cartes, decks, évolutions, duels, économie, récompenses et quiz avec défloutage.",
    tags: ["Python", "Discord.py", "PokeAPI", "OpenCV", "JSON"],
    liveUrl: "https://discord.com/oauth2/authorize?client_id=1424471720668172504&permissions=8&integration_type=0&scope=bot",
    liveLabel: "Ajouter PokeBot à Discord",
    repoUrl: "https://github.com/chiro-perfect/POKEBOT"
  },
  mytypewriter: {
    type: "Éditeur web · Interface machine à écrire",
    title: "MyTypewriter",
    problem: "Créer une expérience d’écriture simple, immersive et agréable directement dans le navigateur.",
    approach: "Éditeur web en HTML, CSS et JavaScript inspiré d’une machine à écrire, avec une interface typographique et des interactions d’écriture.",
    tags: ["HTML", "CSS", "JavaScript", "Éditeur", "Vercel"],
    liveUrl: "https://clacktype.vercel.app/",
    liveLabel: "Ouvrir MyTypewriter",
    repoUrl: "https://github.com/chiro-perfect/MyTypewriter"
  }
};

const projectFiles = {
  "smartstorage": "smartstorage",
  "smartstorage-pro": "smartstorage",
  "easystock": "easystock",
  "hib": "hib",
  "hib-restaurant": "hib",
  "streamflix": "streamflix",
  "mindcolor": "mindcolor",
  "mindcolorr": "mindcolor",
  "pokebot": "pokebot",
  "poke-bot": "pokebot",
  "mytypewriter": "mytypewriter",
  "my-typewriter": "mytypewriter"
};
const terminalCommands = [
  "help", "whoami", "neofetch", "ls -la projects/", "ls projects/",
  "certs", "stage", "contact --whatsapp", "contact --mail",
  "contact --copy-email", "contact --copy-phone", "clear"
];
const terminalDialog = document.querySelector("#terminal-dialog");
const terminalForm = document.querySelector("#terminal-form");
const terminalInput = document.querySelector("#terminal-input");
const terminalOutput = document.querySelector("#terminal-output");
const contactEmail = "bachar.alaoui03@gmail.com";
const contactPhone = "+212 7 80 88 70 20";
const whatsappUrl = "https://wa.me/212780887020";
let commandHistory = [];
let historyIndex = 0;
let tabCompletionPrefix = "";
let lastTerminalTrigger = null;
let copyFeedbackTimer;
const themeToggle = document.querySelector("#theme-toggle");

themeToggle.addEventListener("click", () => {
  const lightMode = document.documentElement.dataset.theme !== "light";
  const nextThemeLabel = `Activer le mode ${lightMode ? "sombre" : "clair"}`;
  document.documentElement.dataset.theme = lightMode ? "light" : "dark";
  themeToggle.setAttribute("aria-pressed", String(lightMode));
  themeToggle.setAttribute("aria-label", nextThemeLabel);
  themeToggle.setAttribute("title", nextThemeLabel);
  document.querySelector('meta[name="theme-color"]').setAttribute("content", lightMode ? "#f4efe5" : "#090d16");
});

function addTerminalLine(className, text) {
  const line = document.createElement("p");
  line.className = `terminal-line ${className}`;
  line.textContent = text;
  terminalOutput.append(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
  return line;
}

function addTerminalLink(label, href) {
  const line = document.createElement("p");
  line.className = "terminal-line terminal-result";
  const link = document.createElement("a");
  link.textContent = label;
  link.href = href;
  if (href.startsWith("https://")) {
    link.target = "_blank";
    link.rel = "noreferrer";
  }
  line.append(link);
  terminalOutput.append(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

function printProjectListing() {
  addTerminalLine("terminal-result", `total ${Object.keys(projectDetails).length}`);
  Object.entries(projectDetails).forEach(([key, project], index) => {
    const slug = key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
    const filename = `project_${slug}.md`;
    addTerminalLine("terminal-result", `-rw-r--r-- 1 bachar portfolio ${String(2 + index).padStart(2, "0")} ${filename}  # ${project.title}`);
  });
}

function printCertifications() {
  addTerminalLine("terminal-result", "CERTIFICATIONS");
  addTerminalLine("terminal-result", "• Networking Basics — Cisco Networking Academy, décembre 2026");
  addTerminalLine("terminal-result", "• Introduction to Cybersecurity — Cisco Networking Academy, mai 2026");
  addTerminalLine("terminal-result", "• SecNumacadémie (ANSSI) — validé le 22/12/2025");
  addTerminalLine("terminal-result", "  Panorama SSI 94 % | Authentification 84 % | Sécurité internet 90 % | Poste de travail 84 %");
}

async function copyText(value) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(value);
    return;
  }
  const temporaryInput = document.createElement("textarea");
  temporaryInput.value = value;
  temporaryInput.setAttribute("readonly", "");
  temporaryInput.style.position = "fixed";
  temporaryInput.style.opacity = "0";
  document.body.append(temporaryInput);
  temporaryInput.select();
  const copied = document.execCommand("copy");
  temporaryInput.remove();
  if (!copied) throw new Error("La copie n’est pas prise en charge par ce navigateur.");
}

async function runTerminalCommand(rawCommand) {
  const command = rawCommand.trim().replace(/\s+/g, " ");
  if (!command) return;
  addTerminalLine("terminal-command-line", `bachar@mundiapolis-sec:~# ${command}`);
  const normalized = command.toLowerCase();

  if (normalized === "clear") {
    terminalOutput.replaceChildren();
    return;
  }
  if (normalized === "help") {
    addTerminalLine("terminal-result", "Commandes disponibles :");
    ["help", "whoami", "neofetch", "ls -la projects/", "cat project_<nom>.md", "certs", "stage", "contact --whatsapp", "contact --mail", "clear"].forEach((item) => {
      addTerminalLine("terminal-result", `  ${item}`);
    });
    addTerminalLine("terminal-result terminal-dim", "Projets : smartstorage, easystock, hib, streamflix, mindcolor, pokebot, mytypewriter.");
    return;
  }
  if (normalized === "whoami") {
    addTerminalLine("terminal-result", "Bachar ALAOUI MEDAGHRI — étudiant ingénieur en génie informatique à l’Université Mundiapolis, Casablanca.");
    addTerminalLine("terminal-result", "Intérêts : cybersécurité, systèmes, réseaux et développement web full-stack.");
    return;
  }
  if (normalized === "neofetch") {
    addTerminalLine("terminal-result", "bachar@mundiapolis-sec");
    addTerminalLine("terminal-result", "---------------------");
    addTerminalLine("terminal-result", "OS       Fedora Linux · environnement de travail");
    addTerminalLine("terminal-result", "Hôte     Université Mundiapolis · Casablanca");
    addTerminalLine("terminal-result", "Études   Cycle ingénieur en génie informatique · 1re année");
    addTerminalLine("terminal-result", "Focus    Cybersécurité, systèmes/réseaux, web full-stack");
    addTerminalLine("terminal-result", "Stack    React · Node.js · Python · Docker · MySQL");
    return;
  }
  if (normalized === "ls -la projects/" || normalized === "ls projects/") {
    printProjectListing();
    return;
  }
  if (normalized.startsWith("cat ")) {
    const filename = normalized.slice(4).replace(/^\.\/?/, "");
    const match = filename.match(/^project_([a-z0-9-]+)\.md$/);
    const key = match && projectFiles[match[1]];
    if (!key) {
      addTerminalLine("terminal-result terminal-dim", "Fichier de projet introuvable. Essayez : cat project_hib.md");
      return;
    }
    const project = projectDetails[key];
    addTerminalLine("terminal-result", `# ${project.title}`);
    addTerminalLine("terminal-result", `Catégorie : ${project.type}`);
    addTerminalLine("terminal-result", `Problème : ${project.problem}`);
    addTerminalLine("terminal-result", `Approche : ${project.approach}`);
    addTerminalLine("terminal-result", `Stack : ${project.tags.join(" · ")}`);
    return;
  }
  if (normalized === "certs") {
    printCertifications();
    return;
  }
  if (normalized === "stage") {
    addTerminalLine("terminal-result", "Recherche : stage d’observation de 6 semaines minimum.");
    addTerminalLine("terminal-result", "Disponibilité : à partir de mi-juin / juillet 2027 · Casablanca.");
    addTerminalLine("terminal-result", "Domaines : cybersécurité, systèmes/réseaux ou développement full-stack.");
    return;
  }
  if (normalized === "contact --whatsapp") {
    addTerminalLine("terminal-result", `WhatsApp : ${contactPhone}`);
    addTerminalLink("Ouvrir la conversation WhatsApp ↗", whatsappUrl);
    try {
      await copyText(contactPhone);
      addTerminalLine("terminal-result terminal-dim", "Numéro copié dans le presse-papiers.");
    } catch {
      addTerminalLine("terminal-result terminal-dim", "Copie automatique indisponible ; le numéro est affiché ci-dessus.");
    }
    return;
  }
  if (normalized === "contact --mail") {
    addTerminalLine("terminal-result", `E-mail : ${contactEmail}`);
    addTerminalLink("Composer un e-mail ↗", `mailto:${contactEmail}`);
    try {
      await copyText(contactEmail);
      addTerminalLine("terminal-result terminal-dim", "Adresse copiée dans le presse-papiers.");
    } catch {
      addTerminalLine("terminal-result terminal-dim", "Copie automatique indisponible ; l’adresse est affichée ci-dessus.");
    }
    return;
  }
  if (normalized === "contact --copy-email" || normalized === "contact --copy-phone") {
    const value = normalized.endsWith("email") ? contactEmail : contactPhone;
    try {
      await copyText(value);
      addTerminalLine("terminal-result", `${value} — copié.`);
    } catch {
      addTerminalLine("terminal-result terminal-dim", `Copie indisponible. ${value}`);
    }
    return;
  }
  addTerminalLine("terminal-result terminal-dim", `Commande inconnue : ${command}. Tapez help pour afficher l’aide.`);
}

function openTerminal(trigger) {
  lastTerminalTrigger = trigger;
  document.querySelectorAll(".mode-button").forEach((button) => {
    const active = button.dataset.view === "terminal";
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  if (!terminalDialog.open) terminalDialog.showModal();
  terminalInput.focus();
}

const profileCard = document.querySelector(".profile-card");
profileCard.addEventListener("click", () => openTerminal(profileCard));
profileCard.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
    event.preventDefault();
    openTerminal(profileCard);
  }
});

document.querySelectorAll(".terminal-trigger").forEach((button) => {
  button.addEventListener("click", () => openTerminal(button));
});
document.querySelector(".terminal-close").addEventListener("click", () => terminalDialog.close());
terminalDialog.addEventListener("close", () => {
  document.querySelectorAll(".mode-button").forEach((button) => {
    const active = button.dataset.view === "visual";
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  if (lastTerminalTrigger instanceof HTMLElement) lastTerminalTrigger.focus();
});
document.querySelector('[data-view="visual"]').addEventListener("click", () => {
  if (terminalDialog.open) terminalDialog.close();
});
document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openTerminal(document.querySelector(".terminal-trigger"));
  }
});

terminalForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const command = terminalInput.value;
  terminalInput.value = "";
  tabCompletionPrefix = "";
  if (command.trim()) {
    commandHistory.push(command.trim());
    historyIndex = commandHistory.length;
  }
  await runTerminalCommand(command);
  terminalInput.focus();
});
terminalInput.addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp") {
    event.preventDefault();
    if (historyIndex > 0) historyIndex -= 1;
    terminalInput.value = commandHistory[historyIndex] || "";
    terminalInput.setSelectionRange(terminalInput.value.length, terminalInput.value.length);
  } else if (event.key === "ArrowDown") {
    event.preventDefault();
    if (historyIndex < commandHistory.length) historyIndex += 1;
    terminalInput.value = commandHistory[historyIndex] || "";
    terminalInput.setSelectionRange(terminalInput.value.length, terminalInput.value.length);
  } else if (event.key === "Tab") {
    event.preventDefault();
    const value = terminalInput.value.trim();
    const candidates = value.startsWith("cat ")
      ? Object.keys(projectFiles).map((name) => `cat project_${name}.md`).filter((item) => item.startsWith(value))
      : terminalCommands.filter((item) => item.startsWith(value));
    if (!value) {
      terminalInput.value = "help";
    } else if (candidates.length === 1) {
      terminalInput.value = candidates[0];
    } else if (candidates.length > 1) {
      if (tabCompletionPrefix === value) {
        addTerminalLine("terminal-result terminal-dim", candidates.join("   "));
        tabCompletionPrefix = "";
      } else {
        const commonPrefix = candidates.reduce((prefix, candidate) => {
          let index = 0;
          while (index < prefix.length && index < candidate.length && prefix[index] === candidate[index]) index += 1;
          return prefix.slice(0, index);
        });
        if (commonPrefix.length > value.length) terminalInput.value = commonPrefix;
        tabCompletionPrefix = value;
      }
    }
  } else if (event.key !== "Shift") {
    tabCompletionPrefix = "";
  }
});

const projectDialog = document.querySelector("#project-dialog");
document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projectDetails[button.dataset.project];
    if (!project) return;
    document.querySelector("#project-dialog-type").textContent = project.type;
    document.querySelector("#project-dialog-title").textContent = project.title;
    document.querySelector(".project-dialog-problem").textContent = project.problem;
    document.querySelector(".project-dialog-approach").textContent = project.approach;
    const tagContainer = document.querySelector(".project-dialog-tags");
    tagContainer.replaceChildren(...project.tags.map((tag) => {
      const element = document.createElement("span");
      element.textContent = tag;
      return element;
    }));
    const liveLink = document.querySelector(".project-dialog-live");
    const repoLink = document.querySelector(".project-dialog-repo");
    liveLink.hidden = !project.liveUrl;
    repoLink.hidden = !project.repoUrl;
    if (project.liveUrl) {
      liveLink.href = project.liveUrl;
      liveLink.textContent = `${project.liveLabel || "Voir le projet en ligne"} ↗`;
    }
    if (project.repoUrl) repoLink.href = project.repoUrl;
    projectDialog.showModal();
  });
});
document.querySelector(".project-close").addEventListener("click", () => projectDialog.close());

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((filterButton) => {
      const selected = filterButton === button;
      filterButton.classList.toggle("is-active", selected);
      filterButton.setAttribute("aria-pressed", String(selected));
    });
    document.querySelectorAll(".project-card").forEach((card) => {
      card.hidden = selectedFilter !== "all" && card.dataset.category !== selectedFilter;
    });
  });
});

const checklist = document.querySelector("#security-checklist");
const checklistResult = document.querySelector("#checklist-result");
const checklistMeter = document.querySelector("#checklist-meter");
checklist.addEventListener("change", () => {
  const checkedCount = checklist.querySelectorAll('input[name="habit"]:checked').length;
  const result = checkedCount === 0 ? "Cochez vos habitudes pour commencer."
    : checkedCount === 4 ? "Les quatre habitudes sont en place — gardez-les à jour."
      : `${4 - checkedCount} réflexe${checkedCount === 3 ? "" : "s"} à renforcer. De petits progrès comptent.`;
  checklistResult.replaceChildren();
  const score = document.createElement("span");
  score.textContent = `${checkedCount} / 4`;
  const message = document.createElement("span");
  message.textContent = result;
  checklistResult.append(score, message);
  checklistMeter.style.width = `${checkedCount * 25}%`;
});

const copyFeedback = document.querySelector("#copy-feedback");
document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    try {
      await copyText(button.dataset.copy);
      copyFeedback.textContent = button.dataset.copy.includes("@") ? "E-mail copié ✓" : "Numéro copié ✓";
    } catch {
      copyFeedback.textContent = "Copie impossible — sélectionnez le texte dans la section contact.";
    }
    window.clearTimeout(copyFeedbackTimer);
    copyFeedbackTimer = window.setTimeout(() => { copyFeedback.textContent = ""; }, 3000);
  });
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const name = String(data.get("name")).trim();
  const email = String(data.get("email")).trim();
  const message = String(data.get("message")).trim();
  const body = `Bonjour Bachar,\n\n${message}\n\n${name}\n${email}`;
  if (data.get("channel") === "whatsapp") {
    window.open(`${whatsappUrl}?text=${encodeURIComponent(body)}`, "_blank", "noopener,noreferrer");
  } else {
    const subject = `Prise de contact — ${name}`;
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
});

const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector("#mobile-nav");
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute("aria-label", expanded ? "Ouvrir le menu" : "Fermer le menu");
  mobileNav.hidden = expanded;
});
mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
  });
});

const revealTargets = document.querySelectorAll(
  ".project-card, .timeline-item, .experience-map, .education-panel, .skill-group, .cert-item, .diagnostic-inner, .contact-grid"
);
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((element, index) => {
    element.classList.add("reveal-on-scroll");
    element.style.setProperty("--reveal-delay", `${(index % 4) * 55}ms`);
    revealObserver.observe(element);
  });
}

const timeline = document.querySelector(".timeline");
if (timeline) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    timeline.style.setProperty("--timeline-progress", "1");
  } else {
    let updatePending = false;
    const updateTimelineProgress = () => {
      updatePending = false;
      const bounds = timeline.getBoundingClientRect();
      const start = window.innerHeight * 0.78;
      const finish = window.innerHeight * 0.22;
      const travel = bounds.height + start - finish;
      const progress = Math.min(1, Math.max(0, (start - bounds.top) / travel));
      timeline.style.setProperty("--timeline-progress", String(progress));
    };
    const scheduleTimelineUpdate = () => {
      if (updatePending) return;
      updatePending = true;
      window.requestAnimationFrame(updateTimelineProgress);
    };
    updateTimelineProgress();
    window.addEventListener("scroll", scheduleTimelineUpdate, { passive: true });
    window.addEventListener("resize", scheduleTimelineUpdate);
  }
}

const mapLocations = {
  cork: {
    name: "Cork, Irlande",
    caption: "Stage d’un mois chez PC Maestro : support et diagnostic en anglais, à Cork.",
    bbox: "-8.60,51.84,-8.35,51.96",
    latitude: "51.8985",
    longitude: "-8.4756"
  },
  paris: {
    name: "Paris, France",
    caption: "Stages en systèmes, réseaux et développement à Paris.",
    bbox: "2.20,48.78,2.45,48.93",
    latitude: "48.8566",
    longitude: "2.3522"
  },
  casablanca: {
    name: "Casablanca, Maroc",
    caption: "Formation d’ingénieur à l’Université Mundiapolis.",
    bbox: "-7.76,33.50,-7.42,33.68",
    latitude: "33.5731",
    longitude: "-7.5898"
  }
};
const experienceMap = document.querySelector("#experience-map");
const mapCaption = document.querySelector("#map-location-caption");
const mapOpenLink = document.querySelector("#map-open-link");
document.querySelectorAll("[data-map-location]").forEach((button) => {
  button.addEventListener("click", () => {
    const location = mapLocations[button.dataset.mapLocation];
    if (!location) return;
    document.querySelectorAll("[data-map-location]").forEach((locationButton) => {
      const active = locationButton === button;
      locationButton.classList.toggle("is-active", active);
      locationButton.setAttribute("aria-pressed", String(active));
    });
    const embed = new URLSearchParams({
      bbox: location.bbox,
      layer: "mapnik",
      marker: `${location.latitude},${location.longitude}`
    });
    experienceMap.src = `https://www.openstreetmap.org/export/embed.html?${embed}`;
    experienceMap.title = `Carte OpenStreetMap centrée sur ${location.name}`;
    mapCaption.textContent = location.caption;
    mapOpenLink.href = `https://www.openstreetmap.org/?mlat=${location.latitude}&mlon=${location.longitude}#map=13/${location.latitude}/${location.longitude}`;
  });
});

const profileCode = document.querySelector(".profile-code");
if (profileCode && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const walker = document.createTreeWalker(profileCode, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const text = node.nodeValue ?? "";
    if (!text.trim()) continue;
    textNodes.push({ node, text });
    node.nodeValue = "";
  }

  let nodeIndex = 0;
  let charIndex = 0;
  const typeProfile = () => {
    const part = textNodes[nodeIndex];
    if (!part) {
      window.setTimeout(() => {
        textNodes.forEach(({ node }) => { node.nodeValue = ""; });
        nodeIndex = 0;
        charIndex = 0;
        window.setTimeout(typeProfile, 350);
      }, 1400);
      return;
    }

    if (charIndex >= part.text.length) {
      nodeIndex += 1;
      charIndex = 0;
      window.setTimeout(typeProfile, 35);
      return;
    }

    part.node.nodeValue += part.text[charIndex];
    charIndex += 1;
    window.setTimeout(typeProfile, 34);
  };
  window.setTimeout(typeProfile, 500);
}

const finePointer = window.matchMedia("(any-pointer: fine)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if (finePointer.matches && !reducedMotion.matches) {
  const cursorDot = document.createElement("span");
  const cursorRing = document.createElement("span");
  cursorDot.className = "cyber-cursor-dot";
  cursorRing.className = "cyber-cursor-ring";
  cursorDot.setAttribute("aria-hidden", "true");
  cursorRing.setAttribute("aria-hidden", "true");
  document.body.append(cursorDot, cursorRing);
  document.body.classList.add("cyber-cursor");

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  const renderCursor = () => {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
    window.requestAnimationFrame(renderCursor);
  };

  document.addEventListener("pointermove", (event) => {
    if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    mouseX = event.clientX;
    mouseY = event.clientY;
    document.body.classList.remove("cyber-cursor-hidden");
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => {
    document.body.classList.add("cyber-cursor-hidden");
  });
  document.documentElement.addEventListener("pointerenter", () => {
    document.body.classList.remove("cyber-cursor-hidden");
  });
  document.addEventListener("pointerdown", () => {
    document.body.classList.add("cyber-cursor-click");
  }, { passive: true });
  document.addEventListener("pointerup", () => {
    document.body.classList.remove("cyber-cursor-click");
  }, { passive: true });
  document.querySelectorAll("a, button, input, textarea, select, [role='button'], [data-project], [data-map-location]").forEach((element) => {
    element.addEventListener("pointerenter", () => document.body.classList.add("cyber-cursor-active"), { passive: true });
    element.addEventListener("pointerleave", () => document.body.classList.remove("cyber-cursor-active"), { passive: true });
  });
  renderCursor();
}
