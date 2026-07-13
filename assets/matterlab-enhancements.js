(function () {
  const MATERIALS = {
    "ice-cream": ["Ice Cream", -2, 100, "Food", "Melts just below 0C, so even a chilly day can make it drip."],
    popsicle: ["Popsicle", -1, 100, "Food", "Mostly frozen water, so it changes near water's freezing point."],
    "chocolate-bar": ["Chocolate Bar", 32, 140, "Food", "Chocolate melts near body temperature. That is why it softens in your hand."],
    "pizza-slice": ["Pizza Slice", -2, 110, "Food", "A playful food model that behaves mostly like water."],
    butter: ["Butter", 33, 150, "Food", "Butter softens and melts around a warm room or sunny window."],
    "juice-box": ["Juice Box", 0, 100, "Food", "Juice is mostly water, so 0C and 100C are useful landmarks."],
    "soup-bowl": ["Bowl of Soup", 0, 100, "Food", "Soup is mostly water, but real soups can thicken, steam, or simmer too."],
    "cheese-wheel": ["Cheese Wheel", 40, 150, "Food", "Cheese needs more warmth than ice cream before it flows."],
    "gummy-bear": ["Gummy Bear", 35, 130, "Food", "Gummies soften before they truly melt because of gelatin and sugar."],
    "hot-dog": ["Hot Dog", -1, 105, "Food", "This one is a playful model, not a real hot dog chemistry lesson."],
    banana: ["Banana", -2, 105, "Food", "Freezing changes its texture because water inside the cells forms ice."],
    cupcake: ["Cupcake", -1, 110, "Food", "A silly lab model: real cupcakes dry, toast, or burn before boiling."],
    "rubber-duck": ["Rubber Duck", 0, 100, "Silly", "Silly objects are here for play. Compare them with science objects."],
    sneaker: ["Sneaker", 0, 100, "Silly", "A playful object with water-like rules."],
    "teddy-bear": ["Teddy Bear", 0, 100, "Silly", "A silly object with simplified matter rules."],
    "slime-blob": ["Slime Blob", -5, 95, "Silly", "Slime is already squishy, so it is fun for testing flow."],
    crayon: ["Crayon", 55, 150, "Silly", "Crayons melt because wax molecules loosen when heated."],
    "birthday-cake": ["Birthday Cake", -1, 105, "Silly", "A playful object. Real cake changes by baking, drying, or burning."],
    "disco-ball": ["Disco Ball", 0, 100, "Silly", "A silly comparison object."],
    toilet: ["Toilet", 0, 100, "Silly", "A silly comparison object with simple rules."],
    "whoopee-cushion": ["Whoopee Cushion", 0, 100, "Silly", "A silly object. Real rubber has more complicated heat behavior."],
    "giant-eyeball": ["Giant Eyeball", 0, 100, "Silly", "A silly comparison object."],
    sock: ["Sock", 0, 100, "Silly", "A silly object with simplified rules."],
    diaper: ["Diaper", 0, 100, "Silly", "A silly object with simplified rules."],
    "flip-flop": ["Flip Flop", 0, 100, "Silly", "A silly object with simplified rules."],
    "alarm-clock": ["Alarm Clock", 0, 100, "Silly", "A silly comparison object."],
    "ice-cube": ["Ice Cube", 0, 100, "Science", "Water freezes at 0C and boils at 100C at normal pressure."],
    snowflake: ["Snowflake", 0, 100, "Science", "A snowflake is ice, so it melts at the same point as an ice cube."],
    thermometer: ["Thermometer", 0, 100, "Science", "A simple model object. Real thermometers use special liquids or sensors."],
    "beaker-water": ["Beaker of Water", 0, 100, "Science", "The classic benchmark for freezing, melting, boiling, and condensing."],
    "metal-spoon": ["Metal Spoon", 1500, 2800, "Science", "Metal needs extreme heat before its atoms can slide like a liquid."],
    candle: ["Candle", 60, 160, "Science", "Candle wax melts before water boils."],
    snowball: ["Snowball", 0, 100, "Science", "A snowball is packed ice crystals with trapped air."],
    rock: ["Rock", 1500, 3000, "Science", "Rock needs volcano-level heat before it melts."],
    "wax-stick": ["Wax Stick", 60, 160, "Science", "Wax is a good everyday example of melting without needing boiling water."],
    penguin: ["Penguin", 10, 35, "Characters", "Character objects are playful; use science objects for real material facts."],
    sun: ["Sweaty Sun", 10, 35, "Characters", "Character objects are playful models."],
    scientist: ["Scientist", 10, 35, "Characters", "Character objects are playful models."],
    snowman: ["Snowman", 2, 30, "Characters", "A snowman stays happiest below freezing."],
    flame: ["Dancing Flame", 10, 35, "Characters", "Character objects are playful models."],
    "polar-bear": ["Polar Bear", 10, 35, "Characters", "Character objects are playful models."],
    cactus: ["Cactus", 10, 35, "Characters", "Character objects are playful models."],
    robot: ["Robot", 10, 35, "Characters", "Character objects are playful models."]
  };

  const pressureOffsets = { LOW: -15, MEDIUM: 0, HIGH: 15 };
  const modeText = {
    early: {
      label: "K-2",
      solid: "The tiny pieces are huddled close and barely wiggle.",
      liquid: "The tiny pieces can slide, so the matter can flow.",
      gas: "The tiny pieces zoom around and spread out.",
      prediction: "What will it be?",
      note: "Try changing hot and cold slowly."
    },
    core: {
      label: "3-5",
      solid: "Molecules are packed close together and mostly vibrate in place.",
      liquid: "Molecules have enough energy to slide around each other and flow.",
      gas: "Molecules are moving fast, spreading out, and filling the available space.",
      prediction: "Predict the next state",
      note: "Watch the molecule cam when the state changes."
    },
    advanced: {
      label: "6+",
      solid: "Particles have low kinetic energy and stay in a fixed arrangement.",
      liquid: "Particles have enough kinetic energy to move past neighbors while staying close.",
      gas: "Particles have high kinetic energy, weak attractions, and expand to fill the container.",
      prediction: "Predict from thresholds",
      note: "Compare temperature, pressure offset, and phase thresholds."
    }
  };
  const experiments = [
    {
      id: "body-heat-chocolate",
      title: "Body Heat Chocolate",
      setup: "Select Chocolate Bar, then warm it just past 32C.",
      check: () => selectedId === "chocolate-bar" && stateFor("chocolate-bar") === "liquid",
      success: "Chocolate melts close to body temperature, so a little heat is enough."
    },
    {
      id: "three-water-states",
      title: "Water Landmarks",
      setup: "Use Ice Cube or Beaker Water. Visit solid, liquid, and gas.",
      check: () => ["ice-cube", "beaker-water"].includes(selectedId) && visitedStates.size >= 3,
      success: "You used the same molecules across all three states."
    },
    {
      id: "pressure-shift",
      title: "Pressure Shift",
      setup: "Change pressure and notice how melt and boil points move.",
      check: () => pressureHistory.size >= 3,
      success: "Pressure changes how much energy molecules need to break free."
    },
    {
      id: "real-vs-playful",
      title: "Real vs Playful",
      setup: "Compare one Science object and one Silly or Character object.",
      check: () => categoryHistory.has("Science") && ([...categoryHistory].some((x) => x !== "Science")),
      success: "Great scientists ask which model is real and which is just for play."
    }
  ];
  let selectedId = "ice-cube";
  let lastState = null;
  let lastTemp = null;
  let learningMode = localStorage.getItem("matterlab-learning-mode") || "core";
  let currentPrediction = null;
  let activeExperiment = null;
  const visitedStates = new Set();
  const pressureHistory = new Set();
  const categoryHistory = new Set();
  const stats = loadStats();

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  function tempC() {
    const text = document.getElementById("temp-display")?.textContent || "20";
    const match = text.match(/-?\d+/);
    return match ? Number(match[0]) : 20;
  }

  function pressure() {
    return document.getElementById("pressure-thumb")?.getAttribute("aria-valuenow") || "MEDIUM";
  }

  function loadStats() {
    try {
      return {
        predictions: 0,
        correctPredictions: 0,
        stateChanges: 0,
        screenshots: 0,
        challenges: 0,
        experiments: {},
        ...(JSON.parse(localStorage.getItem("matterlab-progress") || "{}"))
      };
    } catch {
      return { predictions: 0, correctPredictions: 0, stateChanges: 0, screenshots: 0, challenges: 0, experiments: {} };
    }
  }

  function saveStats() {
    localStorage.setItem("matterlab-progress", JSON.stringify(stats));
    renderDashboard();
  }

  function stateFor(id) {
    const item = MATERIALS[id];
    if (!item) return "liquid";
    const offset = pressureOffsets[pressure()] || 0;
    const t = tempC();
    if (t < item[1] + offset) return "solid";
    if (t < item[2] + offset) return "liquid";
    return "gas";
  }

  function stateSentence(state) {
    return modeText[learningMode]?.[state] || modeText.core[state];
  }

  function transitionSentence(from, to, id) {
    const name = MATERIALS[id]?.[0] || "matter";
    const t = tempC();
    if (from === "solid" && to === "liquid") return `${name} melted at about ${t}C because its molecules gained enough energy to break loose.`;
    if (from === "liquid" && to === "gas") return `${name} evaporated or boiled because its molecules are moving fast enough to spread out.`;
    if (from === "gas" && to === "liquid") return `${name} condensed because cooling made its molecules slow down and gather together.`;
    if (from === "liquid" && to === "solid") return `${name} froze because its molecules lost energy and locked into place.`;
    if (from === "solid" && to === "gas") return `${name} sublimated: it skipped liquid and went straight from solid to gas.`;
    return stateSentence(to);
  }

  function makeUi() {
    const overlay = document.getElementById("ui-overlay");
    if (!overlay || document.getElementById("matter-insight")) return;

    const topControls = document.getElementById("top-right-controls");
    if (topControls && !document.getElementById("progress-btn")) {
      const progressBtn = document.createElement("button");
      progressBtn.className = "icon-btn";
      progressBtn.id = "progress-btn";
      progressBtn.type = "button";
      progressBtn.setAttribute("aria-label", "Open progress dashboard");
      progressBtn.textContent = "📊";
      topControls.appendChild(progressBtn);
    }

    const insight = document.createElement("div");
    insight.id = "matter-insight";
    insight.setAttribute("aria-live", "polite");
    insight.innerHTML = `<strong>Molecule clue</strong><span>${stateSentence("liquid")}</span>`;
    overlay.appendChild(insight);

    const card = document.createElement("aside");
    card.id = "material-card";
    card.innerHTML = `
      <div id="material-title">Ice Cube</div>
      <div id="material-state">Current state: liquid</div>
      <div id="material-points">Melts: 0C | Boils: 100C</div>
      <p id="material-note">Pick any object to inspect its matter facts.</p>
    `;
    overlay.appendChild(card);

    const modePanel = document.createElement("section");
    modePanel.id = "learning-mode-panel";
    modePanel.innerHTML = `
      <span>Mode</span>
      <button data-learn-mode="early">K-2</button>
      <button data-learn-mode="core">3-5</button>
      <button data-learn-mode="advanced">6+</button>
    `;
    overlay.appendChild(modePanel);

    const prediction = document.createElement("section");
    prediction.id = "prediction-panel";
    prediction.innerHTML = `
      <div id="prediction-title">${modeText[learningMode].prediction}</div>
      <div class="prediction-actions">
        <button data-predict="solid">Solid</button>
        <button data-predict="liquid">Liquid</button>
        <button data-predict="gas">Gas</button>
      </div>
      <div id="prediction-result">Make a prediction before you move the slider.</div>
    `;
    overlay.appendChild(prediction);

    const pressureBox = document.createElement("div");
    pressureBox.id = "pressure-visual";
    pressureBox.innerHTML = `<div id="pressure-container-box"></div><span id="pressure-visual-label">Medium pressure</span>`;
    overlay.appendChild(pressureBox);

    const experimentsPanel = document.createElement("section");
    experimentsPanel.id = "experiments-panel";
    experimentsPanel.innerHTML = `
      <div class="panel-title">Experiments</div>
      <div id="experiment-active">Choose a mini experiment.</div>
      <div id="experiment-list"></div>
    `;
    overlay.appendChild(experimentsPanel);

    const dashboard = document.createElement("section");
    dashboard.id = "progress-dashboard";
    dashboard.innerHTML = `
      <div id="dashboard-card" role="dialog" aria-modal="true" aria-labelledby="dashboard-title">
        <button id="dashboard-close" aria-label="Close progress dashboard">x</button>
        <h2 id="dashboard-title">Scientist Progress</h2>
        <div id="dashboard-stats"></div>
        <button id="dashboard-reset">Reset progress</button>
      </div>
    `;
    document.body.appendChild(dashboard);

    const modal = document.getElementById("screenshot-card");
    if (modal && !document.getElementById("science-journal-input")) {
      const input = document.createElement("textarea");
      input.id = "science-journal-input";
      input.maxLength = 120;
      input.placeholder = "Science note: I changed...";
      const actions = modal.querySelector(".screenshot-actions");
      modal.insertBefore(input, actions);
      input.addEventListener("input", annotateScreenshot);
      document.getElementById("scientist-name-input")?.addEventListener("input", () => setTimeout(annotateScreenshot, 0));
    }

    bindLearningModes();
    bindPrediction();
    renderExperiments();
    bindDashboard();
    showOnboarding();
  }

  function updateMaterial(id) {
    if (MATERIALS[id]) selectedId = id;
    const item = MATERIALS[selectedId];
    if (!item) return;
    const offset = pressureOffsets[pressure()] || 0;
    const state = stateFor(selectedId);
    categoryHistory.add(item[3]);
    document.getElementById("material-title").textContent = item[0];
    document.getElementById("material-state").textContent = `Current state: ${state}`;
    document.getElementById("material-points").textContent = `Melts: ${item[1] + offset}C | Boils: ${item[2] + offset}C`;
    document.getElementById("material-note").textContent = `${item[4]} ${modeText[learningMode].note}`;
  }

  function updateInsight() {
    const state = stateFor(selectedId);
    const currentTemp = tempC();
    const span = document.querySelector("#matter-insight span");
    if (!span) return;
    visitedStates.add(state);
    pressureHistory.add(pressure());
    if (lastState && lastState !== state) {
      span.textContent = transitionSentence(lastState, state, selectedId);
      stats.stateChanges += 1;
      checkPrediction(state);
      saveStats();
    }
    else span.textContent = stateSentence(state);
    lastState = state;
    lastTemp = currentTemp;
    updateMaterial(selectedId);
    updatePressureVisual();
    checkExperiment();
  }

  function bindLearningModes() {
    document.querySelectorAll("[data-learn-mode]").forEach((button) => {
      button.classList.toggle("active", button.dataset.learnMode === learningMode);
      button.addEventListener("click", () => {
        learningMode = button.dataset.learnMode;
        localStorage.setItem("matterlab-learning-mode", learningMode);
        document.querySelectorAll("[data-learn-mode]").forEach((b) => b.classList.toggle("active", b === button));
        document.getElementById("prediction-title").textContent = modeText[learningMode].prediction;
        updateInsight();
        updateExplainerSupport();
      });
    });
  }

  function bindPrediction() {
    document.querySelectorAll("[data-predict]").forEach((button) => {
      button.addEventListener("click", () => {
        currentPrediction = button.dataset.predict;
        stats.predictions += 1;
        document.querySelectorAll("[data-predict]").forEach((b) => b.classList.toggle("active", b === button));
        document.getElementById("prediction-result").textContent = `Prediction saved: ${currentPrediction}. Now change temperature or pressure.`;
        saveStats();
      });
    });
  }

  function checkPrediction(actual) {
    if (!currentPrediction) return;
    const result = document.getElementById("prediction-result");
    if (currentPrediction === actual) {
      stats.correctPredictions += 1;
      result.textContent = `Correct: it became ${actual}.`;
    } else {
      result.textContent = `Good experiment: you predicted ${currentPrediction}, but it became ${actual}.`;
    }
    currentPrediction = null;
    document.querySelectorAll("[data-predict]").forEach((b) => b.classList.remove("active"));
  }

  function updatePressureVisual() {
    const box = document.getElementById("pressure-container-box");
    const label = document.getElementById("pressure-visual-label");
    if (!box || !label) return;
    const p = pressure();
    box.dataset.pressure = p.toLowerCase();
    label.textContent = p === "LOW" ? "Low pressure: more room to spread" : p === "HIGH" ? "High pressure: squeezed together" : "Medium pressure";
  }

  function renderExperiments() {
    const list = document.getElementById("experiment-list");
    if (!list) return;
    list.innerHTML = "";
    experiments.forEach((experiment) => {
      const button = document.createElement("button");
      button.className = "experiment-card";
      button.dataset.experimentId = experiment.id;
      button.innerHTML = `<strong>${experiment.title}</strong><span>${experiment.setup}</span>`;
      button.addEventListener("click", () => {
        activeExperiment = experiment;
        visitedStates.clear();
        pressureHistory.clear();
        document.getElementById("experiment-active").textContent = experiment.setup;
        document.querySelectorAll(".experiment-card").forEach((b) => b.classList.toggle("active", b === button));
      });
      list.appendChild(button);
    });
  }

  function checkExperiment() {
    if (!activeExperiment || !activeExperiment.check()) return;
    document.getElementById("experiment-active").textContent = activeExperiment.success;
    stats.experiments[activeExperiment.id] = true;
    saveStats();
    activeExperiment = null;
    document.querySelectorAll(".experiment-card").forEach((b) => b.classList.remove("active"));
  }

  function bindDashboard() {
    document.getElementById("progress-btn")?.addEventListener("click", () => {
      document.getElementById("progress-dashboard")?.classList.add("visible");
      renderDashboard();
    });
    document.getElementById("dashboard-close")?.addEventListener("click", () => {
      document.getElementById("progress-dashboard")?.classList.remove("visible");
    });
    document.getElementById("dashboard-reset")?.addEventListener("click", () => {
      Object.assign(stats, { predictions: 0, correctPredictions: 0, stateChanges: 0, screenshots: 0, challenges: 0, experiments: {} });
      saveStats();
    });
    renderDashboard();
  }

  function renderDashboard() {
    const target = document.getElementById("dashboard-stats");
    if (!target) return;
    const experimentCount = Object.values(stats.experiments || {}).filter(Boolean).length;
    const accuracy = stats.predictions ? Math.round((stats.correctPredictions / stats.predictions) * 100) : 0;
    target.innerHTML = `
      <div><strong>${stats.stateChanges}</strong><span>state changes observed</span></div>
      <div><strong>${stats.predictions}</strong><span>predictions made</span></div>
      <div><strong>${accuracy}%</strong><span>prediction accuracy</span></div>
      <div><strong>${experimentCount}/${experiments.length}</strong><span>experiments completed</span></div>
      <div><strong>${stats.screenshots}</strong><span>science snapshots</span></div>
    `;
  }

  function enhanceTray() {
    document.querySelectorAll(".tray-item:not([data-enhanced])").forEach((item) => {
      item.dataset.enhanced = "true";
      item.setAttribute("role", "button");
      item.setAttribute("tabindex", "0");
      const id = item.dataset.objectId;
      item.addEventListener("focus", () => updateMaterial(id));
      item.addEventListener("mouseenter", () => updateMaterial(id));
      item.addEventListener("click", () => updateMaterial(id));
      item.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        updateMaterial(id);
        const rect = item.getBoundingClientRect();
        const canvas = document.getElementById("pixi-canvas");
        if (!canvas) return;
        const stage = canvas.getBoundingClientRect();
        item.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, clientX: rect.left + rect.width / 2, clientY: rect.top + rect.height / 2 }));
        window.dispatchEvent(new MouseEvent("mouseup", { bubbles: true, clientX: stage.left + stage.width * 0.45, clientY: stage.top + stage.height * 0.38 }));
      });
    });
  }

  function showOnboarding() {
    if (localStorage.getItem("matterlab-onboarded") || document.getElementById("onboarding-modal")) return;
    const modal = document.createElement("div");
    modal.id = "onboarding-modal";
    modal.innerHTML = `
      <div id="onboarding-card">
        <h2>Start your matter experiment</h2>
        <p>Pick an object, change the temperature, and watch the molecule cam explain what is happening.</p>
        <div class="onboarding-steps">
          <span>1. Place an object</span>
          <span>2. Heat or cool it</span>
          <span>3. Predict, observe, explain</span>
        </div>
        <div class="onboarding-actions">
          <button id="onboarding-challenge">Try first challenge</button>
          <button id="onboarding-sandbox">Explore sandbox</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    const close = () => {
      localStorage.setItem("matterlab-onboarded", "true");
      modal.remove();
    };
    document.getElementById("onboarding-sandbox").addEventListener("click", close);
    document.getElementById("onboarding-challenge").addEventListener("click", () => {
      close();
      const toggle = document.getElementById("mode-toggle");
      if (toggle?.textContent.includes("Sandbox")) toggle.click();
    });
  }

  function annotateScreenshot() {
    const preview = document.getElementById("screenshot-preview");
    if (!preview) return;
    const ctx = preview.getContext("2d");
    const journal = document.getElementById("science-journal-input")?.value.trim();
    const item = MATERIALS[selectedId];
    const modal = document.getElementById("screenshot-modal");
    if (modal && !modal.dataset.countedShot) {
      modal.dataset.countedShot = "true";
      stats.screenshots += 1;
      saveStats();
    }
    ctx.save();
    ctx.fillStyle = "rgba(26,26,62,0.82)";
    ctx.fillRect(28, preview.height - 92, preview.width - 56, 48);
    ctx.fillStyle = "#ffffff";
    ctx.font = 'bold 20px "Nunito", sans-serif';
    ctx.textAlign = "left";
    const line = `${item?.[0] || "Matter"}: ${stateFor(selectedId)} at ${tempC()}C, pressure ${pressure().toLowerCase()}`;
    ctx.fillText(line, 48, preview.height - 64);
    if (journal) {
      ctx.font = '16px "Nunito", sans-serif';
      ctx.fillStyle = "#ffe500";
      ctx.fillText(journal.slice(0, 95), 48, preview.height - 40);
    }
    ctx.restore();
  }

  function watchScreenshotModal() {
    const modal = document.getElementById("screenshot-modal");
    if (!modal) return;
    new MutationObserver(() => {
      if (modal.classList.contains("visible")) setTimeout(annotateScreenshot, 80);
      else delete modal.dataset.countedShot;
    }).observe(modal, { attributes: true, attributeFilter: ["class"] });
  }

  function updateExplainerSupport() {
    const card = document.getElementById("explainer-card");
    if (!card || !card.closest("#explainer-modal.visible")) return;
    let support = document.getElementById("explainer-support");
    if (!support) {
      support = document.createElement("div");
      support.id = "explainer-support";
      card.insertBefore(support, document.getElementById("explainer-text"));
    }
    const title = document.getElementById("explainer-title")?.textContent || "Matter";
    const summaries = {
      early: `${title}: watch what the tiny pieces do when things get hotter or colder.`,
      core: `${title}: connect the big object to the molecule cam, then test it with the sliders.`,
      advanced: `${title}: focus on particle energy, attraction, and threshold temperatures.`
    };
    const next = summaries[learningMode] || summaries.core;
    if (support.textContent !== next) support.textContent = next;
  }

  function explainChallengeSuccess() {
    const modal = document.getElementById("challenge-success");
    if (!modal) return;
    new MutationObserver(() => {
      if (!modal.classList.contains("visible")) {
        delete modal.dataset.countedChallenge;
        return;
      }
      if (!modal.dataset.countedChallenge) {
        modal.dataset.countedChallenge = "true";
        stats.challenges += 1;
        saveStats();
      }
      const message = document.getElementById("success-message");
      if (message && !message.dataset.explained) {
        message.dataset.explained = "true";
        message.textContent = `${message.textContent} ${transitionSentence(lastState, stateFor(selectedId), selectedId)}`;
      }
    }).observe(modal, { attributes: true, attributeFilter: ["class"] });
  }

  ready(() => {
    const wait = setInterval(() => {
      if (!document.getElementById("app")?.classList.contains("visible")) return;
      clearInterval(wait);
      makeUi();
      enhanceTray();
      watchScreenshotModal();
      explainChallengeSuccess();
      new MutationObserver(() => setTimeout(updateExplainerSupport, 0)).observe(document.getElementById("explainer-modal"), { attributes: true, attributeFilter: ["class"] });
      updateMaterial(selectedId);
      updateInsight();
      new MutationObserver(enhanceTray).observe(document.getElementById("tray-grid"), { childList: true });
      setInterval(updateInsight, 500);
    }, 100);
  });
})();
