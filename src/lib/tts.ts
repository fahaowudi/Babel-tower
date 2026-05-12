// Youdao Dictionary TTS as primary engine (domestic CDN, all 8 languages)
// Pre-generated static audio for Cantonese (edge-tts zh-HK-HiuGaaiNeural)
// Web Speech API as last-resort fallback

let currentAudio: HTMLAudioElement | null = null;

function playStaticAudio(url: string, rate: number): Promise<void> {
  return new Promise((resolve, reject) => {
    stop();
    const audio = new Audio(url);
    audio.playbackRate = rate;
    currentAudio = audio;
    const cleanup = () => {
      audio.onended = null;
      audio.onerror = null;
      if (currentAudio === audio) currentAudio = null;
    };
    audio.onended = () => { cleanup(); resolve(); };
    audio.onerror = () => { cleanup(); reject(new Error("Static audio failed")); };
    audio.play().catch(() => { cleanup(); reject(new Error("Audio play blocked")); });
  });
}

function playYoudaoTTS(text: string, langCode: string, rate: number): Promise<void> {
  return new Promise((resolve, reject) => {
    stop();
    const url = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(text)}&type=2&le=${langCode}`;
    const audio = new Audio(url);
    audio.playbackRate = rate;
    currentAudio = audio;

    const cleanup = () => {
      audio.onended = null;
      audio.onerror = null;
      if (currentAudio === audio) currentAudio = null;
    };

    audio.onended = () => { cleanup(); resolve(); };
    audio.onerror = () => { cleanup(); reject(new Error("Youdao TTS failed")); };

    audio.play().catch(() => { cleanup(); reject(new Error("Audio play blocked")); });
  });
}

// Web Speech API fallback
const BCP47: Record<string, string> = {
  zh: "zh-CN",
  en: "en-US",
  ja: "ja-JP",
  ko: "ko-KR",
  de: "de-DE",
  fr: "fr-FR",
  es: "es-ES",
  vi: "vi-VN",
  yue: "zh-HK",
};

function findVoice(langCode: string): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const bcp47 = BCP47[langCode];
  if (!bcp47) return null;
  const voices = window.speechSynthesis.getVoices();
  return voices.find((v) => v.lang === bcp47)
    || (langCode === "yue"
      ? voices.find((v) => v.lang === "zh-HK" || v.lang === "yue-HK" || /cantonese/i.test(v.name))
      : null)
    || voices.find((v) => v.lang.startsWith(bcp47.split("-")[0]))
    || null;
}

let currentUtterance: SpeechSynthesisUtterance | null = null;

function playBrowserTTS(text: string, langCode: string, rate: number): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      reject(new Error("No browser TTS"));
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const voice = findVoice(langCode);
    if (voice) { u.voice = voice; u.lang = voice.lang; }
    else { u.lang = BCP47[langCode] || langCode; }
    u.rate = rate;
    u.onend = () => { currentUtterance = null; resolve(); };
    u.onerror = (e) => {
      currentUtterance = null;
      if (e.error === "canceled" || e.error === "interrupted") resolve();
      else reject(e);
    };
    currentUtterance = u;
    window.speechSynthesis.speak(u);
  });
}

export async function speak(text: string, langCode: string, wordId?: string, rate: number = 1.0): Promise<void> {
  // Cantonese: use pre-generated static audio, fallback to browser TTS
  if (langCode === "yue") {
    if (wordId) {
      try {
        await playStaticAudio(`/audio/yue/${wordId}.mp3`, rate);
        return;
      } catch {
        // fallback to browser TTS
      }
    }
    await playBrowserTTS(text, langCode, rate * 0.85);
    return;
  }
  try {
    await playYoudaoTTS(text, langCode, rate);
  } catch {
    await playBrowserTTS(text, langCode, rate * 0.85);
  }
}

export function stop(): void {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    currentUtterance = null;
  }
}
