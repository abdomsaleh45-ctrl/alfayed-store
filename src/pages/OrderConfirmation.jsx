import { Link, useSearchParams } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

export default function OrderConfirmation() {
  const [searchParams] = useSearchParams()
  const orderId = searchParams.get('orderId')
  const { orders } = useAppContext()
  
  const order = orders.find(o => o.id === orderId) || orders[0]

  if (!order) {
    return (
      <div className="bg-surface text-on-surface min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold font-serif">لم يتم العثور على الطلب</h1>
      </div>
    )
  }
  return (
    <div className="bg-surface text-on-surface selection:bg-secondary-container selection:text-on-secondary-container min-h-screen">
      {/* Minimal nav */}
      <nav className="fixed top-0 w-full z-50 bg-[#FAFAF5]/70 backdrop-blur-xl flex flex-row-reverse justify-between items-center px-8 py-4">
        <div className="flex items-center gap-4">
          <span className="text-2xl font-serif font-bold text-[#1A1C19]">الفايِد</span>
        </div>
        <div className="flex items-center gap-6">
          <Link to="/cart" className="text-[#1A1C19] opacity-80 hover:text-[#B8860B] transition-colors duration-300">
            <span className="material-symbols-outlined">shopping_bag</span>
          </Link>
          <Link to="/" className="text-[#1A1C19] opacity-80 hover:text-[#B8860B] transition-colors duration-300">
            <span className="material-symbols-outlined">person</span>
          </Link>
        </div>
      </nav>

      <main className="pt-28 pb-20 px-6 max-w-4xl mx-auto">
        {/* Success Hero */}
        <section className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary-container text-white mb-6 shadow-[0_8px_24px_rgba(13,99,27,0.15)]">
            <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-on-surface mb-4">تم تأكيد طلبك بنجاح!</h1>
          <p className="text-on-surface-variant font-body text-lg max-w-lg mx-auto leading-relaxed">
            شكراً لثقتكم بـ الفايِد. لقد استلمنا طلبكم وسنقوم بتجهيز زيت الزيتون الفاخر الخاص بكم بعناية فائقة.
          </p>
        </section>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Main Summary Card */}
          <div className="md:col-span-2 bg-surface-container-lowest rounded-xl p-8 shadow-[0_8px_24px_rgba(26,28,25,0.04)]">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-serif font-bold text-on-surface">ملخص الطلب</h2>
              <span className="text-sm font-label uppercase tracking-widest text-primary-container bg-primary-fixed px-3 py-1 rounded-full">{order.id}</span>
            </div>
            <div className="space-y-6">
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <img className="w-20 h-20 object-cover rounded-lg bg-surface-variant" src={item.img} alt={item.name} />
                  <div className="flex-1 text-right">
                    <p className="font-serif font-bold text-on-surface text-lg">{item.name}</p>
                    <p className="text-sm text-on-surface-variant">الكمية: {item.qty}</p>
                  </div>
                  <p className="font-serif font-bold text-on-surface">{(item.price * item.qty).toLocaleString('ar-EG')} ج.م</p>
                </div>
              ))}
            </div>

            {/* Price breakdown */}
            <div className="mt-8 pt-8 border-t border-outline-variant/15 space-y-3">
              <div className="flex justify-between text-on-surface-variant">
                <span>{order.subtotal.toLocaleString('ar-EG')} ج.م</span><span>المجموع الفرعي</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>{order.shipping} ج.م</span><span>الشحن (توصيل منزلي)</span>
              </div>
              <div className="flex justify-between text-on-surface text-xl font-bold pt-2">
                <span className="text-primary">{order.total.toLocaleString('ar-EG')} ج.م</span><span>الإجمالي</span>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Delivery Date */}
            <div className="bg-surface-container-low rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4 text-tertiary">
                <span className="material-symbols-outlined">local_shipping</span>
                <h3 className="font-serif font-bold">تاريخ التوصيل المتوقع</h3>
              </div>
              <p className="text-2xl font-serif text-on-surface leading-tight">الخميس، ١٢ أكتوبر</p>
              <p className="text-sm text-on-surface-variant mt-2">بين الساعة ٩ صباحاً و ٦ مساءً</p>
            </div>

            {/* Shipping Address */}
            <div className="bg-surface-container-low rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4 text-tertiary">
                <span className="material-symbols-outlined">location_on</span>
                <h3 className="font-serif font-bold">عنوان الشحن</h3>
              </div>
              <p className="text-on-surface leading-relaxed text-right">
                أحمد الفايد<br />
                ١٥ شارع المعز، حي الزمالك<br />
                القاهرة، مصر
              </p>
            </div>

            {/* Provenance */}
            <div className="bg-tertiary-container rounded-xl p-6 text-on-tertiary-container relative overflow-hidden">
              <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-8xl opacity-10">eco</span>
              <h3 className="font-serif font-bold mb-2">ضمان الأصل</h3>
              <p className="text-sm opacity-90">منتجك قادم مباشرة من مزارعنا العضوية في سيوة.</p>
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <Link
            to="/shop"
            className="w-full md:w-auto px-12 py-4 bg-gradient-to-tr from-[#0D631B] to-[#2E7D32] text-white rounded-xl font-serif font-bold text-lg text-center shadow-[0_8px_24px_rgba(13,99,27,0.2)] hover:scale-[1.02] transition-transform duration-300"
          >
            متابعة التسوق
          </Link>
          <button className="w-full md:w-auto px-12 py-4 border-2 border-outline-variant/30 text-on-surface rounded-xl font-serif font-bold text-lg hover:bg-surface-container-low transition-colors duration-300">
            تحميل الفاتورة (PDF)
          </button>
        </div>

        {/* Support */}
        <div className="mt-16 text-center border-t border-outline-variant/15 pt-12">
          <p className="text-on-surface-variant mb-4">هل لديك استفسار حول طلبك؟</p>
          <div className="flex justify-center gap-8">
            <a className="flex items-center gap-2 text-primary font-bold hover:underline" href="#">
              <span className="material-symbols-outlined text-sm">mail</span>
              خدمة العملاء
            </a>
            <a className="flex items-center gap-2 text-primary font-bold hover:underline" href="#">
              <span className="material-symbols-outlined text-sm">phone</span>
              اتصل بنا
            </a>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 w-full flex flex-row-reverse justify-around items-center px-6 pb-6 pt-2 bg-[#FAFAF5]/80 backdrop-blur-2xl rounded-t-3xl shadow-[0_-8px_24px_rgba(26,28,25,0.06)] z-50">
        <Link to="/" className="flex flex-col items-center justify-center text-[#1A1C19]/60 p-3">
          <span className="material-symbols-outlined">home</span>
          <span className="font-sans uppercase tracking-widest text-[10px] font-bold mt-1">الرئيسية</span>
        </Link>
        <Link to="/shop" className="flex flex-col items-center justify-center text-[#1A1C19]/60 p-3">
          <span className="material-symbols-outlined">eco</span>
          <span className="font-sans uppercase tracking-widest text-[10px] font-bold mt-1">المجموعات</span>
        </Link>
        <Link to="/cart" className="flex flex-col items-center justify-center text-[#1A1C19]/60 p-3">
          <span className="material-symbols-outlined">shopping_cart</span>
          <span className="font-sans uppercase tracking-widest text-[10px] font-bold mt-1">السلة</span>
        </Link>
        <div className="flex flex-col items-center justify-center bg-gradient-to-tr from-[#0D631B] to-[#2E7D32] text-white rounded-2xl p-3">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>person</span>
          <span className="font-sans uppercase tracking-widest text-[10px] font-bold mt-1">حسابي</span>
        </div>
      </div>
    </div>
  )
}
