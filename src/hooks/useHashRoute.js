import { useEffect, useState } from 'react'

// Turns '#/product/loop-vase' into { page: 'product', param: 'loop-vase' }.
function readRoute() {
  const [page = '', param = ''] = window.location.hash.replace(/^#\/?/, '').split('/')
  return { page: page || 'home', param }
}

// A tiny router. The part of a URL after # never reaches the server, so
// refreshing any page works on GitHub Pages without extra setup.
export function useHashRoute() {
  const [route, setRoute] = useState(readRoute)

  useEffect(() => {
    function handleHashChange() {
      setRoute(readRoute())
    }

    window.addEventListener('hashchange', handleHashChange)
    // The cleanup function removes the listener when the component goes away.
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return route
}
