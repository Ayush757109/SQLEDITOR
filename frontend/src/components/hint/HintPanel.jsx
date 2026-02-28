import { useState, useEffect } from 'react';
import { hintService } from '../../services/api';

export default function HintPanel({ assignment, currentQuery, onClose }) {
  const [hint, setHint] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    hintService
      .getHint(assignment._id || assignment.id, currentQuery)
      .then(setHint)
      .catch((err) => {
        const msg = err.response?.data?.error || 'Could not generate hint. Please try again.';
        setError(msg);
      })
      .finally(() => setLoading(false));
  }, []);

  // Close on backdrop click
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="hint-overlay" onClick={handleBackdropClick}>
      <div className="hint-panel">
        <div className="hint-panel__header">
          <span className="hint-panel__title">💡 AI Hint</span>
          <button className="hint-panel__close" onClick={onClose} aria-label="Close hint">
            ✕
          </button>
        </div>

        <div className="hint-panel__body">
          {loading && (
            <div className="loading-state">
              <div className="spinner" />
              Generating hint...
            </div>
          )}
          {error && (
            <div className="state-error">
              <span className="state-error__icon">⚠</span>
              <div>
                <div className="state-error__title">Error</div>
                <div className="state-error__message">{error}</div>
              </div>
            </div>
          )}
          {hint && <p className="hint-panel__text">{hint}</p>}
        </div>

        <div className="hint-panel__footer">
          🔒 Powered by Claude — guidance only, no solutions
        </div>
      </div>
    </div>
  );
}
