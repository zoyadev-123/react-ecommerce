import EmptyState from '../components/EmptyState.jsx'

export default function NotFoundPage() {
  return (
    <EmptyState
      title="We could not find that page"
      text="The link may be old, or the product may have been removed."
    >
      <a className="button" href="#/shop">
        Shop all pieces
      </a>
    </EmptyState>
  )
}
