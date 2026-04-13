import { Link, useLocation } from 'react-router-dom'

export default function DashboardLayout({ children }) {
  const location = useLocation()
  
  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-row-reverse" style={{ fontFamily: "'Cairo', sans-serif" }}>
      {/* Sidebar */}
      <nav className="fixed right-0 top-0 h-full flex flex-col z-40 w-64 bg-[#FAFAF5] dark:bg-[#1A1C19] border-l border-[#1A1C19]/10 shadow-sm font-serif text-right">
        <div className="p-8">
          <div className="text-2xl font-black text-[#2E7D32]">Gilded Olive</div>
          <div className="mt-2 text-on-surface-variant/70 text-sm">إدارة النظام</div>
        </div>
        <div className="flex-1 px-4 space-y-2">
          <Link 
            to="/admin/orders" 
            className={`flex flex-row-reverse items-center gap-3 pr-4 py-3 transition-all ${location.pathname.includes('/orders') ? 'bg-[#2E7D32]/10 text-[#2E7D32] rounded-l-full font-bold' : 'text-[#1A1C19]/70 hover:bg-[#2E7D32]/5 font-medium'}`}
          >
            <span className="material-symbols-outlined">shopping_cart</span>
            <span className="text-lg">الطلبات</span>
          </Link>
          <Link 
            to="/admin/inventory" 
            className={`flex flex-row-reverse items-center gap-3 pr-4 py-3 transition-all ${location.pathname.includes('/inventory') ? 'bg-[#2E7D32]/10 text-[#2E7D32] rounded-l-full font-bold' : 'text-[#1A1C19]/70 hover:bg-[#2E7D32]/5 font-medium'}`}
          >
            <span className="material-symbols-outlined">inventory_2</span>
            <span className="text-lg">المنتجات</span>
          </Link>
          <a className="flex flex-row-reverse items-center gap-3 text-[#1A1C19]/70 pr-4 py-3 hover:bg-[#2E7D32]/5 transition-all cursor-pointer">
            <span className="material-symbols-outlined">settings</span>
            <span className="font-medium text-lg">الإعدادات</span>
          </a>
        </div>
        <div className="p-6">
          <button className="w-full bg-gradient-to-br from-primary to-primary-container text-on-primary py-4 px-6 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined">add</span>
            <span>إضافة منتج</span>
          </button>
        </div>
        <div className="mt-auto p-4 border-t border-outline-variant/10">
          <Link to="/" className="flex flex-row-reverse items-center gap-3 text-primary pr-4 py-3 hover:bg-[#2E7D32]/5 transition-all">
            <span className="material-symbols-outlined">storefront</span>
            <span>العودة للمتجر</span>
          </Link>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="mr-64 w-full min-h-screen">
        {/* Top Header */}
        <header className="flex flex-row-reverse justify-between items-center px-8 h-16 w-full bg-[#FAFAF5]/70 backdrop-blur-md sticky top-0 z-50">
          <div className="flex items-center gap-6 flex-row-reverse">
            <div className="relative">
              <span className="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer">notifications</span>
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-secondary rounded-full"></span>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer">settings</span>
            <div className="h-10 w-10 rounded-full overflow-hidden border border-outline-variant/20">
              <img alt="Admin profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFs-tWY9ChlRsEwSnsqtVcvC3WH56nrtG1pd30u6XKJctx2XnAseDjqNAEXLmLVGqv3dawe_VrZYfrrhbYHdOJgVW6JLO_Wbs84R8fcCPliYYDHuI8hnSmvgb6fufJ9z3lcksOOsRyMgPIOcZHyNYWCDPLRMI9yNzL9fKkiusWd1b3ZEtVNvOF4E7-6Hvyk6SyTH8ivDFNXalaEnGdC5DL1G7UPU_jHtbLGwLl7ZYCan4KErq0IDdo5SwuMNXjnvrRhouREYWUX2wf" />
            </div>
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold leading-none">أحمد الفايد</p>
              <p className="text-[10px] opacity-60">مدير النظام</p>
            </div>
          </div>
          <div className="flex-1 max-w-xl ml-8">
            <div className="relative group">
              <input className="w-full bg-surface-container-low border-none rounded-full py-2 px-12 text-right focus:ring-2 focus:ring-primary/20 transition-all font-body text-sm" placeholder="البحث في لوحة التحكم..." type="text" />
              <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
            </div>
          </div>
        </header>

        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <footer className="md:hidden fixed bottom-0 left-0 w-full bg-surface-container-low p-4 flex justify-around border-t border-outline-variant/10 z-50">
        <Link to="/admin/inventory" className={`flex flex-col items-center gap-1 ${location.pathname.includes('/inventory') ? 'text-primary' : 'text-on-surface-variant'}`}>
          <span className="material-symbols-outlined">inventory_2</span>
          <span className="text-[10px] font-bold">المنتجات</span>
        </Link>
        <Link to="/admin/orders" className={`flex flex-col items-center gap-1 ${location.pathname.includes('/orders') ? 'text-primary' : 'text-on-surface-variant'}`}>
          <span className="material-symbols-outlined">shopping_cart</span>
          <span className="text-[10px]">الطلبات</span>
        </Link>
        <Link to="/" className="flex flex-col items-center gap-1 text-on-surface-variant">
          <span className="material-symbols-outlined">storefront</span>
          <span className="text-[10px]">المتجر</span>
        </Link>
      </footer>
    </div>
  )
}
