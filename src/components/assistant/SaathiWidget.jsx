import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAssistant } from '../../context/AssistantContext.jsx';
import { useAccessibility } from '../../hooks/useAccessibility.js';
import { useAuth } from '../../hooks/useAuth.js';
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition.js';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis.js';
import { askSaathi } from '../../services/assistantService.js';
import { SAATHI_SUGGESTED_QUESTIONS } from '../../data/safetyKnowledge.js';
import { Button } from '../common/Button.jsx';
import { SelectDropdown } from '../common/SelectDropdown.jsx';
import {
  ArrowRightIcon,
  CloseIcon,
  MessageCircleIcon,
  MicIcon,
  VolumeIcon,
} from '../common/Icons.jsx';

const QUICK_GUIDE_ROUTES = [
  {
    route: '/shield',
    label: 'Check Message (Shield)',
    spokenCue: 'Opening Wize Shield. Paste any suspicious message to inspect it safely.',
  },
  {
    route: '/academy/demo',
    label: '5-Min Intro Demo',
    spokenCue: 'Opening the free introductory lesson in Wize Academy.',
  },
  {
    route: '/academy',
    label: 'All Modules',
    spokenCue: 'Opening Wize Academy modules.',
  },
  {
    route: '/help',
    label: 'Emergency 1930',
    spokenCue: 'Opening Wize Emergency Help with Helpline 1930 and cybercrime portal details.',
  },
];

function getContextBanner(pathname, pageContext) {
  if (pathname.startsWith('/shield')) {
    return pageContext?.suggestedCategory
      ? `Shield context: Ask about "${pageContext.suggestedCategory}" indicators without sharing your original message.`
      : 'Shield context: Ask what a warning indicator means or say "open academy".';
  }
  if (pathname.startsWith('/academy')) {
    return 'Academy context: Ask about UPI, OTP, QR safety, or say "open shield" to check a message.';
  }
  if (pathname.startsWith('/help')) {
    return 'Help context: Ask about 1930 reporting steps or securing your bank account.';
  }
  return 'Voice & text companion: Say or type "open shield", "open academy", or ask any safety question.';
}

export function SaathiWidget() {
  const {
    isOpen,
    pageContext,
    queuedPrompt,
    openAssistant,
    closeAssistant,
    clearQueuedPrompt,
  } = useAssistant();
  const { language, readAloud, t } = useAccessibility();
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const headingId = useId();
  const fabRef = useRef(null);
  const inputRef = useRef(null);
  const abortRef = useRef(null);
  const navTimerRef = useRef(null);

  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Namaste! I am Wize Saathi. Ask a question, tap a destination below to navigate with voice guidance, or say "open shield", "open academy", or "help".',
      sourceLabel: 'Built-in Wize Guidance',
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [lastFailedQuery, setLastFailedQuery] = useState('');
  const [speechLang, setSpeechLang] = useState(language === 'hinglish' ? 'en-IN' : 'en-US');

  const {
    speak,
    stop: stopSpeaking,
    isSpeaking,
    speakingId,
    error: ttsError,
    supported: ttsSupported,
  } = useSpeechSynthesis();

  useEffect(() => {
    setSpeechLang(language === 'hinglish' ? 'en-IN' : 'en-US');
  }, [language]);

  const navigateWithVoice = useCallback(
    (route, spokenCue) => {
      if (ttsSupported && spokenCue) {
        speak(spokenCue, { lang: speechLang, id: `nav-${route}` });
      }
      navigate(route);
      closeAssistant();
    },
    [closeAssistant, navigate, speak, speechLang, ttsSupported]
  );

  const sendQuery = useCallback(
    async (textToSend, { fromVoice = false } = {}) => {
      const clean = String(textToSend || '').trim();
      if (!clean || isLoading) return;

      if (abortRef.current) {
        abortRef.current.abort();
      }
      const controller = new AbortController();
      abortRef.current = controller;

      setErrorMsg('');
      setLastFailedQuery('');
      setInput('');

      const userMsg = {
        id: `u-${Date.now()}`,
        role: 'user',
        text: clean,
      };
      setMessages((prev) => [...prev, userMsg]);
      setIsLoading(true);

      try {
        const res = await askSaathi({
          query: clean,
          pageContext,
          signal: controller.signal,
        });

        if (controller.signal.aborted) return;

        if (!res.ok) {
          setErrorMsg(res.error || 'Could not process that question.');
          setLastFailedQuery(clean);
          return;
        }

        const msgId = `a-${Date.now()}`;
        const assistantMsg = {
          id: msgId,
          role: 'assistant',
          text: res.text,
          sourceLabel: res.sourceLabel,
          apiNotice: res.apiNotice,
          referenceTitle: res.referenceTitle,
          referenceExtract: res.referenceExtract,
          referenceUrl: res.referenceUrl,
          actionRoute: res.actionRoute,
          actionLabel: res.actionLabel,
        };
        setMessages((prev) => [...prev, assistantMsg]);

        if ((fromVoice || readAloud || res.navigateTo) && ttsSupported) {
          speak(res.text, { lang: speechLang, id: msgId });
        }

        if (res.navigateTo) {
          if (navTimerRef.current) clearTimeout(navTimerRef.current);
          navTimerRef.current = setTimeout(() => {
            navigate(res.navigateTo);
          }, 450);
        }
      } catch {
        if (!controller.signal.aborted) {
          setErrorMsg('Unable to fetch guidance right now. Please retry.');
          setLastFailedQuery(clean);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    },
    [isLoading, navigate, pageContext, readAloud, speechLang, speak, ttsSupported]
  );

  const {
    supported: sttSupported,
    isListening,
    error: sttError,
    startListening,
    stopListening,
  } = useSpeechRecognition({
    lang: speechLang,
    onTranscript: (transcript) => {
      setInput(transcript);
      sendQuery(transcript, { fromVoice: true });
    },
  });

  // Trigger queued contextual prompts (e.g., "Ask Saathi" from Shield or Home)
  useEffect(() => {
    if (isOpen && queuedPrompt) {
      const prompt = queuedPrompt;
      clearQueuedPrompt();
      sendQuery(prompt);
    }
  }, [isOpen, queuedPrompt, clearQueuedPrompt, sendQuery]);

  // Focus & Escape management + cleanup on unmount/close
  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      const handleKeyDown = (event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          closeAssistant();
        }
      };
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
    return undefined;
  }, [isOpen, closeAssistant]);

  useEffect(() => {
    return () => {
      if (navTimerRef.current) clearTimeout(navTimerRef.current);
      abortRef.current?.abort();
      stopListening();
      stopSpeaking();
    };
  }, [stopListening, stopSpeaking]);

  const handleClose = () => {
    stopListening();
    stopSpeaking();
    closeAssistant();
    fabRef.current?.focus();
  };

  const handleClear = () => {
    stopSpeaking();
    setErrorMsg('');
    setLastFailedQuery('');
    setMessages([
      {
        id: 'welcome-reset',
        role: 'assistant',
        text: 'Conversation cleared. Tap a guide button or ask me where you want to go.',
        sourceLabel: 'Built-in Wize Guidance',
      },
    ]);
  };

  return (
    <>
      <button
        ref={fabRef}
        type="button"
        className="saathi-fab"
        onClick={() => openAssistant({ section: location.pathname.slice(1) || 'home' })}
        aria-label="Open Wize Saathi assistant"
        aria-expanded={isOpen}
      >
        <MessageCircleIcon size={19} />
        <span>Wize Saathi</span>
      </button>

      {isOpen && (
        <div
          className="saathi-drawer-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          <aside
            className="saathi-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby={headingId}
          >
            <div className="saathi-drawer__header">
              <div>
                <h2 id={headingId} style={{ fontSize: '1.2rem', marginBottom: '0.15rem' }}>
                  {t('saathi.title')}
                </h2>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: 0 }}>
                  {t('saathi.tagline')}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '0.35rem' }}>
                <Button variant="ghost" size="sm" onClick={handleClear}>
                  {t('saathi.clear')}
                </Button>
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={handleClose}
                  aria-label="Close Wize Saathi"
                >
                  <CloseIcon size={18} />
                </button>
              </div>
            </div>

            <div className="saathi-drawer__context">
              <span>{getContextBanner(location.pathname, pageContext)}</span>
              {!isAuthenticated && (
                <span className="pill" style={{ fontSize: '0.73rem' }}>
                  Guest Guidance
                </span>
              )}
            </div>

            <div className="saathi-drawer__nav-bar">
              <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                Guided Voice Navigation
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {QUICK_GUIDE_ROUTES.map((item) => (
                  <button
                    key={item.route}
                    type="button"
                    className="btn btn--secondary btn--sm"
                    style={{ minHeight: '2rem', padding: '0.3rem 0.7rem', fontSize: '0.8rem' }}
                    onClick={() => navigateWithVoice(item.route, item.spokenCue)}
                  >
                    <span>{item.label}</span>
                    <ArrowRightIcon size={13} />
                  </button>
                ))}
              </div>
            </div>

            <div className="saathi-drawer__messages">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`saathi-bubble ${
                    msg.role === 'user' ? 'saathi-bubble--user' : 'saathi-bubble--assistant'
                  }`}
                >
                  <p style={{ marginBottom: msg.role === 'assistant' ? '0.5rem' : 0 }}>
                    {msg.text}
                  </p>

                  {msg.referenceExtract && (
                    <div className="saathi-ref-box">
                      <strong style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                        Background Reference: {msg.referenceTitle}
                      </strong>
                      <span>{msg.referenceExtract}</span>
                    </div>
                  )}

                  {msg.role === 'assistant' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                      {msg.sourceLabel && (
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                          Source: {msg.sourceLabel}
                        </span>
                      )}
                      {msg.apiNotice && (
                        <span style={{ fontSize: '0.75rem', color: 'var(--color-warning)' }}>
                          {msg.apiNotice}
                        </span>
                      )}
                      <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginTop: '0.15rem' }}>
                        {ttsSupported && (
                          <button
                            type="button"
                            className="btn btn--secondary btn--sm"
                            onClick={() => {
                              if (isSpeaking && speakingId === msg.id) {
                                stopSpeaking();
                              } else {
                                speak(msg.text, { lang: speechLang, id: msg.id });
                              }
                            }}
                          >
                            <VolumeIcon size={15} />
                            <span>
                              {isSpeaking && speakingId === msg.id
                                ? t('saathi.stop')
                                : t('saathi.listen')}
                            </span>
                          </button>
                        )}
                        {msg.actionRoute && (
                          <button
                            type="button"
                            className="btn btn--primary btn--sm"
                            onClick={() => {
                              handleClose();
                              navigate(msg.actionRoute);
                            }}
                          >
                            <span>{msg.actionLabel || 'Open Section'}</span>
                            <ArrowRightIcon size={14} />
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="status-banner status-banner--info" role="status">
                  Checking guidance and public safety reference...
                </div>
              )}

              {isListening && (
                <div className="status-banner status-banner--success" role="status">
                  <span>Listening... Say &ldquo;open shield&rdquo;, &ldquo;open academy&rdquo;, or ask a question.</span>
                </div>
              )}

              {errorMsg && (
                <div className="status-banner status-banner--error" role="alert">
                  <div style={{ display: 'grid', gap: '0.5rem' }}>
                    <span>{errorMsg}</span>
                    {lastFailedQuery && (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => sendQuery(lastFailedQuery)}
                      >
                        Retry
                      </Button>
                    )}
                  </div>
                </div>
              )}

              <div>
                <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
                  Suggested questions
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {SAATHI_SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      className="btn btn--secondary btn--sm"
                      style={{ textAlign: 'left', height: 'auto', padding: '0.4rem 0.7rem', fontSize: '0.8rem' }}
                      onClick={() => sendQuery(q)}
                      disabled={isLoading}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="saathi-drawer__composer">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', gap: '0.5rem' }}>
                <label htmlFor="saathi-voice-lang" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Voice language:
                </label>
                <SelectDropdown
                  id="saathi-voice-lang"
                  ariaLabel="Voice language"
                  value={speechLang}
                  onChange={setSpeechLang}
                  placement="top"
                  compact
                  options={[
                    { value: 'en-IN', label: 'English (India)' },
                    { value: 'en-US', label: 'English (US)' },
                    { value: 'hi-IN', label: 'Hindi (hi-IN)' },
                  ]}
                />
              </div>

              {(sttError || ttsError) && (
                <p className="form-error" role="alert" style={{ marginBottom: '0.5rem' }}>
                  {sttError || ttsError}
                </p>
              )}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendQuery(input);
                }}
                style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}
              >
                <label htmlFor="saathi-input" className="sr-only">
                  {t('saathi.placeholder')}
                </label>
                <input
                  id="saathi-input"
                  ref={inputRef}
                  type="text"
                  className="form-input"
                  placeholder={t('saathi.placeholder')}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isLoading}
                />
                <button
                  type="button"
                  className={`btn btn--sm ${isListening ? 'btn--danger' : 'btn--secondary'}`}
                  onClick={startListening}
                  aria-label={isListening ? 'Stop voice input' : 'Start voice input'}
                  aria-pressed={isListening}
                  title={
                    !sttSupported
                      ? 'Voice input unavailable in this browser'
                      : isListening
                        ? 'Stop listening'
                        : 'Speak your question or navigation command'
                  }
                >
                  <MicIcon size={18} />
                </button>
                <Button type="submit" size="sm" disabled={isLoading || !input.trim()}>
                  {t('saathi.send')}
                </Button>
              </form>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
