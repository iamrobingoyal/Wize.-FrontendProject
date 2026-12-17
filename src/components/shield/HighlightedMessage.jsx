function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function HighlightedMessage({ text, phrases = [] }) {
  if (!text) return null;
  const validPhrases = phrases.filter((p) => typeof p === 'string' && p.trim().length > 0);
  if (validPhrases.length === 0) {
    return <span>{text}</span>;
  }

  const sorted = [...validPhrases].sort((a, b) => b.length - a.length);
  const regex = new RegExp(`(${sorted.map(escapeRegExp).join('|')})`, 'gi');
  const parts = text.split(regex);

  return (
    <span style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
      {parts.map((part, idx) => {
        const isMatch = sorted.some((p) => p.toLowerCase() === part.toLowerCase());
        return isMatch ? (
          <mark key={idx} className="shield-highlight">
            {part}
          </mark>
        ) : (
          <span key={idx}>{part}</span>
        );
      })}
    </span>
  );
}
