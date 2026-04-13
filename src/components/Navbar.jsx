import { Link, useLocation } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

export default function Navbar() {
  const location = useLocation()
  const { cartItems } = useAppContext()
  const isActive = (path) => location.pathname === path

  return (
    <header className="sticky top-0 z-50 bg-[#FAFAF5]/70 dark:bg-[#1A1C19]/70 backdrop-blur-md w-full">
      <nav className="flex flex-row-reverse justify-between items-center px-8 py-4 w-full max-w-screen-2xl mx-auto">
        {/* Logo */}
        <Link to="/" className="text-2xl font-serif font-bold text-[#1A1C19] dark:text-[#FAFAF5]">
          الفايِد
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex flex-row-reverse gap-8 items-center">
          <Link
            to="/"
            className={`transition-opacity duration-300 hover:opacity-100 ${
              isActive('/')
                ? 'text-[#2E7D32] border-b-2 border-[#D4AF37] pb-1'
                : 'text-[#1A1C19] dark:text-[#FAFAF5] opacity-70'
            }`}
          >
            الرئيسية
          </Link>
          <Link
            to="/shop"
            className={`transition-opacity duration-300 hover:opacity-100 ${
              isActive('/shop')
                ? 'text-[#2E7D32] border-b-2 border-[#D4AF37] pb-1'
                : 'text-[#1A1C19] dark:text-[#FAFAF5] opacity-70'
            }`}
          >
            المتجر
          </Link>
          <Link
            to="/about"
            className={`transition-opacity duration-300 hover:opacity-100 ${
              isActive('/about')
                ? 'text-[#2E7D32] border-b-2 border-[#D4AF37] pb-1'
                : 'text-[#1A1C19] dark:text-[#FAFAF5] opacity-70'
            }`}
          >
            قصتنا
          </Link>
          <Link
            to="/contact"
            className={`transition-opacity duration-300 hover:opacity-100 ${
              isActive('/contact')
                ? 'text-[#2E7D32] border-b-2 border-[#D4AF37] pb-1'
                : 'text-[#1A1C19] dark:text-[#FAFAF5] opacity-70'
            }`}
          >
            اتصل بنا
          </Link>
        </div>

        {/* Action Icons */}
        <div className="flex flex-row-reverse items-center gap-4">
          <button className="hover:opacity-100 opacity-70 transition-opacity active:scale-95 duration-300">
            <span className="material-symbols-outlined text-[#2E7D32]">person</span>
          </button>
          <Link
            to="/cart"
            className="hover:opacity-100 opacity-70 transition-opacity active:scale-95 duration-300 relative"
          >
            <span className="material-symbols-outlined text-[#2E7D32]">shopping_bag</span>
            {cartItems.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-secondary text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                {cartItems.length}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  )
}
