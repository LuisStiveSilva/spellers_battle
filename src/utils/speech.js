const ENGLISH_LANG = "en-US";

function pickEnglishVoice() {
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang === ENGLISH_LANG) ||
    voices.find((v) => v.lang?.startsWith("en")) ||
    null
  );
}

function speak(text, { rate = 1 } = {}) {
  if (!("speechSynthesis" in window)) {
    alert("Tu navegador no soporta la lectura en voz alta.");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = ENGLISH_LANG;
  utterance.rate = rate;
  const voice = pickEnglishVoice();
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
}

export function speakWord(word) {
  speak(word, { rate: 0.9 });
}

export function spellWord(word) {
  const letters = word.split("").join(", ");
  speak(letters, { rate: 0.6 });
}
