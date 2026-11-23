export default function Loading({ text = "Загрузка...", skeleton = false }) {
  if (skeleton) {
    return (
      <div className="notes__grid">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="skeleton-note">
            <div className="skeleton-line skeleton-line--lg" />
            <div className="skeleton-line skeleton-line--md" />
            <div className="skeleton-line skeleton-line--sm" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="loading">
      <div className="loading__spinner">
        <div className="loading__dot" />
        <div className="loading__dot" />
        <div className="loading__dot" />
      </div>
      <p className="loading__text">{text}</p>
    </div>
  );
}