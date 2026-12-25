export default function EmptyState({ title, text, children }) {
  return (
    <div className="empty-state">
      <h1>{title}</h1>
      <p>{text}</p>
      {children}
    </div>
  )
}
