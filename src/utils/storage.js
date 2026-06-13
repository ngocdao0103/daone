const CART_KEY = 'asm_cart'
const USER_KEY = 'asm_user'
const USERS_KEY = 'asm_users'

const defaultUsers = [
  {
    id: 1,
    name: 'Khách hàng Demo',
    email: 'demo@example.com',
    phone: '0909999999',
    address: '123 Lê Duẩn, Đà Nẵng',
    password: '123456',
  },
]

function syncUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function ensureUsers() {
  const stored = localStorage.getItem(USERS_KEY)

  if (!stored) {
    syncUsers(defaultUsers)
    return defaultUsers
  }

  try {
    const parsed = JSON.parse(stored)
    return Array.isArray(parsed) ? parsed : defaultUsers
  } catch {
    syncUsers(defaultUsers)
    return defaultUsers
  }
}

export function getCart() {
  const stored = localStorage.getItem(CART_KEY)

  if (!stored) {
    return []
  }

  try {
    const parsed = JSON.parse(stored)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveCart(cart) {
  const nextCart = Array.isArray(cart) ? cart : []
  localStorage.setItem(CART_KEY, JSON.stringify(nextCart))
  window.dispatchEvent(new Event('cart-updated'))
  return nextCart
}

export function clearCart() {
  localStorage.removeItem(CART_KEY)
  window.dispatchEvent(new Event('cart-updated'))
}

export function getCurrentUser() {
  const stored = localStorage.getItem(USER_KEY)

  if (!stored) {
    return null
  }

  try {
    const parsed = JSON.parse(stored)
    return parsed && typeof parsed === 'object' ? parsed : null
  } catch {
    return null
  }
}

export function setCurrentUser(user) {
  if (!user) {
    localStorage.removeItem(USER_KEY)
    window.dispatchEvent(new Event('auth-updated'))
    return null
  }

  localStorage.setItem(USER_KEY, JSON.stringify(user))
  window.dispatchEvent(new Event('auth-updated'))
  return user
}

export function clearCurrentUser() {
  localStorage.removeItem(USER_KEY)
  window.dispatchEvent(new Event('auth-updated'))
}

export function isAuthenticated() {
  return Boolean(getCurrentUser())
}

export function getUsers() {
  return ensureUsers()
}

export function registerUser(user) {
  const users = ensureUsers()
  const emailExists = users.some((item) => item.email.toLowerCase() === user.email.toLowerCase())

  if (emailExists) {
    throw new Error('Email đã được sử dụng.')
  }

  const nextUser = {
    id: Date.now(),
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address,
    password: user.password,
  }

  users.push(nextUser)
  syncUsers(users)
  return nextUser
}

export function loginUser(email, password) {
  const users = ensureUsers()
  const user = users.find(
    (item) => item.email.toLowerCase() === String(email).toLowerCase() && item.password === String(password)
  )

  if (!user) {
    return null
  }

  const nextUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address,
  }

  setCurrentUser(nextUser)
  return nextUser
}
