import { CATEGORIES } from '../data/store.js'
import { assetUrl } from '../utils/format.js'

export default function CategoryPanels() {
  return (
    <nav className="panels" aria-label="Categories">
      {CATEGORIES.map((category) => (
        <a
          key={category.id}
          className={`panel panel-${category.id}`}
          href={`#/shop/${category.id}`}
          style={{ backgroundColor: category.colour }}
        >
          <img src={assetUrl(category.image)} alt="" width="900" height="1200" />
          <span>{category.name}</span>
        </a>
      ))}
    </nav>
  )
}
