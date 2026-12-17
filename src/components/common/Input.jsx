import { useId } from 'react';
import { FormError } from './FormError.jsx';

export function Input({
  label,
  id,
  error,
  hint,
  className = '',
  ...props
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  const describedBy = [hint ? hintId : null, error ? errorId : null]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="form-field">
      {label && (
        <label htmlFor={inputId} className="form-label">
          {label}
        </label>
      )}
      {hint && (
        <span id={hintId} className="form-hint">
          {hint}
        </span>
      )}
      <input
        id={inputId}
        className={`form-input ${className}`.trim()}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy || undefined}
        {...props}
      />
      <FormError id={errorId} message={error} />
    </div>
  );
}
