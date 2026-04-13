import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useAppContext } from '../context/AppContext'

export default function Home() {
  const revealRefs = useRef([])
  const { products, addToCart } = useAppContext()

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="antialiased overflow-x-hidden bg-surface text-on-surface" style={{ fontFamily: "'Manrope','Cairo',sans-serif" }}>
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative h-[921px] w-full overflow-hidden flex items-center">
          <div className="absolute inset-0 z-0 scale-105" style={{ animation: 'slowZoom 20s ease-in-out infinite alternate' }}>
            <img
              alt="Premium Olive Oil"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOqopKn-FLMOTiEaV9e8KfSA2eG94HLLGfODxOhCY0jjRwhOTJ6W9b_vKUpfCHTvUk8YGdsl4G3DmUSTdJDR6bkIEqANy1xqAngxf-Y6Z7y6l1UkuoCqfQY35Zlm110pNn5ZaDUdTWzyDOJt_bZVskH0pv3uCh4G8Lr8LwvZga3IGbQv4BljSl-TCjYol4aUvyYbTkADToylkwnGTXXAWFoQy7G2QXflmKMuT_NE3tLshdqyk-OjYbiPo07gE9fMI5J1xxfLtck9N5"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-black/50 to-transparent"></div>
          </div>
          <div className="container mx-auto px-12 relative z-10 text-right">
            <div className="max-w-2xl mr-auto lg:mr-12 reveal active">
              <span className="inline-block bg-tertiary-fixed text-on-tertiary-fixed-variant px-4 py-1 rounded-full text-xs font-bold mb-6 tracking-widest uppercase">
                تراث مصري أصيل
              </span>
              <h1 className="text-5xl lg:text-7xl font-headline font-bold text-white mb-8 leading-tight" style={{ fontFamily: "'Noto Serif','Tajawal',serif" }}>
                نقاء الطبيعة <br /> في كل قطرة
              </h1>
              <p className="text-lg lg:text-xl text-white/90 font-body mb-10 leading-relaxed max-w-md ml-auto">
                من مزارعنا في واحة سيوة إليكم مباشرة، أجود أنواع زيت الزيتون المعصور على البارد بكل حب وعناية.
              </p>
              <div className="flex gap-4 justify-end">
                <Link to="/shop" className="organic-gradient text-white px-10 py-4 rounded-xl font-bold text-lg btn-premium">
                  تسوق الآن
                </Link>
                <Link to="/about" className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all">
                  اكتشف قصتنا
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Strip */}
        <section className="py-12 bg-surface-container-low reveal">
          <div className="container mx-auto px-12">
            <div className="flex flex-row-reverse justify-center gap-12 overflow-x-auto no-scrollbar py-4">
              {[
                { icon: 'eco', label: 'زيت زيتون' },
                { icon: 'oil_barrel', label: 'زيوت نباتية' },
                { icon: 'local_offer', label: 'عروض' },
                { icon: 'spa', label: 'منتجات عناية' },
              ].map(({ icon, label }, i) => (
                <div key={i} className="flex flex-col items-center gap-3 group cursor-pointer">
                  <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:bg-primary-fixed-dim transition-all duration-300 group-hover:-translate-y-2">
                    <span className="material-symbols-outlined text-primary text-3xl transition-transform group-hover:scale-110">{icon}</span>
                  </div>
                  <span className="font-label text-sm text-on-surface">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-24 container mx-auto px-12">
          <div className="flex justify-between items-end mb-16 reveal">
            <Link to="/shop" className="text-primary font-bold border-b-2 border-secondary pb-1 hover:opacity-70 transition-all link-premium">
              عرض الكل
            </Link>
            <div className="text-right">
              <h2 className="text-4xl font-headline font-bold text-on-surface mb-2" style={{ fontFamily: "'Noto Serif','Tajawal',serif" }}>منتجاتنا المختارة</h2>
              <p className="text-on-surface-variant font-body">أجود ما أنتجته مزارعنا لهذا الموسم</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 reveal">
            {products.slice(0, 4).map((product) => (
              <div key={product.id} className="group bg-surface-container-lowest rounded-xl p-4 hover-lift">
                <Link to={`/product/${product.id}`} className="block relative overflow-hidden rounded-lg aspect-[3/4] mb-4 bg-surface-variant">
                  <img alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={product.img} />
                  {product.badge && (
                    <div className={`absolute top-3 right-3 ${product.badgeColor || 'bg-secondary-container text-on-secondary-container'} text-xs px-3 py-1 rounded-full font-bold`}>
                      {product.badge}
                    </div>
                  )}
                </Link>
                <div className="text-right">
                  <Link to={`/product/${product.id}`}>
                    <h3 className="font-bold text-lg text-on-surface mb-1 hover:text-primary transition-colors">{product.name}</h3>
                  </Link>
                  <p className="text-sm text-on-surface-variant mb-4 font-body">{product.shortDesc || product.desc}</p>
                  <div className="flex flex-row-reverse justify-between items-center">
                    <span className="text-primary font-bold text-xl">{product.price.toLocaleString('ar-EG')} ج.م</span>
                    <button onClick={() => addToCart(product)} className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center hover:bg-primary hover:text-white transition-all transform hover:rotate-12 cursor-pointer">
                      <span className="material-symbols-outlined text-sm">shopping_cart</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Offers Banner */}
        <section className="w-full bg-[#F9A825] py-6 overflow-hidden">
          <div className="animate-marquee-text font-bold text-on-secondary-container text-2xl items-center whitespace-nowrap">
            <span className="mx-6">خصم 20% على أول طلب باستخدام الكود: FIRST20</span>
            <span className="mx-6">•</span>
            <span className="mx-6">شحن مجاني للطلبات فوق 1000 ج.م</span>
            <span className="mx-6">•</span>
            <span className="mx-6">خصم 20% على أول طلب باستخدام الكود: FIRST20</span>
            <span className="mx-6">•</span>
            <span className="mx-6">شحن مجاني للطلبات فوق 1000 ج.م</span>
            <span className="mx-6">•</span>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24 bg-surface reveal">
          <div className="container mx-auto px-12">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-headline font-bold text-on-surface mb-4" style={{ fontFamily: "'Noto Serif','Tajawal',serif" }}>لماذا تختار الفايد؟</h2>
              <div className="w-24 h-1 bg-secondary mx-auto"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { icon: 'nature', title: 'مكونات طبيعية', desc: 'نضمن لك خلو منتجاتنا من أي إضافات كيميائية أو مواد حافظة.' },
                { icon: 'local_shipping', title: 'توصيل سريع', desc: 'يصلك طلبك لباب البيت في خلال 24-48 ساعة في جميع أنحاء مصر.' },
                { icon: 'verified', title: 'جودة موثوقة', desc: 'جميع منتجاتنا حاصلة على شهادات الجودة العالمية والاعتماد المصري.' },
                { icon: 'flag', title: 'براند مصري', desc: 'بكل فخر، منتج مصري 100% يجمع بين التراث والجودة الحديثة.' },
              ].map(({ icon, title, desc }, i) => (
                <div key={i} className="text-center p-8 bg-surface-container-low rounded-xl hover-lift">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="material-symbols-outlined text-primary text-3xl">{icon}</span>
                  </div>
                  <h4 className="font-bold text-lg mb-2">{title}</h4>
                  <p className="text-on-surface-variant text-sm font-body">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-surface-container-low relative overflow-hidden reveal">
          <div className="container mx-auto px-12 relative z-10">
            <h2 className="text-4xl font-headline font-bold text-on-surface mb-16 text-center" style={{ fontFamily: "'Noto Serif','Tajawal',serif" }}>آراء عملائنا</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: 'سارة أحمد', review: '"أفضل زيت زيتون جربته في حياتي. طعم غني جداً وريحة طبيعية فعلاً. والخدمة كانت سريعة ومحترمة جداً."' },
                { name: 'محمد محمود', review: '"كنت بدور على زيت بكر حقيقي ولقيت ضالتي في الفايد. شكراً على الأمانة والجودة اللي نادراً ما بنلاقيها دلوقتي."' },
                { name: 'ليلى يوسف', review: '"التغليف لوحده قصة تانية، شيك جداً وينفع هدية قيمة. والطعم طبعاً لا يعلى عليه. فخور بوجود براند كدة في مصر."' },
              ].map(({ name, review }, i) => (
                <div key={i} className="bg-white p-8 rounded-xl shadow-sm border border-outline-variant/10 text-right hover-lift">
                  <div className="flex flex-row-reverse mb-4 text-[#D4AF37]">
                    {[1,2,3,4,5].map(s => (
                      <span key={s} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    ))}
                  </div>
                  <p className="text-on-surface italic mb-6 font-body leading-relaxed">{review}</p>
                  <div className="font-bold text-primary">— {name}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-24 container mx-auto px-12 reveal">
          <div className="bg-primary-container rounded-[2.5rem] p-12 lg:p-20 text-center relative overflow-hidden group">
            <div className="absolute inset-0 opacity-10 pointer-events-none transition-transform duration-1000 group-hover:scale-110">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -mr-32 -mt-32"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full -ml-48 -mb-48"></div>
            </div>
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-4xl font-headline font-bold text-white mb-4" style={{ fontFamily: "'Noto Serif','Tajawal',serif" }}>اشترك في نشرتنا الإخبارية</h2>
              <p className="text-primary-fixed text-lg mb-10 font-body">كن أول من يعرف عن عروضنا الحصرية ومنتجاتنا الجديدة</p>
              <form className="flex flex-col md:flex-row-reverse gap-4 max-w-lg mx-auto" onSubmit={e => e.preventDefault()}>
                <input
                  className="flex-1 bg-white border-none rounded-xl px-6 py-4 text-right focus:ring-2 focus:ring-secondary outline-none transition-all shadow-lg"
                  placeholder="بريدك الإلكتروني"
                  type="email"
                />
                <button type="submit" className="bg-secondary text-on-secondary-container px-8 py-4 rounded-xl font-bold btn-premium shadow-lg">
                  اشترك الآن
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Support Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <button className="bg-[#2E7D32] text-white rounded-full p-4 shadow-xl hover:scale-110 active:scale-90 transition-all flex items-center gap-3 group">
          <span className="font-sans font-bold text-sm hidden md:block group-hover:pr-2 transition-all">الدعم الفني</span>
          <span className="material-symbols-outlined group-hover:rotate-12">chat</span>
        </button>
      </div>

      <Footer />
    </div>
  )
}
