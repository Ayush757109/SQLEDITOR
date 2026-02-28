import { useState, useEffect } from 'react';
import { attemptService } from '../../services/api';
import { useAuth } from '../../hooks/useAuth';

export default function AttemptHistory({ assignmentId, onSelectAttempt }) {
  const { user } = useAuth();
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user || !assignmentId) return;
    setLoading(true);
    attemptService
      .getAttempts(assignmentId)
      .then(setAttempts)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user, assignmentId]);

  if (!user) {
    return (
      <p style={{ color: '#64748b', fontSize: 12, fontFamily: 'monospace' }}>
        Log in to save your query history.
      </p>
    );
  }

  if (loading) return <div className="loading-state"><div className="spinner" /></div>;
  if (!attempts.length) {
    return (
      <p style={{ color: '#64748b', fontSize: 12, fontFamily: 'monospace' }}>
        No attempts yet. Run your first query!
      </p>
    );
  }

  return (
    <div className="attempts-list">
      {attempts.map((attempt) => (
        <div
          key={attempt._id}
          className={`attempts-list__item attempts-list__item--${attempt.succeeded ? 'success' : 'error'}`}
          onClick={() => onSelectAttempt(attempt.query)}
          title="Click to restore this query"
        >
          <div className="attempts-list__query">{attempt.query}</div>
          <div className="attempts-list__meta">
            <span>{attempt.succeeded ? '✓' : '✗'}</span>
            <span>{attempt.rowCount} rows</span>
            <span>{attempt.executionTimeMs}ms</span>
            <span>{new Date(attempt.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
