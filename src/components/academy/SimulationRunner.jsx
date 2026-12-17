import { useState } from 'react';
import { Button } from '../common/Button.jsx';
import { AlertTriangleIcon, CheckCircleIcon } from '../common/Icons.jsx';

export function SimulationRunner({ simulation, onComplete, onReset }) {
  const [selectedId, setSelectedId] = useState(null);
  const [selectedSegments, setSelectedSegments] = useState([]);
  const [branchNodeId, setBranchNodeId] = useState(simulation.startNodeId || 'step1');
  const [selectedClues, setSelectedClues] = useState([]);

  const resetAll = () => {
    setSelectedId(null);
    setSelectedSegments([]);
    setBranchNodeId(simulation.startNodeId || 'step1');
    setSelectedClues([]);
    onReset?.();
  };

  if (simulation.type === 'upi_request') {
    const selected = simulation.options.find((o) => o.id === selectedId);
    return (
      <div>
        <div
          className="surface-card surface-card--tinted"
          style={{ maxWidth: '28rem', marginBottom: '1.25rem' }}
          aria-label="Fictional UPI payment request preview"
        >
          <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--brand-primary)', marginBottom: '0.4rem' }}>
            {simulation.scenario.appLabel}
          </div>
          <h3 style={{ marginBottom: '0.35rem' }}>{simulation.scenario.requestTitle}</h3>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.65rem' }}>
            {simulation.scenario.amount}
          </div>
          <div style={{ fontSize: '0.9rem', display: 'grid', gap: '0.25rem', color: 'var(--text-secondary)' }}>
            <div><strong>From UPI ID:</strong> {simulation.scenario.senderHandle}</div>
            <div><strong>Verified Bank Name:</strong> {simulation.scenario.verifiedName}</div>
            <div><strong>Note:</strong> &ldquo;{simulation.scenario.note}&rdquo;</div>
            <div><strong>Expires in:</strong> {simulation.scenario.expiresIn}</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          {simulation.options.map((opt) => (
            <Button
              key={opt.id}
              variant={selectedId === opt.id ? 'primary' : 'secondary'}
              onClick={() => {
                setSelectedId(opt.id);
                onComplete(opt.outcome);
              }}
            >
              {opt.label}
            </Button>
          ))}
        </div>

        {selected && (
          <div
            className={`status-banner ${
              selected.outcome === 'safe' ? 'status-banner--success' : 'status-banner--warning'
            }`}
            role="status"
          >
            <span>{selected.feedback}</span>
          </div>
        )}

        {selected && (
          <div style={{ marginTop: '1rem' }}>
            <Button variant="ghost" size="sm" onClick={resetAll}>
              Retry Simulation
            </Button>
          </div>
        )}
      </div>
    );
  }

  if (simulation.type === 'suspicious_sms') {
    const suspiciousTotal = simulation.messageSegments.filter((s) => s.suspicious).length;
    const foundCount = simulation.messageSegments.filter(
      (s) => s.suspicious && selectedSegments.includes(s.id)
    ).length;

    const toggleSegment = (seg) => {
      setSelectedSegments((prev) => {
        const next = prev.includes(seg.id)
          ? prev.filter((id) => id !== seg.id)
          : [...prev, seg.id];
        const nextFound = simulation.messageSegments.filter(
          (s) => s.suspicious && next.includes(s.id)
        ).length;
        if (nextFound === suspiciousTotal) {
          onComplete('safe');
        }
        return next;
      });
    };

    return (
      <div>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
          Tap the phrases inside this SMS that look suspicious ({foundCount} of {suspiciousTotal}{' '}
          warning signs identified):
        </p>

        <div
          className="surface-card surface-card--tinted"
          style={{ marginBottom: '1rem', lineHeight: 2 }}
        >
          <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
            Sender: {simulation.sender}
          </div>
          <div>
            {simulation.messageSegments.map((seg) => {
              const isSelected = selectedSegments.includes(seg.id);
              return (
                <button
                  key={seg.id}
                  type="button"
                  onClick={() => toggleSegment(seg)}
                  aria-pressed={isSelected}
                  style={{
                    border: isSelected ? '1.5px solid var(--brand-primary)' : '1px dashed var(--border-strong)',
                    backgroundColor: isSelected
                      ? seg.suspicious
                        ? 'var(--bg-warning)'
                        : 'var(--bg-surface)'
                      : 'transparent',
                    color: 'var(--text-primary)',
                    borderRadius: '0.4rem',
                    padding: '0.15rem 0.4rem',
                    margin: '0.1rem 0.15rem',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    fontSize: '0.96rem',
                  }}
                >
                  {seg.text}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'grid', gap: '0.55rem', marginBottom: '1rem' }}>
          {simulation.messageSegments
            .filter((seg) => selectedSegments.includes(seg.id))
            .map((seg) => (
              <div
                key={seg.id}
                className={`status-banner ${
                  seg.suspicious ? 'status-banner--warning' : 'status-banner--info'
                }`}
                role="status"
              >
                <div>
                  <strong>&ldquo;{seg.text}&rdquo;: </strong>
                  <span>
                    {seg.suspicious
                      ? seg.reason
                      : 'This part by itself is ordinary greeting text.'}
                  </span>
                </div>
              </div>
            ))}
        </div>

        {foundCount === suspiciousTotal && (
          <div className="status-banner status-banner--success" role="status" style={{ marginBottom: '1rem' }}>
            <CheckCircleIcon size={18} />
            <span>You identified all warning indicators in this fictional SMS!</span>
          </div>
        )}

        <Button variant="ghost" size="sm" onClick={resetAll}>
          Reset Simulation
        </Button>
      </div>
    );
  }

  if (simulation.type === 'otp_pin_chat' || simulation.type === 'qr_refund') {
    const selected = simulation.options.find((o) => o.id === selectedId);
    return (
      <div>
        <div className="surface-card surface-card--tinted" style={{ marginBottom: '1.15rem' }}>
          {simulation.callerName && (
            <div style={{ fontWeight: 700, marginBottom: '0.5rem' }}>{simulation.callerName}</div>
          )}
          {simulation.callerLines?.map((line, i) => (
            <p key={i} style={{ marginBottom: '0.45rem' }}>
              &ldquo;{line}&rdquo;
            </p>
          ))}
          {simulation.buyerMessage && (
            <>
              <p style={{ marginBottom: '0.75rem' }}>&ldquo;{simulation.buyerMessage}&rdquo;</p>
              <div
                style={{
                  padding: '0.75rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px dashed var(--border-strong)',
                  backgroundColor: 'var(--bg-surface)',
                  fontWeight: 600,
                  textAlign: 'center',
                }}
              >
                [ {simulation.qrLabel} ]
              </div>
            </>
          )}
        </div>

        <div style={{ display: 'grid', gap: '0.6rem', marginBottom: '1rem' }}>
          {simulation.options.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`btn ${selectedId === opt.id ? 'btn--primary' : 'btn--secondary'}`}
              style={{ justifyContent: 'flex-start', textAlign: 'left', height: 'auto', padding: '0.75rem 1rem' }}
              onClick={() => {
                setSelectedId(opt.id);
                onComplete(opt.outcome);
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {selected && (
          <div
            className={`status-banner ${
              selected.outcome === 'safe' ? 'status-banner--success' : 'status-banner--warning'
            }`}
            role="status"
          >
            <span>{selected.feedback}</span>
          </div>
        )}

        {selected && (
          <div style={{ marginTop: '1rem' }}>
            <Button variant="ghost" size="sm" onClick={resetAll}>
              Retry Simulation
            </Button>
          </div>
        )}
      </div>
    );
  }

  if (simulation.type === 'branching_chat') {
    const node = simulation.nodes[branchNodeId];
    return (
      <div>
        <div className="surface-card surface-card--tinted" style={{ marginBottom: '1.15rem' }}>
          {node.speaker && (
            <div style={{ fontWeight: 700, marginBottom: '0.35rem' }}>{node.speaker}</div>
          )}
          <p style={{ marginBottom: 0 }}>{node.message}</p>
        </div>

        {!node.isEnd ? (
          <div style={{ display: 'grid', gap: '0.6rem' }}>
            {node.choices.map((choice, idx) => (
              <button
                key={idx}
                type="button"
                className="btn btn--secondary"
                style={{ justifyContent: 'flex-start', textAlign: 'left', height: 'auto', padding: '0.75rem 1rem' }}
                onClick={() => {
                  const next = simulation.nodes[choice.nextNodeId];
                  setBranchNodeId(choice.nextNodeId);
                  if (next?.isEnd) {
                    onComplete(next.outcome);
                  }
                }}
              >
                {choice.label}
              </button>
            ))}
          </div>
        ) : (
          <div>
            <div
              className={`status-banner ${
                node.outcome === 'safe' ? 'status-banner--success' : 'status-banner--warning'
              }`}
              role="status"
              style={{ marginBottom: '1rem' }}
            >
              <span>Outcome recorded: {node.outcome === 'safe' ? 'Safe decision' : 'Review advice'}</span>
            </div>
            <Button variant="secondary" onClick={resetAll}>
              Restart Conversation
            </Button>
          </div>
        )}
      </div>
    );
  }

  if (simulation.type === 'phishing_site') {
    const totalSuspicious = simulation.clues.filter((c) => c.isSuspicious).length;
    const foundSuspicious = simulation.clues.filter(
      (c) => c.isSuspicious && selectedClues.includes(c.id)
    ).length;

    const toggleClue = (clue) => {
      setSelectedClues((prev) => {
        const next = prev.includes(clue.id)
          ? prev.filter((id) => id !== clue.id)
          : [...prev, clue.id];
        const count = simulation.clues.filter(
          (c) => c.isSuspicious && next.includes(c.id)
        ).length;
        if (count === totalSuspicious) {
          onComplete('safe');
        }
        return next;
      });
    };

    return (
      <div>
        <div
          className="surface-card surface-card--tinted"
          style={{ marginBottom: '1.15rem', border: '2px solid var(--border-strong)' }}
        >
          <div
            style={{
              padding: '0.45rem 0.75rem',
              borderRadius: '0.45rem',
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-color)',
              fontFamily: 'monospace',
              fontSize: '0.88rem',
              marginBottom: '0.85rem',
              wordBreak: 'break-all',
            }}
          >
            {simulation.fakeUrl}
          </div>
          <h3 style={{ marginBottom: '0.35rem' }}>{simulation.pageHeading}</h3>
          <div className="status-banner status-banner--warning" style={{ marginBottom: '0.75rem' }}>
            <AlertTriangleIcon size={18} />
            <span>{simulation.pageBanner}</span>
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: 0 }}>
            [Fictional preview fields shown: Full Name, ATM PIN, Card CVV — disabled for safety]
          </p>
        </div>

        <p style={{ fontWeight: 600, marginBottom: '0.65rem' }}>
          Select the warning clues below ({foundSuspicious} of {totalSuspicious} suspicious clues found):
        </p>

        <div style={{ display: 'grid', gap: '0.6rem', marginBottom: '1rem' }}>
          {simulation.clues.map((clue) => {
            const active = selectedClues.includes(clue.id);
            return (
              <div key={clue.id}>
                <button
                  type="button"
                  className={`btn btn--full ${active ? 'btn--primary' : 'btn--secondary'}`}
                  style={{ justifyContent: 'flex-start', textAlign: 'left', height: 'auto', padding: '0.7rem 1rem' }}
                  onClick={() => toggleClue(clue)}
                  aria-pressed={active}
                >
                  {clue.label}
                </button>
                {active && (
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', margin: '0.35rem 0 0 0.25rem' }}>
                    {clue.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {foundSuspicious === totalSuspicious && (
          <div className="status-banner status-banner--success" role="status" style={{ marginBottom: '1rem' }}>
            <CheckCircleIcon size={18} />
            <span>Well spotted! You identified every red flag in this fictional site preview.</span>
          </div>
        )}

        <Button variant="ghost" size="sm" onClick={resetAll}>
          Reset Inspection
        </Button>
      </div>
    );
  }

  return null;
}
