const promptBox = document.querySelector("#prompt");
const charCount = document.querySelector("#char-count");
const runButton = document.querySelector("#run-button");
const runStatus = document.querySelector("#run-status");
const resultGrid = document.querySelector("#result-grid");
const selectAll = document.querySelector("#select-all");

const providers = {
  ollama: {
    name: "Ollama local",
    message: "A real answer would come from an open model running on your computer. Connect Ollama to enable it; speed depends on your hardware."
  },
  gemini: {
    name: "Gemini API",
    message: "A real answer would come from a selected Gemini model. A user-controlled connection and current quota check are required."
  },
  groq: {
    name: "Groq API",
    message: "A real answer would come from a selected Groq model. A user-controlled connection and current rate-limit check are required."
  }
};

promptBox.addEventListener("input", () => {
  charCount.textContent = promptBox.value.length + " / 1200";
});

selectAll.addEventListener("click", () => {
  const checks = [...document.querySelectorAll(".provider-check")];
  const shouldSelect = checks.some((check) => !check.checked);
  checks.forEach((check) => { check.checked = shouldSelect; });
  selectAll.textContent = shouldSelect ? "Clear selection" : "Select all";
});

function checkedProviders() {
  return [...document.querySelectorAll(".provider-card")]
    .filter((card) => card.querySelector(".provider-check").checked)
    .map((card) => {
      const id = card.dataset.provider;
      const time = Math.max(2, Math.min(60, Number(card.querySelector(".time-input").value) || 12));
      return { id, time, ...providers[id] };
    });
}

function renderResult(provider) {
  const card = document.createElement("article");
  card.className = "result-card";
  card.innerHTML = '<div class="result-head"><strong></strong><span class="result-meta">SIMULATED · ' + provider.time + ' SEC LIMIT</span></div><p></p><small>NO AI SERVICE CALLED · NO PROMPT SENT</small>';
  card.querySelector("strong").textContent = provider.name;
  card.querySelector("p").textContent = provider.message;
  return card;
}

runButton.addEventListener("click", async () => {
  const selected = checkedProviders();
  if (!promptBox.value.trim()) {
    runStatus.textContent = "Write a prompt first.";
    promptBox.focus();
    return;
  }
  if (!selected.length) {
    runStatus.textContent = "Choose at least one tool.";
    return;
  }

  runButton.disabled = true;
  runStatus.textContent = "Showing a simulated preview…";
  resultGrid.replaceChildren();
  const mode = document.querySelector("#run-mode").value;

  if (mode === "parallel") {
    selected.forEach((provider) => resultGrid.append(renderResult(provider)));
    await new Promise((resolve) => setTimeout(resolve, 450));
  } else {
    for (const provider of selected) {
      runStatus.textContent = "Previewing " + provider.name + "…";
      await new Promise((resolve) => setTimeout(resolve, 220));
      resultGrid.append(renderResult(provider));
    }
  }

  runStatus.textContent = selected.length + " simulated preview" + (selected.length === 1 ? "" : "s") + " ready. No AI service was called.";
  runButton.disabled = false;
});
