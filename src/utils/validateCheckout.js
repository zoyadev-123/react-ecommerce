// Returns an object holding one message per invalid field.
// An empty object means the form is ready to send.
export function validateCheckout(form) {
  const errors = {}
  const phoneDigits = form.phone.replace(/\D/g, '')

  if (form.name.trim().length < 2) {
    errors.name = 'Enter your full name.'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
    errors.email = 'Enter an email address like name@example.com.'
  }
  if (!/^[\d\s()+-]+$/.test(form.phone.trim()) || phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Enter a phone number with 7 to 15 digits.'
  }
  if (form.address.trim().length < 5) {
    errors.address = 'Enter your street and house number.'
  }
  if (form.city.trim().length < 2) {
    errors.city = 'Enter your town or city.'
  }
  if (!/^[A-Za-z0-9][A-Za-z0-9 -]{2,9}$/.test(form.postcode.trim())) {
    errors.postcode = 'Enter a postcode with 3 to 10 letters or numbers.'
  }
  if (!form.agree) {
    errors.agree = 'Tick this box to place the demo order.'
  }

  return errors
}
