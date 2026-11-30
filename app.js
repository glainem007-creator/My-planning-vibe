// Données globales des 10 piliers
const pillarsData = [
  { id: 1, num: "Pilier 1", title: "Spirit & Reading", advice: "Intimité avec Dieu, 4 points quotidiens, Work in Week et entraînement Reading/Éloquence." },
  { id: 2, num: "Pilier 2", title: "Sport & Poids", advice: "Entraînement A/B ou cardio. Respecte ta forme physique du jour." },
  { id: 3, num: "Pilier 3", title: "Chimie & Métallurgie (KTC)", advice: "Focus sur les bilans massiques, AAS/ICP et le terrain KTC." },
  { id: 4, num: "Pilier 4", title: "Finance & Business", advice: "Gestion d'argent, intérêts composés et stratégie d'investisseur." },
  { id: 5, num: "Pilier 5", title: "Anglais (US & IELTS)", advice: "Grammaire, prononciation américaine et vocabulaire technique." },
  { id: 6, num: "Pilier 6", title: "Excel & Python", advice: "Maîtrise des tableurs, formules, automatisation et Pandas." },
  { id: 7, num: "Pilier 7", title: "Métier Sampleur", advice: "Application de la théorie de Pierre Gy et rigueur d'échantillonnage." },
  { id: 8, num: "Pilier 8", title: "Projets & Entreprise", advice: "Coordination du projet Galette (église) et savonnerie / biscuits." },
  { id: 9, num: "Pilier 9", title: "Lecture (10-15 p.)", advice: "Atomic Habits ou littérature business. Une idée forte à retenir." },
  { id: 10, num: "Pilier 10", title: "Journaling & Détente", advice: "Bilan rapide de ta journée + ton droit au Scroll sans culpabilité." }
];

const SHIFT_LABELS = {
  day1: "☀️ Day Shift 1",
  day2: "☀️ Day Shift 2",
  day3: "☀️ Day Shift 3",
  night1: "🌙 Night Shift 1",
  night2: "🌙 Night Shift 2",
  night3: "🌙 Night Shift 3",
  rest1: "🔋 Rest Shift 1",
  rest2: "🔋 Rest Shift 2",
  rest3: "🔋 Rest Shift 3"
};

document.addEventListener("DOMContentLoaded", () => {
  initDaysSelect();
  restoreShiftForSelectedDay();
  renderPillars();
  setupEventListeners();
  updateProgress();
  startLiveClock();
});

// Date et heure en temps réel
function startLiveClock() {
  const updateClock = () => {
    const now = new Date();
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
    let clockEl = document.getElementById("live-clock");
    if (!clockEl) {
      const header = document.querySelector(".app-header");
      clockEl = document.createElement("div");
      clockEl.id = "live-clock";
      clockEl.style.fontSize = "0.8rem";
      clockEl.style.color = "#38bdf8";
      clockEl.style.marginTop = "6px";
      header.appendChild(clockEl);
    }
    clockEl.textContent = `📅 ${now.toLocaleDateString('fr-FR', options)}`;
  };
  updateClock();
  setInterval(updateClock, 1000);
}

function initDaysSelect() {
  const select = document.getElementById("day-select");
  for (let i = 1; i <= 30; i++) {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = `Jour ${i} / 30`;
    select.appendChild(opt);
  }
}

function getSelectedDay() {
  return parseInt(document.getElementById("day-select").value, 10) || 1;
}

function getSelectedShift() {
  return document.getElementById("shift-select").value;
}

// Restaure le shift enregistré pour le jour sélectionné (ou applique le cycle 3/3/3 par défaut)
function restoreShiftForSelectedDay() {
  const day = getSelectedDay();
  const savedShift = localStorage.getItem(`shift_day_${day}`);
  const cycleOrder = ["day1", "day2", "day3", "night1", "night2", "night3", "rest1", "rest2", "rest3"];
  const defaultShift = cycleOrder[(day - 1) % 9];
  document.getElementById("shift-select").value = savedShift || defaultShift;
}

function renderPillars() {
  const grid = document.getElementById("pillars-grid");
  grid.innerHTML = "";
  const day = getSelectedDay();

  pillarsData.forEach(p => {
    const isDone = localStorage.getItem(`pillar_${p.id}_day_${day}`) === "true";
    const card = document.createElement("div");
    card.className = `pillar-card ${isDone ? "done" : ""}`;
    card.innerHTML = `
      <div>
        <div class="pillar-num">${p.num}</div>
        <div class="pillar-title">${p.title}</div>
      </div>
      <div class="pillar-status">${isDone ? "✅ Fait" : "À faire"}</div>
    `;
    card.addEventListener("click", () => openPillarModal(p));
    grid.appendChild(card);
  });
}

// Conseil global selon l'étape précise du shift (Day 1-3, Night 1-3, Rest 1-3)
function getShiftBannerAdvice(baseAdvice, shift) {
  const map = {
    day1: " ☀️ [Day Shift 1 : Entrée en série — énergie fraîche, créneaux 7h/14h30 occupés par le poste].",
    day2: " ☀️ [Day Shift 2 : Milieu de série — rythme installé, garde l'équilibre sans surcharger].",
    day3: " ☀️ [Day Shift 3 : Fin de série Day — fatigue cumulative, protège ton sommeil avant les nuits].",
    night1: " 🌙 [Night Shift 1 : Première nuit — gère l'après-midi lucidement pour ne pas brûler ta réserve].",
    night2: " 🌙 [Night Shift 2 : Cœur de cycle nuit — priorité absolue au sommeil d'après-midi].",
    night3: " 🌙 [Night Shift 3 : Dernière nuit — prépare la bascule vers le repos sans te surmener].",
    rest1: " 🔋 [Rest Shift 1 : Récupération post-nuit — remets ton sommeil d'aplomb et avance à ton rythme].",
    rest2: " 🔋 [Rest Shift 2 : Pleine énergie — disponibilité maximale pour tes rendez-vous et l'entraînement].",
    rest3: " 🔋 [Rest Shift 3 : Fin de repos — consolide tes acquis et prépare sereinement Day Shift 1]."
  };
  return baseAdvice + (map[shift] || "");
}

// Orientation Work in Week (FARADJA & RÉPÉTITION) selon l'étape précise du shift et l'heure
function getWorkInWeekOrientation(shift, now) {
  const hour = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const timeStr = `${hour}h${minutes}`;

  switch (shift) {
    case "day1":
      return `☀️ <strong>Day Shift 1 (${timeStr}) :</strong> Début de série de jour — difficile d'être présent à 7h00 (FARADJA) ou 14h30 (RÉPÉTITION) à cause du service. Préviens tôt, fais un point bref en pause et rattrape les éléments clés après le poste.`;
    case "day2":
      return `☀️ <strong>Day Shift 2 (${timeStr}) :</strong> Deuxième jour de service — même contrainte horaire sur 7h00 et 14h30. Reste constant sur la prière/lecture à la maison et évite de sacrifier ton repos du soir.`;
    case "day3":
      return `☀️ <strong>Day Shift 3 (${timeStr}) :</strong> Dernier jour de Day Shift — la fatigue se fait sentir. Si 7h00 ou 14h30 sont bloqués par le travail, fais au plus simple et priorise ta récupération pour entamer la nuit.`;
    case "night1":
      return `🌙 <strong>Night Shift 1 (${timeStr}) :</strong> Première nuit à venir — si tu es réveillé avant ton premier poste, tu peux participer à 7h00 ou 14h30 selon ta forme, mais garde une vraie fenêtre de repos avant de prendre la nuit.`;
    case "night2":
      if (hour >= 7 && hour < 15) {
        return `🌙 <strong>Night Shift 2 (${timeStr}) :</strong> Fenêtre de sommeil diurne critique ! Ne force pas sur 7h00 ou 14h30 au détriment de ton sommeil réparateur pour la nuit suivante.`;
      }
      return `🌙 <strong>Night Shift 2 (${timeStr}) :</strong> Cœur du cycle de nuit — protège ton sommeil l'après-midi, cale tes échanges spirituels/lecture au réveil et garde de l'énergie pour le poste.`;
    case "night3":
      return `🌙 <strong>Night Shift 3 (${timeStr}) :</strong> Dernière nuit du cycle — gère ton après-midi avec mesure (7h00/14h30 uniquement si tu es reposé) afin de finir la série proprement sans épuisement.`;
    case "rest1":
      return `🔋 <strong>Rest Shift 1 (${timeStr}) :</strong> Premier jour de repos (récupération post-nuit) — disponible sur 7h00 (FARADJA) et 14h30 (RÉPÉTITION) dès que ton cycle de sommeil est recadré. Avance sans te presser.`;
    case "rest2":
      return `🔋 <strong>Rest Shift 2 (${timeStr}) :</strong> Plein repos — disponibilité optimale pour FARADJA (Mardi/Ven 7h00) et RÉPÉTITION (Ven 14h30), avec le temps d'approfondir tes lectures et ton entraînement vocal.`;
    case "rest3":
      return `🔋 <strong>Rest Shift 3 (${timeStr}) :</strong> Dernier jour de repos — profite pleinement de ta disponibilité sur les créneaux de la journée, puis organise ta soirée pour démarrer Day Shift 1 en forme.`;
    default:
      return `🕒 (${timeStr}) : Adapte ta participation à FARADJA et RÉPÉTITION à ton niveau d'énergie du jour.`;
  }
}

// Statut Prayin' selon l'heure actuelle (5h à 21h)
function getPrayinStatus(now) {
  const hour = now.getHours();
  if (hour < 5) return "En attente du premier créneau de Prayin' à 5h00.";
  if (hour > 21) return "Fenêtre Prayin' (5h–21h) clôturée pour aujourd'hui.";
  return `Créneau actif : Prayin' de ${hour}h00 (plage 5h00 à 21h00).`;
}

// Rendu de l'onglet "Tous les points" pour le Pilier 1
function renderSpiritAllPoints(p1, currentDay, shift, now) {
  const weekNum = Math.min(4, Math.ceil(currentDay / 7));
  const weekData = p1.weeks[weekNum];
  const dayData = weekData.days[currentDay] || Object.values(weekData.days)[0];

  const checklistHtml = p1.dailyChecklist.map(item => {
    const key = `p1_chk_${item.id}_day_${currentDay}`;
    const checked = localStorage.getItem(key) === "true" ? "checked" : "";
    return `
      <label style="display:flex; align-items:center; gap:8px; margin-bottom:8px; cursor:pointer; background:rgba(255,255,255,0.03); padding:8px; border-radius:6px;">
        <input type="checkbox" class="p1-subcheck" data-key="${key}" ${checked} />
        <span>${item.label}</span>
      </label>
    `;
  }).join("");

  const evalHtml = p1.evaluationCriteria.map((crit, idx) => {
    const savedVal = localStorage.getItem(`p1_eval_day_${currentDay}_${idx}`) || "";
    return `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; font-size:0.9rem;">
        <span>${crit}</span>
        <input type="number" min="0" max="5" step="0.5" placeholder="/5" value="${savedVal}" data-eval-idx="${idx}" class="p1-eval-input" style="width:64px; padding:4px 6px; border-radius:6px; border:1px solid #475569; background:#0f172a; color:#f8fafc;" />
      </div>
    `;
  }).join("");

  return `
    <div style="margin-bottom:10px; font-size:0.85rem; color:#38bdf8;">
      🕒 ${now.toLocaleString('fr-FR')} • ${SHIFT_LABELS[shift] || shift} • ${getPrayinStatus(now)}
    </div>

    <div style="background:rgba(255,255,255,0.03); padding:10px; border-radius:8px; border:1px solid #334155; margin-bottom:12px;">
      <div style="font-weight:600; margin-bottom:6px;">📌 Point du jour — 4 Sous-points quotidiens (1 clic) :</div>
      ${checklistHtml}
    </div>

    <div style="background:rgba(255,255,255,0.03); padding:10px; border-radius:8px; border:1px solid #334155; margin-bottom:12px;">
      <div style="font-weight:600; margin-bottom:6px;">🗓️ Work in Week (${p1.workInWeek.faradja} • ${p1.workInWeek.repetition}) :</div>
      <p style="margin:0; font-size:0.9rem; line-height:1.45;">${getWorkInWeekOrientation(shift, now)}</p>
    </div>

    <div style="background:rgba(255,255,255,0.03); padding:10px; border-radius:8px; border:1px solid #334155; margin-bottom:12px;">
      <div style="font-weight:600; margin-bottom:6px;">🎙️ Reading & Évaluation quotidienne (/5) :</div>
      <p style="margin:0 0 8px 0; font-size:0.9rem;"><strong>Focus du jour :</strong> ${dayData.drill} — ${dayData.exercise}</p>
      ${evalHtml}
    </div>
  `;
}

// Rendu de l'onglet "Programme 30 jours" pour le Pilier 1
function renderSpirit30DayPlan(p1, currentDay, shift, now) {
  const weekNum = Math.min(4, Math.ceil(currentDay / 7));
  const weekData = p1.weeks[weekNum];
  const dayData = weekData.days[currentDay] || Object.values(weekData.days)[0];

  return `
    <div style="margin-bottom:10px; font-size:0.85rem; color:#38bdf8;">
      📅 Jour ${currentDay} / 30 • ${SHIFT_LABELS[shift] || shift} • ${now.toLocaleString('fr-FR')}
    </div>

    <div style="background:rgba(255,255,255,0.03); padding:10px; border-radius:8px; border:1px solid #334155; margin-bottom:10px;">
      <div style="font-weight:600; margin-bottom:4px;">📌 Point du jour — ${weekData.theme} :</div>
      <p style="margin:0; font-size:0.9rem;">${weekData.objective}</p>
    </div>

    <div style="background:rgba(255,255,255,0.03); padding:10px; border-radius:8px; border:1px solid #334155; margin-bottom:10px;">
      <div style="font-weight:600; margin-bottom:4px;">🎯 Entraînement & Exercice du Jour ${currentDay} :</div>
      <p style="margin:0 0 6px 0; font-size:0.9rem;"><strong>Point :</strong> ${dayData.drill}</p>
      <p style="margin:0; font-size:0.9rem;"><strong>Exercice :</strong> ${dayData.exercise}</p>
    </div>
  `;
}

function openPillarModal(pillar) {
  const modal = document.getElementById("pillar-modal");
  const currentDay = getSelectedDay();
  const shift = getSelectedShift();
  const now = new Date();

  document.getElementById("modal-title").textContent = `${pillar.num} : ${pillar.title} (Jour ${currentDay})`;
  document.getElementById("modal-shift-advice").textContent = getShiftBannerAdvice(pillar.advice, shift);

  const bodyContent = document.getElementById("modal-body");
  const linksContainer = document.getElementById("modal-links");

  if (pillar.id === 1 && typeof detailedData !== "undefined" && detailedData.pillar1) {
    const p1 = detailedData.pillar1;
    const weekNum = Math.min(4, Math.ceil(currentDay / 7));
    const weekData = p1.weeks[weekNum];

    bodyContent.innerHTML = `
      <div style="display:flex; gap:8px; margin-bottom:12px;">
        <button type="button" id="tab-spirit-all" style="flex:1; padding:8px; border-radius:8px; border:1px solid #38bdf8; background:#0284c7; color:#fff; font-weight:600; cursor:pointer;">Tous les points</button>
        <button type="button" id="tab-spirit-30j" style="flex:1; padding:8px; border-radius:8px; border:1px solid #475569; background:#1e293b; color:#e2e8f0; font-weight:600; cursor:pointer;">Plan 30 jours</button>
      </div>
      <div id="spirit-view-container"></div>
    `;

    const viewContainer = document.getElementById("spirit-view-container");
    const tabAll = document.getElementById("tab-spirit-all");
    const tab30j = document.getElementById("tab-spirit-30j");

    const bindSubEvents = () => {
      document.querySelectorAll(".p1-subcheck").forEach(chk => {
        chk.addEventListener("change", (e) => {
          localStorage.setItem(e.target.dataset.key, e.target.checked ? "true" : "false");
        });
      });
      document.querySelectorAll(".p1-eval-input").forEach(inp => {
        inp.addEventListener("change", (e) => {
          localStorage.setItem(`p1_eval_day_${currentDay}_${e.target.dataset.evalIdx}`, e.target.value);
        });
      });
    };

    const showAllView = () => {
      tabAll.style.background = "#0284c7";
      tabAll.style.borderColor = "#38bdf8";
      tab30j.style.background = "#1e293b";
      tab30j.style.borderColor = "#475569";
      viewContainer.innerHTML = renderSpiritAllPoints(p1, currentDay, shift, now);
      bindSubEvents();
    };

    const show30jView = () => {
      tab30j.style.background = "#0284c7";
      tab30j.style.borderColor = "#38bdf8";
      tabAll.style.background = "#1e293b";
      tabAll.style.borderColor = "#475569";
      viewContainer.innerHTML = renderSpirit30DayPlan(p1, currentDay, shift, now);
    };

    tabAll.addEventListener("click", showAllView);
    tab30j.addEventListener("click", show30jView);
    showAllView();

    linksContainer.innerHTML = `<div style="margin: 12px 0 6px 0; font-weight: 500;">🔗 <strong>Ressources & Liens du jour :</strong></div>`;
    weekData.links.forEach(l => {
      linksContainer.innerHTML += `<a href="${l.url}" target="_blank" rel="noopener noreferrer">${l.name}</a>`;
    });

  } else if (pillar.id === 2 && typeof detailedData !== "undefined" && detailedData.pillar2) {
    bodyContent.innerHTML = `
      <div style="margin-bottom: 12px; font-weight: 500;">📌 <strong>Point du jour (${SHIFT_LABELS[shift] || shift} • ${now.toLocaleString('fr-FR')}) :</strong></div>
      <p style="background: rgba(255,255,255,0.03); padding: 10px; border-radius: 8px; border: 1px solid #334155;">
        ${detailedData.pillar2.point}
      </p>
    `;
    linksContainer.innerHTML = `<div style="margin: 12px 0 6px 0; font-weight: 500;">🔗 <strong>Ressources & Liens du jour :</strong></div>`;
    detailedData.pillar2.links.forEach(l => {
      linksContainer.innerHTML += `<a href="${l.url}" target="_blank" rel="noopener noreferrer">${l.name}</a>`;
    });
  } else {
    bodyContent.innerHTML = `
      <div style="margin-bottom: 12px; font-weight: 500;">📌 <strong>Point du jour (Jour ${currentDay} • ${SHIFT_LABELS[shift] || shift} • ${now.toLocaleTimeString('fr-FR')}) :</strong></div>
      <p style="background: rgba(255,255,255,0.03); padding: 10px; border-radius: 8px; border: 1px solid #334155;">
        Exécution de la mission du jour pour ce pilier, adaptée à ton cycle de travail et à tes objectifs.
      </p>
    `;
    linksContainer.innerHTML = `
      <div style="margin: 12px 0 6px 0; font-weight: 500;">🔗 <strong>Ressources & Liens du jour :</strong></div>
      <a href="#" target="_blank">📄 Accéder à la ressource de ce jour</a>
    `;
  }

  const journalBox = document.getElementById("journal-box");
  const journalInput = document.getElementById("journal-input");
  if (pillar.id === 10) {
    journalBox.classList.remove("hidden");
    journalInput.value = localStorage.getItem(`journal_day_${currentDay}`) || "";
  } else {
    journalBox.classList.add("hidden");
  }

  modal.classList.remove("hidden");

  const btnComplete = document.getElementById("btn-complete");
  btnComplete.onclick = () => {
    localStorage.setItem(`pillar_${pillar.id}_day_${currentDay}`, "true");
    if (pillar.id === 10) {
      localStorage.setItem(`journal_day_${currentDay}`, journalInput.value);
    }
    modal.classList.add("hidden");
    renderPillars();
    updateProgress();
  };
}

function setupEventListeners() {
  document.getElementById("close-modal").addEventListener("click", () => {
    document.getElementById("pillar-modal").classList.add("hidden");
  });

  document.getElementById("day-select").addEventListener("change", () => {
    restoreShiftForSelectedDay();
    renderPillars();
    updateProgress();
  });

  document.getElementById("shift-select").addEventListener("change", () => {
    const day = getSelectedDay();
    localStorage.setItem(`shift_day_${day}`, getSelectedShift());
    renderPillars();
  });

  document.getElementById("btn-chill").addEventListener("click", () => {
    alert("🧘‍♂️ Mode Détente activé ! Profite de 20 minutes de scroll libre sans culpabilité pour souffler.");
  });
}

function updateProgress() {
  let completed = 0;
  const day = getSelectedDay();
  pillarsData.forEach(p => {
    if (localStorage.getItem(`pillar_${p.id}_day_${day}`) === "true") completed++;
  });
  const percent = Math.round((completed / pillarsData.length) * 100);
  document.getElementById("global-progress").textContent = `${percent}%`;
}
