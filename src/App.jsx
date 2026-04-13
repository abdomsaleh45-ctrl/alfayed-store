import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import OrderConfirmation from './pages/OrderConfirmation'
import About from './pages/About'
import Contact from './pages/Contact'
import DashboardInventory from './pages/DashboardInventory'
import DashboardOrders from './pages/DashboardOrders'
import { AppProvider } from './context/AppContext'

export default function App() {
  return (
    <AppProvider>
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/product/:id" element={<Product />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/order-confirmation" element={<OrderConfirmation />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/admin/inventory" element={<DashboardInventory />} />
      <Route path="/admin/orders" element={<DashboardOrders />} />
      </Routes>
    </AppProvider>
  )
}
