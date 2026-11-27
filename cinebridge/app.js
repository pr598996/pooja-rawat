const languageSelect = document.querySelector("#target-language");
const outputSelect = document.querySelector("#output-device");
const translationText = document.querySelector("#translation-text");
const statusText = document.querySelector("#status");
const playButton = document.querySelector("#play-sample");
const stopButton = document.querySelector("#stop-sample");

const sampleLines = {
  "hi-IN": { text: "मुझे उम्मीद नहीं थी कि तुम यहाँ मिलोगे।", speech: "मुझे उम्मीद नहीं थी कि तुम यहाँ मिलोगे।" },
  "en-US": { text: "I didn't expect to see you here.", speech: "I didn't expect to see you here." },
  "es-ES": { text: "No esperaba encontrarte aquí.", speech: "No esperaba encontrarte aquí." },
  "fr-FR": { text: "Je ne m'attendais pas à te voir ici.", speech: "Je ne m'attendais pas à te voir ici." },
};

function updateSample() {
  const language = languageSelect.value;
  const sample = sampleLines[language];
  translationText.textContent = sample.text;
  translationText.lang = language;
}

languageSelect.addEventListener("change", updateSample);

playButton.addEventListener("click", () => {
  updateSample();
  if (!("speechSynthesis" in window)) {
    statusText.textContent = "Your browser cannot play the voice sample. The text preview is still available.";
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(sampleLines[languageSelect.value].speech);
  utterance.lang = languageSelect.value;
  utterance.rate = 0.92;
  utterance.onstart = () => {
    playButton.disabled = true;
    stopButton.disabled = false;
    statusText.textContent = "Playing a sample in " + languageSelect.selectedOptions[0].text + " through your device's default audio output. This is not live movie translation.";
  };
  utterance.onend = () => {
    playButton.disabled = false;
    stopButton.disabled = true;
  };
  utterance.onerror = () => {
    playButton.disabled = false;
    stopButton.disabled = true;
    statusText.textContent = "The browser could not play this sample voice. Try another language or check your audio settings.";
  };
  window.speechSynthesis.speak(utterance);
});

stopButton.addEventListener("click", () => {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  playButton.disabled = false;
  stopButton.disabled = true;
  statusText.textContent = "Sample stopped. Demo is not connected to movie audio.";
});

outputSelect.addEventListener("change", () => {
  statusText.textContent = "Selected " + outputSelect.value.toLowerCase() + " as your preference. Sample playback uses your computer's default audio output.";
});

updateSample();
