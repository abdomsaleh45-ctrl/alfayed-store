import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useAppContext } from '../context/AppContext'

export default function Cart() {
  const { cartItems: items, updateCartQty, removeFromCart } = useAppContext()
  const [coupon, setCoupon] = useState('')



  const subtotal = items.reduce((acc, item) => acc + item.price * item.qty, 0)
  const shipping = 50
  const discount = 0
  const total = subtotal + shipping - discount

  return (
    <div className="bg-surface text-on-surface min-h-screen">
      <Navbar />

      <main className="pt-8 pb-20 px-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <span className="text-secondary text-sm uppercase tracking-widest font-bold block mb-2">سلة مشترياتك</span>
          <h1 className="text-4xl font-serif font-bold text-on-surface">مراجعة الطلب</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-7 space-y-6">
            {items.length === 0 ? (
              <div className="text-center py-20 bg-surface-container-low rounded-xl">
                <span className="material-symbols-outlined text-6xl text-outline mb-4 block">shopping_bag</span>
                <p className="text-on-surface-variant text-lg mb-6">سلتك فارغة</p>
                <Link to="/shop" className="btn-gradient text-white px-8 py-3 rounded-xl font-bold inline-block">
                  تسوق الآن
                </Link>
              </div>
            ) : (
              items.map(item => (
                <div key={item.id} className="flex gap-6 bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10 hover:shadow-md transition-shadow">
                  <div className="w-24 h-28 rounded-xl overflow-hidden bg-surface-variant flex-shrink-0">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <button onClick={() => removeFromCart(item.id)} className="text-on-surface-variant hover:text-error transition-colors">
                        <span className="material-symbols-outlined text-sm">close</span>
                      </button>
                      <h3 className="font-bold text-on-surface">{item.name}</h3>
                    </div>
                    <p className="text-sm text-on-surface-variant mb-4 text-right">{item.shortDesc || item.desc}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-primary">{(item.price * item.qty).toLocaleString('ar-EG')} ج.م</span>
                      <div className="flex items-center bg-surface-container-low rounded-xl p-1 border border-outline-variant/15">
                        <button onClick={() => updateCartQty(item.id, -1)} className="w-8 h-8 flex items-center justify-center hover:text-primary transition-colors">
                          <span className="material-symbols-outlined text-sm">remove</span>
                        </button>
                        <span className="w-10 text-center font-bold text-sm">{item.qty}</span>
                        <button onClick={() => updateCartQty(item.id, 1)} className="w-8 h-8 flex items-center justify-center hover:text-primary transition-colors">
                          <span className="material-symbols-outlined text-sm">add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}

            {/* Coupon */}
            {items.length > 0 && (
              <div className="bg-surface-container-low p-6 rounded-xl">
                <h3 className="font-bold mb-4 text-right">كود الخصم</h3>
                <div className="flex flex-row-reverse gap-3">
                  <input
                    value={coupon}
                    onChange={e => setCoupon(e.target.value)}
                    className="flex-1 bg-surface-container-lowest border-none rounded-xl py-3 px-4 text-right focus:ring-1 focus:ring-primary"
                    placeholder="أدخل كود الخصم"
                    type="text"
                  />
                  <button className="bg-primary text-white px-6 py-3 rounded-xl font-bold hover:brightness-110 transition-all">
                    تطبيق
                  </button>
                </div>
              </div>
            )}

            <div className="text-right">
              <Link to="/shop" className="text-primary font-bold flex items-center gap-2 justify-end hover:opacity-70 transition-opacity">
                <span>متابعة التسوق</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 bg-surface-container-high rounded-3xl p-8 space-y-6">
              <h2 className="font-serif font-bold text-2xl">ملخص الطلب</h2>

              <div className="space-y-3 pt-4 border-t border-outline-variant/20">
                <div className="flex justify-between text-on-surface-variant font-body">
                  <span>{subtotal.toLocaleString('ar-EG')} ج.م</span>
                  <span>المجموع الفرعي</span>
                </div>
                <div className="flex justify-between text-on-surface-variant font-body">
                  <span>{shipping} ج.م</span>
                  <span>مصاريف الشحن</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-secondary font-bold font-body">
                    <span>- {discount} ج.م</span>
                    <span>خصم</span>
                  </div>
                )}
                <div className="flex justify-between text-on-surface text-xl font-headline font-bold pt-4 border-t border-outline-variant/40 mt-4">
                  <span className="text-primary">{total.toLocaleString('ar-EG')} ج.م</span>
                  <span>الإجمالي النهائي</span>
                </div>
              </div>

              {/* Address preview */}
              <div className="p-4 rounded-xl bg-surface-container-lowest">
                <div className="flex justify-between items-center mb-2">
                  <button className="text-xs text-primary underline">تعديل</button>
                  <h5 className="text-xs font-label uppercase tracking-widest text-on-surface-variant">عنوان الشحن</h5>
                </div>
                <p className="text-sm font-body text-on-surface leading-relaxed text-right">
                  ١٢ شارع التحرير، الدقي، الجيزة<br />الطابق الرابع، شقة ١٥
                </p>
              </div>

              {items.length > 0 ? (
                <Link
                  to="/checkout"
                  className="w-full py-4 rounded-2xl bg-gradient-to-tr from-primary to-primary-container text-on-primary font-headline font-bold text-lg shadow-lg hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 block text-center"
                >
                  <span>إتمام الشراء</span>
                  <span className="material-symbols-outlined">arrow_back</span>
                </Link>
              ) : (
                <button
                  disabled
                  className="w-full py-4 rounded-2xl bg-surface-variant text-on-surface-variant font-headline font-bold text-lg flex items-center justify-center gap-3 block text-center opacity-50 cursor-not-allowed"
                >
                  <span>السلة فارغة</span>
                </button>
              )}

              <div className="flex items-center justify-center gap-3 text-on-surface-variant text-xs">
                <span className="material-symbols-outlined text-secondary text-sm">verified_user</span>
                <span>دفع آمن ومشفر بالكامل</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
