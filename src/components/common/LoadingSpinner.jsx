import { Lottie } from 'lottie-react';
import loadingAnimation from '../../assets/loading-animation.json';

export function LoadingSpinner({ label = 'Loading content...' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - var(--header-height, 66px))',
        padding: '2rem 1rem',
      }}
    >
      <div
        aria-hidden="true"
        className="wize-lottie-loader"
        style={{ width: '6rem', height: '6rem' }}
      >
        <Lottie
          src={loadingAnimation}
          autoplay
          loop
          style={{ width: '100%', height: '100%' }}
        />
      </div>
      <style>{`[data-theme='dark'] .wize-lottie-loader { filter: invert(1); }`}</style>
    </div>
  );
}

export function EmptyState({ title, description, action }) {
  return (
    <div className="surface-card surface-card--tinted" style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
      <h3>{title}</h3>
      <p style={{ color: 'var(--text-secondary)', maxWidth: '30rem', margin: '0 auto 1.25rem' }}>
        {description}
      </p>
      {action}
    </div>
  );
}
