import { useId, useState } from 'react';
import { FormError } from './FormError.jsx';

export function PasswordInput({
  label,
  id,
  error,
  hint,
  className = '',
  ...props
}) {
  const [visible, setVisible] = useState(false);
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
      <div className="password-wrapper">
        <input
          id={inputId}
          type={visible ? 'text' : 'password'}
          className={`form-input ${className}`.trim()}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy || undefined}
          {...props}
        />
        <button
          type="button"
          className="password-toggle"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
        >
          {visible ? 'Hide' : 'Show'}
        </button>
      </div>
      <FormError id={errorId} message={error} />
    </div>
  );
}
