const form = document.querySelector("#idea-form");
const topicField = document.querySelector("#topic");
const clipList = document.querySelector("#clip-list");
const downloadButton = document.querySelector("#download-all");
const metadata = document.querySelector("#metadata");
let latestPlan = null;

const clean = (value) => value.trim().replace(/[.!?]+$/, "");
const cap = (value) => value.charAt(0).toUpperCase() + value.slice(1);

function makePlan({ topic, niche, audience, language, energy }) {
  const idea = clean(topic);
  const audienceLine = audience.trim() || "curious viewers";
  const pacing = {
    rapid: "Use rapid cuts every 1–2 seconds, punchy sound hits, and constant visual motion. Keep the energy high for the entire clip; no slow intro.",
    dramatic: "Use quick, suspenseful cuts every 1–2 seconds, rising tension, and dramatic sound hits. Keep the action moving for the entire clip; no slow intro.",
    playful: "Use playful quick cuts every 1–2 seconds, surprising visual changes, and upbeat sound hits. Keep the energy up for the entire clip; no slow intro.",
  }[energy];
  const voiceStyle = language === "Hinglish" ? "natural Hinglish, simple words" : language === "Hindi" ? "natural conversational Hindi" : "clear conversational English";
  const visual = `Create a 10-second vertical 9:16 YouTube Shorts clip about “${idea}.” Audience: ${audienceLine}. Niche: ${niche}. Use a cinematic, realistic style with bold contrast and a consistent color palette. Keep the same main subject, setting, and visual design across all three parts. ${pacing} Do not generate logos or text; add captions later in an editor.`;

  const parts = [
    {
      timing: "0–10 SEC · THE HOOK",
      headline: "Grab attention in the first frame",
      visual: `${visual}\n\nPART 1 — Start on the most surprising visual consequence of “${idea}” in the very first frame. Push the camera toward the main subject and reveal one strange detail. Do not explain everything yet.\n\nVoiceover in ${voiceStyle}: “${cap(idea)}—what would happen next? The first change would shock you.” Keep the line short and fully within 10 seconds.\n\nEnd with an unresolved visual question that can continue seamlessly into part 2.`,
      caption: "WAIT—WHAT HAPPENS NEXT?",
    },
    {
      timing: "10–20 SEC · THE BUILD",
      headline: "Escalate without losing continuity",
      visual: `${visual}\n\nPART 2 — Continue directly from part 1’s final camera position, subject, lighting, and color palette. Show two or three fast visual consequences of “${idea},” making each one feel bigger than the last. Give one partial answer, then raise a new question.\n\nVoiceover in ${voiceStyle}: “Here’s what happens next: the effects keep building. But there’s one consequence most people miss…” Keep the line short and fully within 10 seconds.\n\nEnd on a dramatic detail that part 3 can reveal.`,
      caption: "AND IT GETS EVEN STRANGER…",
    },
    {
      timing: "20–30 SEC · THE PAYOFF + LOOP",
      headline: "Pay it off, then connect back to the hook",
      visual: `${visual}\n\nPART 3 — Continue from part 2’s last shot. Reveal the biggest consequence of “${idea}” and give a concise, satisfying explanation. Finish with a visual or question that echoes part 1’s opening, so the final moment can loop naturally back to the first frame.\n\nVoiceover in ${voiceStyle}: “The surprising answer is finally clear. What should we imagine next?” Keep the line short and fully within 10 seconds.\n\nEnd with a quick match-cut that connects to part 1.`,
      caption: "THE ANSWER CHANGES EVERYTHING",
    },
  ];
  const title = `${cap(idea)}? | 3-part Shorts`; 
  const caption = `A 30-second, three-part ${niche.toLowerCase()} Short for ${audienceLine}. #Shorts #${niche.replace(/[^a-z0-9]/gi, "")} #WhatIf`;
  return { idea, parts, title, caption };
}

function renderPlan(plan) {
  document.querySelector("#output-title").textContent = plan.idea.length > 34 ? `${plan.idea.slice(0, 31)}…` : plan.idea;
  clipList.innerHTML = plan.parts.map((part, index) => `
    <article class="clip-card">
      <span class="clip-index">0${index + 1}</span>
      <div>
        <p class="clip-timing">${part.timing}</p>
        <h3>${part.headline}</h3>
        <p>${part.caption}</p>
      </div>
      <button class="copy-button" type="button" data-copy="${index}" aria-label="Copy part ${index + 1} prompt">Copy prompt</button>
    </article>`).join("");
  document.querySelector("#title-suggestion").textContent = plan.title;
  document.querySelector("#caption-suggestion").textContent = plan.caption;
  metadata.hidden = false;
  downloadButton.disabled = false;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const topic = topicField.value.trim();
  if (!topic) {
    topicField.focus();
    return;
  }
  latestPlan = makePlan({
    topic,
    niche: document.querySelector("#niche").value,
    audience: document.querySelector("#audience").value,
    language: document.querySelector("#language").value,
    energy: document.querySelector("#energy").value,
  });
  renderPlan(latestPlan);
});

clipList.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-copy]");
  if (!button || !latestPlan) return;
  const part = latestPlan.parts[Number(button.dataset.copy)];
  try {
    await navigator.clipboard.writeText(part.visual);
    button.textContent = "Copied";
    window.setTimeout(() => { button.textContent = "Copy prompt"; }, 1300);
  } catch {
    button.textContent = "Select text";
  }
});

downloadButton.addEventListener("click", () => {
  if (!latestPlan) return;
  const content = [
    `SCROLLSTOP STUDIO — ${latestPlan.idea}`,
    "Three connected 10-second YouTube Shorts prompts",
    "",
    ...latestPlan.parts.flatMap((part, index) => [`PART ${index + 1} · ${part.timing}`, part.visual, ""]),
    `TITLE: ${latestPlan.title}`,
    `CAPTION: ${latestPlan.caption}`,
    "",
    "Note: Prompts can support creative planning but cannot guarantee views or virality.",
  ].join("\n");
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "scrollstop-shorts-plan.txt";
  link.click();
  URL.revokeObjectURL(link.href);
});
