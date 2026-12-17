export function LoadingSpinner({ label = 'Loading content...' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '3rem 1rem',
        gap: '0.75rem',
        color: 'var(--text-secondary)',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          width: '2rem',
          height: '2rem',
          borderRadius: '50%',
          border: '3px solid var(--border-color)',
          borderTopColor: 'var(--brand-primary)',
          animation: 'wizeSpin 0.8s linear infinite',
        }}
      />
      <span>{label}</span>
      <style>{`@keyframes wizeSpin { to { transform: rotate(360deg); } }`}</style>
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
