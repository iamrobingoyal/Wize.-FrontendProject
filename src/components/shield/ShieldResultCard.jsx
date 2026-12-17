import { Link } from 'react-router-dom';
import { ACADEMY_MODULES } from '../../data/modules.js';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis.js';
import { useAssistant } from '../../context/AssistantContext.jsx';
import { HighlightedMessage } from './HighlightedMessage.jsx';
import {
  AlertTriangleIcon,
  BookOpenIcon,
  CheckCircleIcon,
  LifeBuoyIcon,
  MessageCircleIcon,
  VolumeIcon,
} from '../common/Icons.jsx';

export function ShieldResultCard({ result, originalText }) {
  const { speak, stop, isSpeaking, supported: ttsSupported } = useSpeechSynthesis();
  const { openAssistant } = useAssistant();

  if (!result) return null;

  const bannerVariant =
    result.statusLevel === 'high'
      ? 'error'
      : result.statusLevel === 'caution'
        ? 'warning'
        : 'success';

  const primaryModule = ACADEMY_MODULES.find((m) => m.id === result.relatedModuleIds?.[0]);
  const primarySimId = result.relatedSimulationIds?.[0];

  const spokenSummary = `${result.resultLabel}. ${result.summary} Recommended actions: ${result.recommendedActions.join(' ')}`;

  return (
    <div className="surface-card reveal-section" aria-live="polite">
      <div className={`status-banner status-banner--${bannerVariant}`} style={{ marginBottom: '1.15rem' }}>
        {result.statusLevel === 'clear' ? (
          <CheckCircleIcon size={20} />
        ) : (
          <AlertTriangleIcon size={20} />
        )}
        <div>
          <strong style={{ display: 'block', fontSize: '1.05rem', marginBottom: '0.25rem' }}>
            {result.resultLabel}
          </strong>
          <span>{result.summary}</span>
        </div>
      </div>

      {originalText && (
        <div
          style={{
            padding: '0.9rem 1rem',
            borderRadius: 'var(--radius-sm)',
            backgroundColor: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            marginBottom: '1.15rem',
          }}
        >
          <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
            Checked message text (links remain disabled for your safety)
          </div>
          <HighlightedMessage text={originalText} phrases={result.highlightedPhrases} />
        </div>
      )}

      {result.riskIndicators.length > 0 && (
        <div style={{ marginBottom: '1.25rem' }}>
          <h3 style={{ fontSize: '1.08rem', marginBottom: '0.65rem' }}>
            Warning indicators detected ({result.riskIndicators.length})
          </h3>
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            {result.riskIndicators.map((indicator) => (
              <div
                key={indicator.categoryId}
                style={{
                  padding: '0.9rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.35rem' }}>
                  <strong>{indicator.categoryLabel}</strong>
                  <span className="pill pill--warning">
                    Matched: {indicator.matchedPhrases.slice(0, 3).join(', ')}
                  </span>
                </div>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 0, fontSize: '0.93rem' }}>
                  {indicator.explanation}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ marginBottom: '1.25rem' }}>
        <h3 style={{ fontSize: '1.08rem', marginBottom: '0.5rem' }}>Recommended next steps</h3>
        <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'grid', gap: '0.35rem', color: 'var(--text-secondary)' }}>
          {result.recommendedActions.map((action, idx) => (
            <li key={idx}>{action}</li>
          ))}
        </ul>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
        {ttsSupported && (
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={() => (isSpeaking ? stop() : speak(spokenSummary, { id: result.scanId }))}
          >
            <VolumeIcon size={16} />
            <span>{isSpeaking ? 'Stop Speaking' : 'Listen to Explanation'}</span>
          </button>
        )}

        <button
          type="button"
          className="btn btn--secondary btn--sm"
          onClick={() =>
            openAssistant({
              section: 'shield',
              suggestedCategory: result.riskIndicators[0]?.categoryLabel || 'Message Safety',
              prompt: result.riskIndicators[0]
                ? `Explain ${result.riskIndicators[0].categoryLabel} and what I should do safely.`
                : 'What safe steps should I take before trusting an unknown message?',
            })
          }
        >
          <MessageCircleIcon size={16} />
          <span>Ask Saathi</span>
        </button>

        {primaryModule && (
          <Link to={`/academy/${primaryModule.id}`} className="btn btn--primary btn--sm">
            <BookOpenIcon size={16} />
            <span>Learn About This Scam ({primaryModule.title})</span>
          </Link>
        )}

        {primarySimId && primaryModule && (
          <Link
            to={`/academy/${primaryModule.id}/simulation`}
            className="btn btn--secondary btn--sm"
          >
            Try Related Simulation
          </Link>
        )}

        {result.suggestEmergencyHelp && (
          <Link to="/help" className="btn btn--danger btn--sm">
            <LifeBuoyIcon size={16} />
            <span>Emergency Help (1930)</span>
          </Link>
        )}
      </div>

      <p style={{ marginTop: '1rem', marginBottom: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
        Disclaimer: Wize Shield uses transparent local rules. No automated check can guarantee a
        message is 100% safe or fraudulent.
      </p>
    </div>
  );
}
