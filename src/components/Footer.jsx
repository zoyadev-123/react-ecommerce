import { CATEGORIES, STORE } from '../data/store.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <p className="footer-name">{STORE.name}</p>
          <p>
            A demo store built with React and Vite. The brand and its products are invented,
            and nothing here can be bought.
          </p>
        </div>
        <nav aria-label="Footer">
          <a href="#/shop">Shop all</a>
          {CATEGORIES.map((category) => (
            <a key={category.id} href={`#/shop/${category.id}`}>
              {category.name}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
