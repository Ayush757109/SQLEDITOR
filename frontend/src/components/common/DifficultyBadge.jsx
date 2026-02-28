export default function DifficultyBadge({ level }) {
  const map = { Easy: 'easy', Medium: 'medium', Hard: 'hard' };
  return (
    <span className={`badge badge--${map[level] || 'easy'}`}>
      {level}
    </span>
  );
}
