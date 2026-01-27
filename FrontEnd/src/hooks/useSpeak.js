import { useEffect, useRef } from "react";
import { useAccessibility } from "./useAccessibility";

const useSpeak = () => {
  const { state } = useAccessibility();
  const elementRef = useRef(null);
  const utteranceRef = useRef(null);
  const voicesRef = useRef([]);

  // Load voices when available
  useEffect(() => {
    const synth = window.speechSynthesis;
    
    const loadVoices = () => {
      voicesRef.current = synth.getVoices();
    };

    loadVoices();
    
    // Chrome needs this listener
    if (synth.onvoiceschanged !== undefined) {
      synth.onvoiceschanged = loadVoices;
    }

    return () => {
      if (synth.onvoiceschanged !== undefined) {
        synth.onvoiceschanged = null;
      }
    };
  }, []);

  useEffect(() => {
    // Return if not sound active or element dont exists
    if (!state.soundActive || !elementRef.current) return;

    const synth = window.speechSynthesis;
    // Get the element to sound 
    const element = elementRef.current;

    const speakText = () => {
      // Cancel previous speech
      synth.cancel();

      // Get text from aria label or textContent
      const text =
        element.getAttribute("aria-label") || element.textContent;

      if (text && text.trim()) {
        utteranceRef.current = new SpeechSynthesisUtterance(
          text.trim()
        );

        // Set Spanish voice
        const spanishVoice = voicesRef.current.find(
          (voice) => voice.lang === "es-ES" || voice.lang.startsWith("es")
        );

        if (spanishVoice) {
          utteranceRef.current.voice = spanishVoice;
        }

        utteranceRef.current.lang = "es-ES";

        synth.speak(utteranceRef.current);
      }
    };

    const stopSpeaking = () => {
      synth.cancel();
    };

    // Events to speak
    element.addEventListener("mouseenter", speakText);
    element.addEventListener("focus", speakText);
    element.addEventListener("mouseleave", stopSpeaking);
    element.addEventListener("blur", stopSpeaking);

    return () => {
      synth.cancel();
      element.removeEventListener("mouseenter", speakText);
      element.removeEventListener("focus", speakText);
      element.removeEventListener("mouseleave", stopSpeaking);
      element.removeEventListener("blur", stopSpeaking);
    };
  }, [state.soundActive]);

  return elementRef;
};

export default useSpeak;
