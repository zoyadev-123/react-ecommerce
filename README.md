# Turnwell, a React e-commerce store

A demo storefront for rounded, well-made household objects. It covers the full shopping flow, from browsing to a validated checkout, and runs entirely in the browser.

**Live demo:** https://zoyadev-123.github.io/react-ecommerce/

![Turnwell home page](docs/home.webp)

| Shop | Product | Checkout on a phone |
| --- | --- | --- |
| ![Product catalogue](docs/shop.webp) | ![Product page](docs/product.webp) | ![Checkout on a phone](docs/checkout-mobile.webp) |

## Features

- 16 products in four categories, each with two images
- Search, price and stock filters, and sorting that all work together
- Cart with stock limits, automatic totals, free delivery threshold and undo after removing
- Wishlist, with both cart and wishlist saved in LocalStorage
- Checkout with inline validation, delivery options and an order confirmation
- Custom WELCOME10 promo code with 10% discount, invalid code validation, and consistent totals across cart, checkout, and order confirmation
- Empty states, a not found page and notifications announced to screen readers
- Responsive from 320 px phones to wide desktops, with full keyboard support

This is a demo. It takes no payment, and checkout details are neither sent nor saved.

## Built with

React, Vite, JavaScript and plain CSS. There are no other runtime dependencies: routing is a small custom hook, and icons are inline SVG.

## Run it

```bash
npm install
npm run dev
```

Other commands: `npm run lint`, `npm run build` and `npm run preview`.

## How it is organised

```text
src/
  components/   reusable interface pieces
  pages/        one component per screen
  data/         products and shop settings
  hooks/        useLocalStorage, useHashRoute
  utils/        cart, catalogue, format and validation functions
```

`App.jsx` owns the shared state and passes it down as props. The cart stores only product ids and quantities. Names, prices and totals are derived from the catalogue on every render, so they cannot go out of date. The functions in `utils/` contain no React code, which makes them easy to test or reuse on a server.

## Next steps towards full stack

1. Serve `products.js` from an Express API and load it with `fetch`.
2. Move products and orders into a database.
3. Add accounts, then sync the cart and wishlist to them.
4. Recalculate prices and stock on the server at checkout. Never trust totals sent by the browser.
5. Add a payment provider's hosted checkout in test mode.

## Credits

Built as a learning project with AI assistance. The product images are original 3D renders made for this project. The typeface is [Schibsted Grotesk](https://github.com/schibsted/schibsted-grotesk), used under the SIL Open Font License. Turnwell and its products are fictional.
