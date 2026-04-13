import React, { createContext, useContext, useState, useEffect } from 'react'
import { initialProducts } from '../data/initialProducts'

const AppContext = createContext()

export function AppProvider({ children }) {
  // --- Products State ---
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('alfayed_products')
    if (saved && JSON.parse(saved).length > 0) return JSON.parse(saved)
    localStorage.setItem('alfayed_products', JSON.stringify(initialProducts))
    return initialProducts
  })

  // --- Cart State ---
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('alfayed_cart')
    return saved ? JSON.parse(saved) : []
  })

  // Save cart to local storage whenever it changes
  useEffect(() => {
    localStorage.setItem('alfayed_cart', JSON.stringify(cartItems))
  }, [cartItems])

  const addToCart = (product, qty = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, qty: item.qty + qty } : item
        )
      }
      return [...prev, { ...product, qty }]
    })
  }

  const updateCartQty = (id, delta) => {
    setCartItems(prev => prev.map(item =>
      item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    ))
  }

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id))
  }

  const clearCart = () => setCartItems([])

  // --- Orders State ---
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('alfayed_orders')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('alfayed_orders', JSON.stringify(orders))
  }, [orders])

  const createOrder = (orderData) => {
    const newOrder = {
      ...orderData,
      id: `#ORD-${new Date().getFullYear()}${(new Date().getMonth()+1).toString().padStart(2, '0')}${new Date().getDate().toString().padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }),
      time: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }),
      status: 'قيد المعالجة'
    }
    setOrders(prev => [newOrder, ...prev])
    return newOrder
  }

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ))
  }

  return (
    <AppContext.Provider value={{
      products,
      cartItems,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      orders,
      createOrder,
      updateOrderStatus
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => useContext(AppContext)
