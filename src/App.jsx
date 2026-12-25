import { useEffect, useState } from 'react'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Toast from './components/Toast.jsx'
import { findProduct } from './data/products.js'
import { CATEGORIES, STORE } from './data/store.js'
import { useHashRoute } from './hooks/useHashRoute.js'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import CartPage from './pages/CartPage.jsx'
import CheckoutPage from './pages/CheckoutPage.jsx'
import HomePage from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import OrderPage from './pages/OrderPage.jsx'
import ProductPage from './pages/ProductPage.jsx'
import ShopPage from './pages/ShopPage.jsx'
import WishlistPage from './pages/WishlistPage.jsx'
import {
  addToCart,
  cleanCart,
  cleanWishlist,
  countItems,
  getCartLines,
  getTotals,
  removeFromCart,
  setQuantity,
} from './utils/cart.js'
import { DEFAULT_FILTERS } from './utils/catalogue.js'

const PAGE_TITLES = {
  shop: 'Shop',
  cart: 'Cart',
  wishlist: 'Wishlist',
  checkout: 'Checkout',
  order: 'Order placed',
}

// App owns the state that several pages share. It passes data down as props,
// and children send changes back up by calling the handler functions below.
export default function App() {
  const route = useHashRoute()
  const [cart, setCart] = useLocalStorage('turnwell-cart', [], cleanCart)
  const [wishlist, setWishlist] = useLocalStorage('turnwell-wishlist', [], cleanWishlist)
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [toast, setToast] = useState(null)
  const [lastOrder, setLastOrder] = useState(null)
  const [promoCode, setPromoCode] = useState('')

  // Derived state: calculated on every render, never stored with useState.
  const cartLines = getCartLines(cart)
  const cartCount = countItems(cart)

  const { page, param } = route
  const product = page === 'product' ? findProduct(param) : undefined
  const pageTitle = product ? product.name : PAGE_TITLES[page]

  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} | ${STORE.name}` : STORE.name
  }, [pageTitle])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [page, param])

  function showToast(message, action = null) {
    setToast({ id: Date.now(), message, action })
  }

  function handleAddToCart(item, quantity = 1) {
    const inCart = cart.find((line) => line.id === item.id)?.quantity ?? 0

    if (inCart >= item.stock) {
      showToast(`All ${item.stock} in stock are already in your cart`)
      return
    }

    setCart((current) => addToCart(current, item, quantity))

    if (inCart + quantity > item.stock) {
      showToast(`Only ${item.stock} in stock, so your cart now has all of them`)
    } else {
      showToast(`${item.name} added to cart`, {
        label: 'View cart',
        onClick: () => (window.location.hash = '#/cart'),
      })
    }
  }

  function handleQuantityChange(item, quantity) {
    setCart((current) => setQuantity(current, item, quantity))
  }

  function handleRemove(item, quantity) {
    setCart((current) => removeFromCart(current, item.id))
    showToast(`${item.name} removed from cart`, {
      label: 'Undo',
      onClick: () => setCart((current) => addToCart(current, item, quantity)),
    })
  }

  function handleToggleWishlist(item) {
    const isSaved = wishlist.includes(item.id)

    setWishlist((current) =>
      isSaved ? current.filter((id) => id !== item.id) : [...current, item.id],
    )
    showToast(`${item.name} ${isSaved ? 'removed from' : 'saved to'} wishlist`)
  }

  function handlePlaceOrder(customer, deliveryId) {
    setLastOrder({
      number: `TW-${String(Date.now()).slice(-6)}`,
      name: customer.name.trim(),
      email: customer.email.trim(),
      lines: cartLines,
      totals: getTotals(cartLines, deliveryId, promoCode),
    })
    setCart([])
    setPromoCode('')
    window.location.hash = '#/order'
  }

  // Many pages show product cards, which all need these three props.
  const cardProps = {
    wishlist,
    onAddToCart: handleAddToCart,
    onToggleWishlist: handleToggleWishlist,
  }

  function renderPage() {
    switch (page) {
      case 'home':
        return <HomePage cardProps={cardProps} />
      case 'shop':
        if (param && !CATEGORIES.some((category) => category.id === param)) {
          return <NotFoundPage />
        }
        return (
          <ShopPage
            category={param}
            filters={filters}
            onFiltersChange={setFilters}
            cardProps={cardProps}
          />
        )
      case 'product':
        // A new key makes React build a fresh page, so the quantity and photo reset.
        return product ? (
          <ProductPage key={product.id} product={product} cardProps={cardProps} />
        ) : (
          <NotFoundPage />
        )
      case 'cart':
        return (
         <CartPage
  lines={cartLines}
  onQuantityChange={handleQuantityChange}
  onRemove={handleRemove}
  promoCode={promoCode}
  onPromoCodeChange={setPromoCode}
/> 
        )
      case 'wishlist':
        return <WishlistPage cardProps={cardProps} />
      case 'checkout':
      return <CheckoutPage lines={cartLines} onPlaceOrder={handlePlaceOrder} promoCode={promoCode} />
      case 'order':
        return <OrderPage order={lastOrder} />
      default:
        return <NotFoundPage />
    }
  }

  return (
    <div className="app">
      <Header
        page={page}
        category={param}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
      />
      <main id="main" tabIndex={-1}>
        {renderPage()}
      </main>
      <Footer />
      <Toast toast={toast} setToast={setToast} />
    </div>
  )
}
