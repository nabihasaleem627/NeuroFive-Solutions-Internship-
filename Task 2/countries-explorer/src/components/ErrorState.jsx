export default function ErrorState({ message, onRetry }) {
  return (
    <div className="error" role="alert">
      <span className="error-emoji">😕</span>
      <h2>Oops! Something went wrong</h2>
      <p>{message}</p>
      <button className="retry-btn" onClick={onRetry}>
        Try again
      </button>
    </div>
  )
}
