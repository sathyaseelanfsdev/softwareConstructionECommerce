export default function Stars({ r }) {
  return (
    <span className="stars">
      {"★".repeat(Math.floor(r))}
      {"☆".repeat(5 - Math.floor(r))}
      <span className="rating-count">({r})</span>
    </span>
  );
}