import DifficultyBadge from '../common/DifficultyBadge';

export default function AssignmentCard({ assignment, isCompleted, onClick }) {
  return (
    <button className="assignment-card" onClick={onClick}>
      <div className="assignment-card__top">
        <DifficultyBadge level={assignment.difficulty} />
        {isCompleted && (
          <span className="badge badge--success">✓ Done</span>
        )}
      </div>

      <h3 className="assignment-card__title">{assignment.title}</h3>
      <p className="assignment-card__desc">{assignment.description}</p>

      <div className="assignment-card__concepts">
        {assignment.expectedConcepts.slice(0, 3).map((c) => (
          <span key={c} className="concept-tag">{c}</span>
        ))}
      </div>

      <div className="assignment-card__arrow">Attempt →</div>
    </button>
  );
}
