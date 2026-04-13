import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useAppContext } from '../context/AppContext'

export default function Shop() {
  const { products, addToCart } = useAppContext()
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 6

  const totalPages = Math.ceil(products.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentProducts = products.slice(startIndex, startIndex + itemsPerPage)


  return (
    <div className="bg-surface text-on-surface">
      <Navbar />

      <main className="max-w-screen-2xl mx-auto px-8 pt-12 pb-24">
        {/* Hero Title */}
        <div className="mb-16 opacity-0 animate-fade-in">
          <span className="text-secondary label-md uppercase tracking-widest block mb-2 font-bold">مجموعتنا المختارة</span>
          <h1 className="text-5xl font-serif text-on-surface">متجر الفايد للمنتجات العضوية</h1>
          <p className="text-on-surface-variant mt-4 max-w-2xl leading-relaxed">
            اكتشف نقاء الطبيعة من قلب مزارعنا. زيوت زيتون بكر ومنتجات مستخلصة بعناية لتقدم لك الجودة التي تستحقها.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-72 flex-shrink-0 space-y-12 opacity-0 animate-fade-in stagger-2">
            {/* Search */}
            <div className="bg-surface-container-low p-6 rounded-xl">
              <h3 className="font-serif text-lg mb-4 text-on-surface">بحث في المتجر</h3>
              <div className="relative">
                <input
                  className="w-full bg-surface-container-lowest border-none rounded-lg py-3 px-4 focus:ring-1 focus:ring-primary text-sm text-right transition-shadow duration-300 focus:shadow-md"
                  placeholder="ماذا تبحث عنه؟"
                  type="text"
                />
                <span className="material-symbols-outlined absolute left-3 top-3 text-outline">search</span>
              </div>
            </div>

            {/* Categories */}
            <div>
              <h3 className="font-serif text-xl mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-secondary rounded-full"></span>
                الفئات
              </h3>
              <ul className="space-y-4">
                {['زيت زيتون بكر ممتاز', 'زيوت نباتية عضوية', 'عروض حصرية', 'أعشاب وتوابل'].map((cat, i) => (
                  <li key={i}>
                    <label className="flex items-center gap-3 cursor-pointer group filter-label-hover">
                      <input defaultChecked={i === 0} className="rounded border-outline-variant text-primary focus:ring-primary transition-colors" type="checkbox" />
                      <span className={`group-hover:text-primary transition-colors ${i === 0 ? 'text-on-surface' : 'text-on-surface-variant'}`}>{cat}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            {/* Price Range */}
            <div>
              <h3 className="font-serif text-xl mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-secondary rounded-full"></span>
                نطاق السعر
              </h3>
              <div className="px-2">
                <input className="w-full accent-primary h-1 bg-surface-container-high rounded-full appearance-none cursor-pointer" type="range" />
                <div className="flex justify-between mt-4 text-sm font-label text-on-surface-variant">
                  <span>٥٠٠ ج.م</span>
                  <span>٠ ج.م</span>
                </div>
              </div>
            </div>

            {/* Rating */}
            <div>
              <h3 className="font-serif text-xl mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-secondary rounded-full"></span>
                التقييم
              </h3>
              <div className="space-y-3">
                <button className="flex items-center gap-2 text-sm text-on-surface-variant hover:text-primary transition-all hover:translate-x-[-4px]">
                  <div className="flex text-secondary">
                    {[1,2,3,4].map(s => (
                      <span key={s} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    ))}
                    <span className="material-symbols-outlined text-sm">star</span>
                  </div>
                  <span>وأعلى</span>
                </button>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-grow">
            {/* Sort Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-center mb-10 pb-6 border-b border-outline-variant/15 opacity-0 animate-fade-in stagger-3">
              <p className="text-on-surface-variant text-sm font-label mb-4 sm:mb-0">عرض ١٢ من أصل ٤٨ منتج</p>
              <div className="flex items-center gap-6">
                <span className="text-sm font-label text-on-surface-variant">ترتيب حسب:</span>
                <select className="bg-transparent border-none text-primary font-bold focus:ring-0 cursor-pointer hover:text-primary-container transition-colors">
                  <option>الأحدث</option>
                  <option>السعر: من الأعلى إلى الأقل</option>
                  <option>السعر: من الأقل إلى الأعلى</option>
                  <option>الأكثر شعبية</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-12">
              {currentProducts.map((product, i) => (
                <div key={product.id} className={`group opacity-0 animate-fade-up stagger-${Math.min(i + 1, 6)}`}>
                  <div className="relative overflow-hidden rounded-xl bg-surface-container-low aspect-[4/5] mb-4">
                    <Link to={`/product/${product.id}`}>
                      <img
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        src={product.img}
                      />
                    </Link>
                    <div className="absolute top-4 right-4 flex flex-col gap-2">
                      <button className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-on-surface hover:text-error transition-all shadow-sm hover:scale-110">
                        <span className="material-symbols-outlined">favorite</span>
                      </button>
                      {product.badge && (
                        <span className={`${product.badgeColor || 'bg-secondary-container text-on-secondary-container'} text-[10px] uppercase px-3 py-1 rounded-full self-start font-bold tracking-wider`}>
                          {product.badge}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <Link to={`/product/${product.id}`}>
                      <h3 className="text-xl font-serif text-on-surface group-hover:text-primary transition-colors cursor-pointer">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-on-surface-variant text-sm line-clamp-2">{product.desc}</p>
                    <div className="flex items-center justify-between pt-4">
                      <div className="flex flex-col">
                        <span className="text-lg font-bold text-primary">{product.price.toLocaleString('ar-EG')} ج.م</span>
                        {product.oldPrice && (
                          <span className="text-xs text-outline line-through">{product.oldPrice.toLocaleString('ar-EG')} ج.م</span>
                        )}
                      </div>
                      <button
                        onClick={() => addToCart(product)}
                        className="btn-gradient text-white px-6 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:shadow-lg transition-all active:scale-95 cursor-pointer"
                      >
                        أضف للسلة
                        <span className="material-symbols-outlined text-sm">shopping_cart</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-20 flex justify-center items-center gap-4 opacity-0 animate-fade-in stagger-6">
                <button 
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="w-12 h-12 rounded-full border border-outline-variant/30 flex items-center justify-center hover:bg-primary-container hover:text-white transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
                >
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
                
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button 
                    key={i} 
                    onClick={() => setCurrentPage(i + 1)}
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold shadow-md transition-all hover:scale-105 active:scale-95 ${currentPage === i + 1 ? 'bg-primary text-white' : 'border border-outline-variant/30 hover:bg-surface-container-high'}`}
                  >
                    {i + 1}
                  </button>
                ))}

                <button 
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="w-12 h-12 rounded-full border border-outline-variant/30 flex items-center justify-center hover:bg-primary-container hover:text-white transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
                >
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
