import { useState } from 'react'
import { CATEGORIES, STORE } from '../data/store.js'
import Icon from './Icon.jsx'

export default function Header({ page, category, cartCount, wishlistCount }) {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  // A normal #main link would clash with the hash router, so move focus by hand.
  function skipToContent(event) {
    event.preventDefault()
    document.getElementById('main').focus()
  }

  return (
    <header className="header">
      <a className="skip-link" href="#/" onClick={skipToContent}>
        Skip to content
      </a>

      <div className="header-inner">
        <button
          type="button"
          className="icon-button menu-button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>

        <a className="logo" href="#/" onClick={closeMenu}>
          {STORE.name}
        </a>

        <nav id="site-nav" className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main">
          <a
            href="#/shop"
            aria-current={page === 'shop' && !category ? 'page' : undefined}
            onClick={closeMenu}
          >
            Shop all
          </a>
          {CATEGORIES.map((item) => (
            <a
              key={item.id}
              href={`#/shop/${item.id}`}
              aria-current={page === 'shop' && category === item.id ? 'page' : undefined}
              onClick={closeMenu}
            >
              {item.name}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a
            className="icon-button"
            href="#/wishlist"
            aria-label={`Wishlist, ${wishlistCount} saved`}
            onClick={closeMenu}
          >
            <Icon name="heart" />
            {wishlistCount > 0 && <span className="badge">{wishlistCount}</span>}
          </a>
          <a
            className="icon-button"
            href="#/cart"
            aria-label={`Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            onClick={closeMenu}
          >
            <Icon name="cart" />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </a>
        </div>
      </div>
    </header>
  )
}
