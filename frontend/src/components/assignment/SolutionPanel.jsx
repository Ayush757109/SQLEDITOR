import { useState } from 'react';
import { assignmentService } from '../../services/api';

/**
 * SolutionPanel
 * ─────────────
 * Renders a "Show Solution" button that requires the user to confirm
 * (to discourage peeking before attempting). Once confirmed, fetches
 * the solution from the backend and displays it with syntax highlighting.
 */
export default function SolutionPanel({ assignment, onLoadSolution }) {
  const [phase, setPhase] = useState('idle'); // idle | confirm | loading | revealed | error
  const [solution, setSolution] = useState('');
  const [error, setError] = useState('');

  const handleShowClick = () => setPhase('confirm');
  const handleCancel = () => setPhase('idle');

  const handleConfirm = async () => {
    setPhase('loading');
    try {
      const data = await assignmentService.getSolution(assignment._id || assignment.id);
      setSolution(data.solution);
      setPhase('revealed');
      // Also push solution into the editor so student can run and compare
      if (onLoadSolution) onLoadSolution(data.solution);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load solution.');
      setPhase('error');
    }
  };

  if (phase === 'idle') {
    return (
      <div className="solution-panel solution-panel--idle">
        <div className="solution-panel__warning">
          <span className="solution-panel__warning-icon">🔒</span>
          <p className="solution-panel__warning-text">
            Try solving this yourself first — you'll learn more that way!
          </p>
        </div>
        <button className="btn btn--solution" onClick={handleShowClick}>
          👁 Show Solution
        </button>
      </div>
    );
  }

  if (phase === 'confirm') {
    return (
      <div className="solution-panel solution-panel--confirm">
        <p className="solution-panel__confirm-text">
          ⚠ Are you sure? Viewing the solution before attempting may reduce your learning.
        </p>
        <div className="solution-panel__confirm-actions">
          <button className="btn btn--ghost" onClick={handleCancel}>
            Cancel — I'll try more
          </button>
          <button className="btn btn--danger" onClick={handleConfirm}>
            Yes, show solution
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'loading') {
    return (
      <div className="solution-panel">
        <div className="loading-state">
          <div className="spinner" />
          Loading solution...
        </div>
      </div>
    );
  }

  if (phase === 'error') {
    return (
      <div className="solution-panel">
        <div className="state-error">
          <span className="state-error__icon">⚠</span>
          <div>
            <div className="state-error__title">Error</div>
            <div className="state-error__message">{error}</div>
          </div>
        </div>
        <button className="btn btn--ghost" style={{ marginTop: 8 }} onClick={() => setPhase('idle')}>
          ← Back
        </button>
      </div>
    );
  }

  // ── Revealed ──────────────────────────────────────────────
  return (
    <div className="solution-panel solution-panel--revealed">
      <div className="solution-panel__header">
        <span className="solution-panel__title">✅ Solution</span>
        <span className="solution-panel__subtitle">
          — loaded into editor above for you to run &amp; compare
        </span>
      </div>
      <div className="solution-panel__code-wrap">
        <pre className="solution-panel__code">{solution}</pre>
        <button
          className="solution-panel__copy-btn"
          onClick={() => {
            navigator.clipboard?.writeText(solution);
          }}
          title="Copy to clipboard"
        >
          📋
        </button>
      </div>
      <p className="solution-panel__note">
        💡 Study the solution, then try modifying it — experiment with changing conditions, removing clauses, or adding ORDER BY to deepen your understanding.
      </p>
    </div>
  );
}
