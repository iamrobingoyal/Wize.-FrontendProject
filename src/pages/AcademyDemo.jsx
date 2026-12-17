import { useState } from 'react';
import { Link } from 'react-router-dom';
import { INTRO_DEMO_LESSON } from '../data/modules.js';
import { ArrowRightIcon, BookOpenIcon, CheckCircleIcon } from '../components/common/Icons.jsx';

export function AcademyDemo() {
  const [selectedId, setSelectedId] = useState(null);
  const selectedChoice = INTRO_DEMO_LESSON.choices.find((c) => c.id === selectedId);

  return (
    <section className="page-section reveal-section">
      <div className="container" style={{ maxWidth: '48rem' }}>
        <div style={{ marginBottom: '1rem' }}>
          <Link to="/academy" className="btn btn--ghost btn--sm">
            ← Back to Academy
          </Link>
        </div>

        <div className="surface-card">
          <span className="section-eyebrow">
            <BookOpenIcon size={16} />
            <span>Free Introductory Activity</span>
          </span>
          <h1>{INTRO_DEMO_LESSON.title}</h1>
          <p className="section-subtitle" style={{ marginBottom: '1.5rem' }}>
            {INTRO_DEMO_LESSON.subtitle}
          </p>

          <div style={{ marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.2rem' }}>1. Understand the concept</h2>
            <p style={{ color: 'var(--text-secondary)' }}>{INTRO_DEMO_LESSON.concept}</p>
          </div>

          <div
            className="surface-card surface-card--tinted"
            style={{ marginBottom: '1.5rem', padding: '1.1rem' }}
          >
            <h2 style={{ fontSize: '1.15rem', marginBottom: '0.4rem' }}>
              2. Real-life example ({INTRO_DEMO_LESSON.example.sender})
            </h2>
            <p style={{ marginBottom: 0, fontStyle: 'italic' }}>
              {INTRO_DEMO_LESSON.example.message}
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.2rem', marginBottom: '0.75rem' }}>3. Make a decision</h2>
            <div style={{ display: 'grid', gap: '0.65rem' }}>
              {INTRO_DEMO_LESSON.choices.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  className={`btn ${selectedId === choice.id ? 'btn--primary' : 'btn--secondary'}`}
                  style={{ justifyContent: 'flex-start', textAlign: 'left', height: 'auto', padding: '0.8rem 1rem' }}
                  onClick={() => setSelectedId(choice.id)}
                >
                  {choice.label}
                </button>
              ))}
            </div>
          </div>

          {selectedChoice && (
            <div
              className={`status-banner ${
                selectedChoice.isCorrect ? 'status-banner--success' : 'status-banner--warning'
              }`}
              role="status"
              style={{ marginBottom: '1.5rem' }}
            >
              <CheckCircleIcon size={20} />
              <div>
                <strong style={{ display: 'block', marginBottom: '0.25rem' }}>
                  {selectedChoice.isCorrect ? 'Great decision!' : 'Let us review together'}
                </strong>
                <span>{selectedChoice.feedback}</span>
              </div>
            </div>
          )}

          <div className="surface-card surface-card--green" style={{ padding: '1.15rem' }}>
            <h3 style={{ marginBottom: '0.35rem' }}>Safety takeaway</h3>
            <p style={{ marginBottom: '1rem' }}>{INTRO_DEMO_LESSON.takeaway}</p>
            <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
              <Link to="/signup" state={{ from: '/academy' }} className="btn btn--primary">
                <span>Unlock All 7 Modules (Free)</span>
                <ArrowRightIcon size={17} />
              </Link>
              <Link to="/shield" className="btn btn--secondary">
                Try Wize Shield
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AcademyDemo;
