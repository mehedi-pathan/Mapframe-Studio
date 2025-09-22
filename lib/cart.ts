export interface CartItem {
  id: string
  name: string
  price: number
  image: string
  quantity: number
  customization: {
    size: string
    frameColor: string
    orientation: string
  }
}

export interface Cart {
  items: CartItem[]
  total: number
}

// Cart management functions using localStorage
export const getCart = (): Cart => {
  if (typeof window === "undefined") return { items: [], total: 0 }

  try {
    const cart = localStorage.getItem("mapframe-cart")
    if (cart) {
      const parsedCart = JSON.parse(cart)
      return {
        items: parsedCart.items || [],
        total: calculateTotal(parsedCart.items || []),
      }
    }
  } catch (error) {
    console.error("Error loading cart:", error)
  }

  return { items: [], total: 0 }
}

export const saveCart = (cart: Cart): void => {
  if (typeof window === "undefined") return

  try {
    localStorage.setItem("mapframe-cart", JSON.stringify(cart))
    console.log("[MapFrame] Cart saved:", cart)

    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent("cartUpdated"))
  } catch (error) {
    console.error("Error saving cart:", error)
  }
}

export const addToCart = (item: Omit<CartItem, "quantity">): Cart => {
  const cart = getCart()
  const existingItemIndex = cart.items.findIndex(
    (cartItem) =>
      cartItem.id === item.id && JSON.stringify(cartItem.customization) === JSON.stringify(item.customization),
  )

  if (existingItemIndex > -1) {
    cart.items[existingItemIndex].quantity += 1
  } else {
    cart.items.push({ ...item, quantity: 1 })
  }

  cart.total = calculateTotal(cart.items)
  saveCart(cart)
  return cart
}

export const removeFromCart = (itemId: string, customization: CartItem["customization"]): Cart => {
  const cart = getCart()
  cart.items = cart.items.filter(
    (item) => !(item.id === itemId && JSON.stringify(item.customization) === JSON.stringify(customization)),
  )
  cart.total = calculateTotal(cart.items)
  saveCart(cart)
  return cart
}

export const updateQuantity = (itemId: string, customization: CartItem["customization"], quantity: number): Cart => {
  const cart = getCart()
  const itemIndex = cart.items.findIndex(
    (item) => item.id === itemId && JSON.stringify(item.customization) === JSON.stringify(customization),
  )

  if (itemIndex > -1) {
    if (quantity <= 0) {
      cart.items.splice(itemIndex, 1)
    } else {
      cart.items[itemIndex].quantity = quantity
    }
  }

  cart.total = calculateTotal(cart.items)
  saveCart(cart)
  return cart
}

export const clearCart = (): Cart => {
  const emptyCart = { items: [], total: 0 }
  saveCart(emptyCart)
  return emptyCart
}

const calculateTotal = (items: CartItem[]): number => {
  return items.reduce((total, item) => total + item.price * item.quantity, 0)
}
