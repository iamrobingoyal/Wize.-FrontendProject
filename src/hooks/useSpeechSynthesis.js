import { useCallback, useEffect, useRef, useState } from 'react';

export function useSpeechSynthesis() {
  const synth =
    typeof window !== 'undefined' && 'speechSynthesis' in window
      ? window.speechSynthesis
      : null;

  const supported = Boolean(synth && typeof window.SpeechSynthesisUtterance !== 'undefined');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingId, setSpeakingId] = useState(null);
  const [error, setError] = useState('');
  const speakTimerRef = useRef(null);

  const stop = useCallback(() => {
    if (speakTimerRef.current) {
      clearTimeout(speakTimerRef.current);
      speakTimerRef.current = null;
    }
    if (synth) {
      try {
        synth.cancel();
      } catch {
        // Ignore cancellation failures
      }
    }
    setIsSpeaking(false);
    setSpeakingId(null);
  }, [synth]);

  useEffect(() => () => stop(), [stop]);

  const speak = useCallback(
    (text, { lang = 'en-IN', id = null } = {}) => {
      if (!supported) {
        setError('Voice playback is not available in this browser.');
        return;
      }
      const cleanText = String(text || '').trim();
      if (!cleanText) return;

      setError('');
      if (speakTimerRef.current) {
        clearTimeout(speakTimerRef.current);
        speakTimerRef.current = null;
      }

      const startUtterance = () => {
        try {
          if (typeof synth.resume === 'function') {
            synth.resume();
          }

          const utterance = new window.SpeechSynthesisUtterance(cleanText);
          utterance.lang = lang;
          utterance.rate = 0.98;

          const voices = typeof synth.getVoices === 'function' ? synth.getVoices() : [];
          if (voices.length > 0) {
            const preferred =
              voices.find(
                (v) => v.localService && v.lang?.toLowerCase().startsWith(lang.toLowerCase())
              ) ||
              voices.find((v) => v.lang?.toLowerCase().startsWith(lang.toLowerCase())) ||
              voices.find((v) => v.localService && v.lang?.toLowerCase().startsWith('en')) ||
              voices.find((v) => v.lang?.toLowerCase().startsWith('en'));
            if (preferred) {
              utterance.voice = preferred;
            }
          }

          utterance.onend = () => {
            setIsSpeaking(false);
            setSpeakingId(null);
          };
          utterance.onerror = () => {
            setIsSpeaking(false);
            setSpeakingId(null);
            setError('Unable to play voice output right now.');
          };

          setIsSpeaking(true);
          setSpeakingId(id);
          synth.speak(utterance);
        } catch {
          setIsSpeaking(false);
          setSpeakingId(null);
          setError('Voice playback is unavailable in this browser.');
        }
      };

      try {
        if (synth.speaking || synth.pending) {
          synth.cancel();
          speakTimerRef.current = setTimeout(startUtterance, 50);
        } else {
          startUtterance();
        }
      } catch {
        startUtterance();
      }
    },
    [supported, synth]
  );

  return {
    supported,
    isSpeaking,
    speakingId,
    error,
    speak,
    stop,
  };
}
