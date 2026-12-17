import { useCallback, useEffect, useRef, useState } from 'react';

export function useSpeechRecognition({ lang = 'en-IN', onTranscript } = {}) {
  const SpeechRecognitionCtor =
    typeof window !== 'undefined'
      ? window.SpeechRecognition || window.webkitSpeechRecognition
      : null;

  const supported = Boolean(SpeechRecognitionCtor);
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState('');
  const recognitionRef = useRef(null);
  const onTranscriptRef = useRef(onTranscript);
  onTranscriptRef.current = onTranscript;

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.abort?.();
        recognitionRef.current.stop?.();
      } catch {
        // Ignore stop errors on already-stopped instances
      }
      recognitionRef.current = null;
    }
    setIsListening(false);
  }, []);

  useEffect(() => () => stopListening(), [stopListening]);

  const startListening = useCallback(() => {
    if (!SpeechRecognitionCtor) {
      setError(
        'Voice input is not supported in this browser (try Chrome, Edge, or Safari over HTTPS/localhost). You can type your question below.'
      );
      return;
    }

    // Toggle off cleanly on repeated click
    if (isListening || recognitionRef.current) {
      stopListening();
      return;
    }

    setError('');
    try {
      const recognition = new SpeechRecognitionCtor();
      recognition.lang = lang;
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        setIsListening(false);
        recognitionRef.current = null;
        if (transcript.trim() && onTranscriptRef.current) {
          onTranscriptRef.current(transcript.trim());
        }
      };

      recognition.onerror = (event) => {
        const code = event?.error || 'unknown';
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          setError('Microphone permission was denied. Please allow mic access in your browser or type your question.');
        } else if (code === 'no-speech') {
          setError('No speech was detected. Please click the mic and speak clearly, or type your question.');
        } else if (code === 'audio-capture') {
          setError('No microphone device was found. Please check your mic or type your question.');
        } else if (code === 'network') {
          setError('Browser speech recognition service could not connect. Please type your question below.');
        } else if (code !== 'aborted') {
          setError('Voice input encountered an issue. Please type your question instead.');
        }
        setIsListening(false);
        recognitionRef.current = null;
      };

      recognition.onend = () => {
        setIsListening(false);
        recognitionRef.current = null;
      };

      recognitionRef.current = recognition;
      setIsListening(true);
      recognition.start();
    } catch {
      setIsListening(false);
      recognitionRef.current = null;
      setError('Unable to start voice recognition. Please type your question.');
    }
  }, [SpeechRecognitionCtor, isListening, lang, stopListening]);

  return {
    supported,
    isListening,
    error,
    clearError: () => setError(''),
    startListening,
    stopListening,
  };
}
