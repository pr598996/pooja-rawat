const idea = document.querySelector("#idea");
const character = document.querySelector("#character");
const mood = document.querySelector("#mood");
const language = document.querySelector("#language");
const pace = document.querySelector("#pace");
const makeButton = document.querySelector("#make-prompts");
const copyAllButton = document.querySelector("#copy-all");
const parts = document.querySelector("#parts");

const moods = {
  mystery: "mysterious, curious, and surprising",
  funny: "playful, funny, and expressive",
  inspiring: "hopeful, uplifting, and heartfelt",
  satisfying: "visually satisfying, precise, and calming"
};

function paceLine() {
  return pace.value === "fast"
    ? "Use punchy cuts every 1–2 seconds, clear visual action, and no slow introduction."
    : "Use smooth cinematic camera movement and a steady, easy-to-follow pace.";
}

function buildPrompt(part, story, characterText) {
  const continuity = "Keep the same character design throughout: " + characterText + ". Vertical 9:16 video, same colors and visual style in every part. Mood: " + moods[mood.value] + ". " + paceLine();
  const languageLine = "Spoken line in " + language.value + "; leave room for captions added in editing.";
  const base = "Create exactly 10 seconds of footage. " + continuity + " Story idea: " + story + " ";
  if (part === 1) {
    return base + "PART 1 — HOOK (0–10s): Open on an instantly unusual close-up in the first second. Show the character noticing a strange detail, then moving toward it. At 7–10s, reveal a clue that cuts naturally into part 2. " + languageLine;
  }
  if (part === 2) {
    return base + "PART 2 — TWIST (10–20s): Continue from the exact pose and camera position at the end of part 1. The character follows the clue; raise the stakes with one unexpected visual change. End at 18–20s on a clear reveal that leads into the final part. " + languageLine;
  }
  return base + "PART 3 — PAYOFF + LOOP (20–30s): Continue the reveal from part 2 and give the character a satisfying or surprising payoff. In the final second, return to the opening composition from part 1 so the short loops smoothly when replayed. " + languageLine;
}

function makeCard(number, title, prompt) {
  const card = document.createElement("article");
  card.className = "part";
  card.innerHTML = '<div class="part-head"><span class="part-number"></span><span class="part-time"></span></div><h3></h3><p></p><button class="copy-part" type="button">Copy prompt</button>';
  card.querySelector(".part-number").textContent = "PART 0" + number;
  card.querySelector(".part-time").textContent = ((number - 1) * 10) + "–" + (number * 10) + " SEC";
  card.querySelector("h3").textContent = title;
  card.querySelector("p").textContent = prompt;
  card.querySelector(".copy-part").addEventListener("click", () => copyText(prompt, card.querySelector(".copy-part")));
  return card;
}

async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = "Copied!";
    setTimeout(() => { button.textContent = "Copy prompt"; }, 1200);
  } catch {
    button.textContent = "Select and copy";
    const range = document.createRange();
    range.selectNodeContents(button.previousElementSibling);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }
}

makeButton.addEventListener("click", () => {
  const story = idea.value.trim();
  if (!story) {
    idea.focus();
    idea.placeholder = "Type your short-video idea first…";
    return;
  }
  const characterText = character.value.trim() || "the same main character";
  const prompts = [
    buildPrompt(1, story, characterText),
    buildPrompt(2, story, characterText),
    buildPrompt(3, story, characterText)
  ];
  parts.replaceChildren(
    makeCard(1, "Hook", prompts[0]),
    makeCard(2, "Twist", prompts[1]),
    makeCard(3, "Payoff + loop", prompts[2])
  );
  copyAllButton.disabled = false;
  copyAllButton.onclick = () => copyText(prompts.join("\n\n"), copyAllButton);
});

copyAllButton.addEventListener("click", () => {});
