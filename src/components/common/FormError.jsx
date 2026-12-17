import { AlertTriangleIcon } from './Icons.jsx';

export function FormError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="form-error" role="alert">
      <AlertTriangleIcon size={16} />
      <span>{message}</span>
    </p>
  );
}
