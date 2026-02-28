import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AssignmentCard from '../components/assignment/AssignmentCard';
import { assignmentService } from '../services/api';

export default function HomePage() {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [completedIds, setCompletedIds] = useState(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem('completedIds') || '[]'));
    } catch {
      return new Set();
    }
  });

  const navigate = useNavigate();

  useEffect(() => {
    assignmentService
      .getAll()
      .then(setAssignments)
      .catch(() => setError('Failed to load assignments. Is the server running?'))
      .finally(() => setLoading(false));
  }, []);

  const handleSelect = (assignment) => {
    navigate(`/assignments/${assignment._id || assignment.id}`);
  };

  if (loading) {
    return (
      <div className="state-empty" style={{ minHeight: '60vh' }}>
        <div className="spinner" />
        <p>Loading assignments...</p>
      </div>
    );
  }

  return (
    <div className="home-page">
      {/* Hero */}
      <header className="home-hero">
        <div className="home-hero__logo">
          <span className="home-hero__logo-icon">⬡</span>
          <span className="home-hero__logo-text">
            CipherSQL<span style={{ color: '#60a5fa' }}>Studio</span>
          </span>
        </div>
        <p className="home-hero__tagline">Master SQL through hands-on challenges</p>
      </header>

      {/* Stats */}
      <div className="stats-row">
        <div className="stats-row__card">
          <span className="stats-row__num">{assignments.length}</span>
          <span className="stats-row__label">Assignments</span>
        </div>
        <div className="stats-row__card">
          <span className="stats-row__num">{completedIds.size}</span>
          <span className="stats-row__label">Completed</span>
        </div>
        <div className="stats-row__card">
          <span className="stats-row__num">
            {assignments.length > 0
              ? Math.round((completedIds.size / assignments.length) * 100)
              : 0}%
          </span>
          <span className="stats-row__label">Progress</span>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="state-error" style={{ margin: '24px' }}>
          <span className="state-error__icon">⚠</span>
          <div>
            <div className="state-error__title">Error</div>
            <div className="state-error__message">{error}</div>
          </div>
        </div>
      )}

      {/* Grid */}
      <div className="assignments-grid">
        {assignments.map((a, idx) => (
          <div key={a._id || a.id} style={{ animationDelay: `${idx * 60}ms` }}>
            <AssignmentCard
              assignment={a}
              isCompleted={completedIds.has(a._id || a.id)}
              onClick={() => handleSelect(a)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
