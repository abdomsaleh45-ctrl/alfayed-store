import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useAppContext } from '../context/AppContext'

export default function Product() {
  const { id } = useParams()
  const { products, addToCart } = useAppContext()
  const product = products.find(p => p.id === parseInt(id)) || products[0]

  const [activeTab, setActiveTab] = useState('description')
  const [qty, setQty] = useState(1)

  const relatedProducts = [
    { name: 'خل تفاح طبيعي مخمر', price: '١٨٠ ج.م', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuASS1m12kRdgzztD4Qrbdzjc1Oa2L2CkGL6QYa0XvvKgwFeGJGmuDk9TmEL91Gv5_eNNZjlseIPAtKP2gU0PG72vVIMmV4SDwfHOz75COAXxrGvi8QCbkw44zB5jikROeP_97qRc8lSQv-JT9Lyd9gdFpVYcD_rqVSqz0i0dC11gwiKt1D8XSkbBnASdOU3-_jtCkoGjL8hHuj6Z3EyupHCYbuDiY8QLYuWcLLOL3ufUyi3OkXbxhOpRmZzYuQ24wxwVjxEOFQc46Ut' },
    { name: 'زيتون كلاماتا متبل', price: '٩٥ ج.م', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAsV6M9cqX9JWCUzOZx7211HbUz0HLpk-csh5HmxYzheYY7IVQ6qHw_CX-fhLv0kfj2vjGSeBhSl-7I2JmPkofY1jX17cbNVwvApJ9vaLtynBsxhytPxNCSf-0rFkMK1TlDulF6lPLraQ6Zn9uBsGNBohp5c9oQBY5PeagsvDoMNmbqg8ZGnUuw8iZz367C-aZyRubmhTwFyok07j9yxBdE4k3yaJhzW7iR6logM2PI2tTOzxve2LF1kwdcqj4Vj-A7UvjFIerbdWM3' },
    { name: 'عسل برسم سيوة جبلي', price: '٣٢٠ ج.م', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnjhmUruqcvuax9aHZP732JwBv6NFN-6RSBU8WT_QD4U8XzVnmU3rsseMcSar7qgQlJL5DK0OXLZ5j5miamiASqXxLLZ-2qp8jN1cMrslr5nCGEYHHZEVjik16vdaZIAM7ego8ERBXdoWFn4bajiVqC68hksnptou6PHoDH_ri_zV5GF9zKHxxG7oYj_QVa2LkmdGRuvd-6OO5xUyTczO61ZWH63XCzMKwp9EQG8JHZ8jIYTXZxiXAI8Qxgy0L1ry_ZPzXtizGiBQi' },
    { name: 'بهارات سيوة المشكلة', price: '٦٥ ج.م', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDh_JxXap38UQ8TD66Mp4NscosU9RwN9uVMwsOvRM4Er9sw81HCxzoG3Qo9m20MTNU_bznvxWPS6UcmdSpELpFHbzyiMOOl8hU1hBoLCFQR-Xw2ZWYBnsLSij-Ogh5P1ulN2_3Qmr54-ag1B8T05E1LE3ZxF4RU4Vxj-QHMP0NKg-41eePcXV7IA5aj3GDhaXz499lkyHPHUKPzRhE98ZyVkKuTfEibr0WKnGVCj5IghwjqEDnNJZFqF6xQf6PLNHGR2b0iAw' },
  ]

  const galleryImages = [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCtwxsSBjZAo4ebqekbKJ9yzmP313GVRlCGmYztjR9tccLt9bFllTXBlQQWcs85ChPWuTdaN9Oh5A_PphS8H0xLLMYxC2PtdjOXAO3iGU2KfQBYJiiDwq0e9m53FRp4iO_30uE0HWRcUzG6z_SrrMfqe5pqAUfCM3weaRspVzVd3GgqrVRJLEYLYPpowQNIguHdtOhWkJhSY3ww0K8N16uO3o_7wFxLd8q0jsRrAONg7e6LDbsh47nTv1Q-4ctHP2G8UPqTvZWM69n-',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC5OKTTSXRpdz329HsTGkQp_vE3KVtdZ3rMHUEUXoGHfLRk-0cAaAbLXfLb2W0NtdlKocNvPxPVU9UPRw8ggclusf1W1O58nBugSF_PdbfHSdajlUMAtcy2_4BNSkBox7jHpBXPX1y8IhP7qgspkkl88usXvDO5h7dQI7K5xozstdILC3n2zsUsIYsfmFNE-nB0GKCm38W2CPBRu8SlOeyk7T2PjB4iC3cIsLUD5tL8ixEHN4zUWirEaPdl98Wp3ARt-OnOYwpt-e-v',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDnUgvfCEh7i68oynTQIBdsWGt21lhm_DiGzQykE9fg6_W7hzRyie5EXt2ymvy0_E79rLC0t3-UlAt5Ax-WLp--C1wnNMMstGpzUwpFaxlZiQTb5pikndIX8XWm1R7ovhocNqHBgkWJ7IF8S20QMAO95a5-XmIJymhYZNJs80drSViEtU1mFvknCWYUDsaq3AVHgGNgNICKxAbBpk_085KwhBg347aGNeZvKE77JoT_szSa5yidgiX0Ex-0yag4fhNMidMX00aA6Nfs',
  ]

  const mainImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAF3GViUPc0TSQVQQDOl_OZt2EjjAtj7LvTOBVtvxqxMUjMh0KgF_HLbXuk7HeXdAXiM9p5YR2oBbThYbpQwsLF2oAeWME5x1SDeT_NEhmO-EVKwpYjmpgKFtgyXqW29uHox0Y8tZhIyFaurVZrJgIYm9xezyPxxlNvL1DefyUKVegOFBDAQRDe6GdiJqRclz0buiM4HI87-P_RmKAaijd4cKqkCQJs5B_Vnk-Cbrki3vc2ejz4MCYcUdTdvpwTHSk3yuijsWeM2TSu'

  return (
    <div className="bg-surface text-on-surface antialiased overflow-x-hidden">
      <Navbar />

      <main className="pt-8 pb-16 px-4 md:px-8 max-w-screen-2xl mx-auto">
        {/* Breadcrumbs */}
        <nav className="mb-8 flex items-center gap-2 text-sm text-on-surface-variant font-label uppercase tracking-widest animate-fade-in">
          <Link className="hover:text-primary transition-colors" to="/">الرئيسية</Link>
          <span className="material-symbols-outlined text-[12px] opacity-40">chevron_left</span>
          <Link className="hover:text-primary transition-colors" to="/shop">المتجر</Link>
          <span className="material-symbols-outlined text-[12px] opacity-40">chevron_left</span>
          <span className="text-primary font-bold">زيت زيتون بكر ممتاز</span>
        </nav>

        {/* Product Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          {/* Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4 animate-slide-in-right">
            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-y-auto max-h-[600px] no-scrollbar">
              {(product.gallery && product.gallery.length > 0 ? product.gallery : [product.img]).map((img, i) => (
                <div key={i} className={`flex-shrink-0 w-24 h-24 rounded-lg bg-surface-container-low cursor-pointer hover:scale-105 transition-all duration-300 ${i === 0 ? 'ring-2 ring-primary' : 'hover:bg-surface-variant'}`}>
                  <img className="w-full h-full object-cover rounded-lg" src={img} alt="" />
                </div>
              ))}
            </div>
            <div className="flex-grow aspect-[4/5] rounded-xl overflow-hidden bg-surface-container-low group">
              <img className="w-full h-full object-cover shadow-sm transition-transform duration-700 group-hover:scale-110" src={product.img} alt={product.name} />
            </div>
          </div>

          {/* Product Details */}
          <div className="lg:col-span-5 flex flex-col justify-center animate-slide-in-left">
            <div className="mb-2">
              <span className="inline-block py-1 px-3 bg-tertiary-container text-on-tertiary-container rounded-full text-[10px] font-label tracking-widest uppercase">
                {product.category}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-on-surface mb-4 leading-tight">{product.name}</h1>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex text-secondary">
                {[1,2,3,4].map(s => (
                  <span key={s} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0.5" }}>star_half</span>
              </div>
              <span className="text-sm text-on-surface-variant font-label">(٤٨ مراجعة)</span>
            </div>
            <div className="text-3xl font-bold text-primary mb-6 flex items-baseline gap-1">
              <span>{product.price.toLocaleString('ar-EG')}</span>
              <span className="text-lg font-normal">ج.م</span>
              {product.oldPrice && (
                <span className="text-sm font-normal line-through text-outline mr-2">{product.oldPrice.toLocaleString('ar-EG')} ج.م</span>
              )}
            </div>
            <p className="text-on-surface-variant mb-8 leading-relaxed max-w-md">
              {product.desc}
            </p>

            {/* Actions */}
            <div className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="flex items-center bg-surface-container-low rounded-xl p-1 border border-outline-variant/15">
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-10 h-10 flex items-center justify-center hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">remove</span>
                  </button>
                  <span className="w-12 text-center font-bold">{qty}</span>
                  <button onClick={() => setQty(q => q + 1)} className="w-10 h-10 flex items-center justify-center hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">add</span>
                  </button>
                </div>
                <div className="text-sm text-on-surface-variant">الكمية المتوفرة: <span className="font-bold">{product.stock} حبة</span></div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => addToCart(product, qty)} 
                  disabled={product.stock === 0}
                  className="flex-grow py-4 px-8 bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-xl font-bold text-lg hover:brightness-110 hover:shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 group disabled:opacity-50 disabled:pointer-events-none"
                >
                  أضف إلى السلة
                  <span className="material-symbols-outlined transition-transform group-hover:translate-x-[-4px]">shopping_cart</span>
                </button>
                <button className="p-4 bg-surface-container-highest text-primary rounded-xl hover:bg-error-container hover:text-on-error-container transition-all active:scale-90 shadow-sm">
                  <span className="material-symbols-outlined">favorite</span>
                </button>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-outline-variant/10 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-secondary">eco</span>
                <span className="text-xs font-label">عضوي ١٠٠٪</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-secondary">local_shipping</span>
                <span className="text-xs font-label">شحن سريع</span>
              </div>
            </div>
          </div>
        </div>

        {/* Details Tabs */}
        <section className="mb-20 animate-fade-in-up">
          <div className="flex border-b border-outline-variant/15 mb-8 overflow-x-auto no-scrollbar">
            {[
              { id: 'description', label: 'الوصف' },
              { id: 'ingredients', label: 'المكونات' },
              { id: 'usage', label: 'طريقة الاستخدام' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-8 whitespace-nowrap transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'border-b-2 border-primary text-primary font-bold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start tab-content">
            <div className="prose prose-stone prose-lg max-w-none">
              <p className="leading-loose text-on-surface-variant">
                زيت الزيتون البكر الممتاز "الفايد" يتم استخلاصه في اليوم الأول من الحصاد لضمان أعلى مستويات الفينولات ومضادات الأكسدة. يتم قطف الثمار يدوياً من أشجار معمرة.
              </p>
              <ul className="space-y-2 mt-4 text-on-surface-variant">
                {['عصرة أولى باردة على درجة حرارة لا تتعدى ٢٧ مئوية.', 'نسبة حموضة أقل من ٠.٥٪.', 'خالي تماماً من الإضافات الكيميائية أو المواد الحافظة.'].map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-surface-container-low rounded-xl p-8 transform transition-all duration-500 hover:shadow-md">
              <h3 className="text-xl font-bold mb-4">لماذا تختار الفايد؟</h3>
              <p className="text-sm leading-relaxed mb-6">نهتم في الفايد بكل تفصيلة، من التربة التي تنمو فيها الأشجار حتى تصميم الزجاجة الذي يحمي الزيت من الأكسدة والضوء.</p>
              <div className="flex gap-4">
                <div className="bg-surface p-4 rounded-lg flex-1 text-center shadow-sm hover:scale-105 transition-transform">
                  <span className="block text-2xl font-bold text-secondary">٥٠٠مل</span>
                  <span className="text-[10px] uppercase font-label">الحجم</span>
                </div>
                <div className="bg-surface p-4 rounded-lg flex-1 text-center shadow-sm hover:scale-105 transition-transform">
                  <span className="block text-2xl font-bold text-secondary">A++</span>
                  <span className="text-[10px] uppercase font-label">الجودة</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section className="mb-20">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold mb-2">آراء العملاء</h2>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold">٤.٨</span>
                <div className="flex text-secondary">
                  {[1,2,3,4,5].map(s => (
                    <span key={s} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                </div>
              </div>
            </div>
            <button className="text-primary font-bold underline underline-offset-8 decoration-secondary transition-all hover:decoration-4 hover:text-primary-container">إضافة مراجعة</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'أحمد محمود', date: 'منذ يومين', stars: 5, text: '"أفضل زيت زيتون جربته في مصر، النكهة غنية جداً ورائحة الزيتون طبيعية تماماً. شكراً للفايد."' },
              { name: 'سارة حسن', date: 'منذ أسبوع', stars: 4, text: '"التوصيل كان سريع جداً والتغليف فخم جداً، يصلح كهدية قيمة. الجودة ممتازة."' },
              { name: 'ياسين علي', date: 'منذ أسبوعين', stars: 5, text: '"تجربة رائعة من البداية للنهاية. طعم الزيت يذكرني بزيوت اليونان الفاخرة."' },
            ].map(({ name, date, stars, text }, i) => (
              <div key={i} className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10 transition-all duration-300 hover:shadow-md hover:border-primary/20">
                <div className="flex justify-between mb-4">
                  <span className="font-bold">{name}</span>
                  <span className="text-[10px] text-on-surface-variant uppercase font-label">{date}</span>
                </div>
                <div className="flex text-secondary scale-75 origin-right mb-2">
                  {Array.from({ length: stars }).map((_, j) => (
                    <span key={j} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-on-surface-variant italic">{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Products */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">منتجات قد تعجبك</h2>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full border border-outline-variant/30 flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
              <button className="w-10 h-10 rounded-full border border-outline-variant/30 flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
            </div>
          </div>
          <div className="flex gap-6 overflow-x-auto no-scrollbar pb-8 pt-4">
            {relatedProducts.map(({ name, price, img }, i) => (
              <div key={i} className="min-w-[280px] group cursor-pointer hover-lift">
                <div className="aspect-square rounded-xl overflow-hidden mb-4 bg-surface-container-low relative">
                  <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={img} alt={name} />
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white/90 p-3 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">
                      <span className="material-symbols-outlined text-primary">visibility</span>
                    </span>
                  </div>
                </div>
                <h3 className="font-bold mb-1 group-hover:text-primary transition-colors">{name}</h3>
                <p className="text-primary font-bold">{price}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
