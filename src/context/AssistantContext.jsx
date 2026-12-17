import { createContext, useCallback, useContext, useMemo, useState } from 'react';

export const AssistantContext = createContext(null);

export function AssistantProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [pageContext, setPageContext] = useState({
    section: 'home',
    summary: '',
    suggestedCategory: null,
  });
  const [queuedPrompt, setQueuedPrompt] = useState('');

  const openAssistant = useCallback((options = {}) => {
    if (options.section || options.summary || options.suggestedCategory) {
      setPageContext((prev) => ({
        ...prev,
        ...options,
      }));
    }
    if (options.prompt) {
      setQueuedPrompt(options.prompt);
    }
    setIsOpen(true);
  }, []);

  const closeAssistant = useCallback(() => {
    setIsOpen(false);
  }, []);

  const clearQueuedPrompt = useCallback(() => {
    setQueuedPrompt('');
  }, []);

  const value = useMemo(
    () => ({
      isOpen,
      pageContext,
      queuedPrompt,
      setPageContext,
      openAssistant,
      closeAssistant,
      clearQueuedPrompt,
    }),
    [isOpen, pageContext, queuedPrompt, openAssistant, closeAssistant, clearQueuedPrompt]
  );

  return <AssistantContext.Provider value={value}>{children}</AssistantContext.Provider>;
}

export function useAssistant() {
  const ctx = useContext(AssistantContext);
  if (!ctx) {
    throw new Error('useAssistant must be used within an AssistantProvider');
  }
  return ctx;
}
