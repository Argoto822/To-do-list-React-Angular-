export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-box">
      <div className="error-box__icon">⚠️</div>
      <p className="error-box__text">
        {message || "Ошибка при загрузке данных"}
      </p>
      {onRetry && (
        <button className="btn btn--primary" onClick={onRetry}>
          🔄 Повторить
        </button>
      )}
    </div>
  );
}