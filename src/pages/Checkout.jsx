import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

export default function Checkout() {
  const [selectedPayment, setSelectedPayment] = useState('card')
  const { cartItems, createOrder, clearCart } = useAppContext()
  const navigate = useNavigate()

  useEffect(() => {
    if (cartItems.length === 0) {
      navigate('/cart')
    }
  }, [cartItems, navigate])

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0)
  const shipping = 50
  const discount = 0
  const total = subtotal + shipping - discount

  const handleConfirm = () => {
    const orderData = {
      items: cartItems,
      subtotal,
      shipping,
      discount,
      total,
      paymentMethod: paymentOptions.find(p => p.id === selectedPayment).title,
      shippingAddress: '١٢ شارع التحرير، الدقي، الجيزة\nالطابق الرابع، شقة ١٥'
    }
    const newOrder = createOrder(orderData)
    clearCart()
    navigate(`/order-confirmation?orderId=${encodeURIComponent(newOrder.id)}`)
  }

  const paymentOptions = [
    { id: 'card', icon: 'credit_card', title: 'بطاقة ائتمان', sub: 'فيزا، ماستركارد، أو ميزة', color: 'bg-primary/10', iconColor: 'text-primary' },
    { id: 'fawry', icon: 'payments', title: 'فوري', sub: 'الدفع من خلال منافذ فوري', color: 'bg-secondary/10', iconColor: 'text-secondary' },
    { id: 'wallet', icon: 'account_balance_wallet', title: 'محفظة إلكترونية', sub: 'فودافون كاش، اتصالات، أو أورانج', color: 'bg-primary/10', iconColor: 'text-primary' },
    { id: 'cod', icon: 'local_shipping', title: 'الدفع عند الاستلام', sub: 'ادفع نقداً لمندوب التوصيل', color: 'bg-tertiary-container/20', iconColor: 'text-tertiary-container' },
  ]

  return (
    <div className="bg-surface text-on-surface min-h-screen">
      {/* Minimal Checkout Header */}
      <header className="fixed top-0 w-full z-50 bg-[#FAFAF5]/70 backdrop-blur-xl flex flex-row-reverse justify-between items-center px-8 py-4">
        <Link to="/" className="text-2xl font-serif font-bold text-[#1A1C19]">الفايِد</Link>
        <div className="flex items-center gap-4">
          <span className="text-on-surface-variant text-sm font-label uppercase tracking-widest">خطوة 3 من 3</span>
          <Link to="/cart" className="material-symbols-outlined text-on-surface">close</Link>
        </div>
      </header>

      <main className="pt-24 pb-12 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Payment Section */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h1 className="text-4xl font-headline font-bold mb-2">طريقة الدفع</h1>
              <p className="text-on-surface-variant font-body">اختر الطريقة المفضلة لإتمام عملية الشراء بشكل آمن</p>
            </div>

            {/* Payment Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {paymentOptions.map(opt => (
                <label key={opt.id} className="relative group cursor-pointer">
                  <input
                    checked={selectedPayment === opt.id}
                    onChange={() => setSelectedPayment(opt.id)}
                    className="sr-only peer"
                    name="payment"
                    type="radio"
                  />
                  <div className={`h-full p-6 rounded-xl bg-surface-container-low peer-checked:bg-surface-container-lowest peer-checked:ring-2 peer-checked:ring-primary transition-all duration-300 shadow-sm hover:bg-surface-container-lowest`}>
                    <div className="flex justify-between items-start mb-4">
                      <div className={`${opt.color} p-2 rounded-lg`}>
                        <span className={`material-symbols-outlined ${opt.iconColor}`}>{opt.icon}</span>
                      </div>
                    </div>
                    <h3 className="font-headline font-bold text-lg mb-1">{opt.title}</h3>
                    <p className="text-sm text-on-surface-variant">{opt.sub}</p>
                    <div className="absolute top-4 left-4 opacity-0 peer-checked:opacity-100 text-primary">
                      <span className="material-symbols-outlined">check_circle</span>
                    </div>
                  </div>
                </label>
              ))}
            </div>

            {/* Card Form */}
            {selectedPayment === 'card' && (
              <div className="p-8 rounded-2xl bg-surface-container-low space-y-6">
                <h3 className="font-headline font-bold text-xl">تفاصيل البطاقة</h3>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="block text-xs font-label uppercase tracking-widest text-on-surface-variant">اسم حامل البطاقة</label>
                    <input className="w-full bg-surface-container-lowest border-none rounded-xl p-4 focus:ring-2 focus:ring-primary placeholder:text-on-surface-variant/40 text-right" placeholder="الاسم كما هو مكتوب على البطاقة" type="text" />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-label uppercase tracking-widest text-on-surface-variant">رقم البطاقة</label>
                    <div className="relative">
                      <input className="w-full bg-surface-container-lowest border-none rounded-xl p-4 focus:ring-2 focus:ring-primary placeholder:text-on-surface-variant/40 text-right" placeholder="0000 0000 0000 0000" type="text" />
                      <div className="absolute inset-y-0 left-4 flex items-center">
                        <span className="material-symbols-outlined text-on-surface-variant/40">lock</span>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-xs font-label uppercase tracking-widest text-on-surface-variant">تاريخ الانتهاء</label>
                      <input className="w-full bg-surface-container-lowest border-none rounded-xl p-4 focus:ring-2 focus:ring-primary placeholder:text-on-surface-variant/40 text-center" placeholder="MM / YY" type="text" />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-label uppercase tracking-widest text-on-surface-variant">رمز التحقق (CVV)</label>
                      <input className="w-full bg-surface-container-lowest border-none rounded-xl p-4 focus:ring-2 focus:ring-primary placeholder:text-on-surface-variant/40 text-center" placeholder="***" type="password" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Confirm Button */}
            <button
              onClick={handleConfirm}
              className="w-full py-5 rounded-2xl bg-gradient-to-tr from-primary to-primary-container text-on-primary font-headline font-bold text-xl shadow-lg hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 cursor-pointer"
            >
              <span>تأكيد عملية الدفع</span>
              <span className="material-symbols-outlined">shield</span>
            </button>
            <p className="text-center text-xs text-on-surface-variant font-body">
              بياناتك مشفرة ومحمية بالكامل وفقاً لأعلى معايير الأمان العالمية
            </p>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 space-y-6">
              <div className="bg-surface-container-high rounded-3xl p-8">
                <h2 className="font-headline font-bold text-2xl mb-6">ملخص الطلب</h2>
                <div className="space-y-6 mb-8">
                  {cartItems.map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="h-20 w-20 rounded-xl bg-surface-variant overflow-hidden shrink-0">
                        <img className="w-full h-full object-cover" src={item.img} alt={item.name} />
                      </div>
                      <div className="flex-1 text-right">
                        <h4 className="font-bold text-on-surface">{item.name}</h4>
                        <p className="text-sm text-on-surface-variant">{item.shortDesc || item.desc}</p>
                        <div className="flex justify-between items-center mt-2">
                          <span className="font-bold text-primary">{(item.price * item.qty).toLocaleString('ar-EG')} ج.م</span>
                          <span className="text-sm font-label">الكمية: {item.qty}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 pt-6 border-t border-outline-variant/20">
                  <div className="flex justify-between text-on-surface-variant font-body">
                    <span>{subtotal.toLocaleString('ar-EG')} ج.م</span><span>المجموع الفرعي</span>
                  </div>
                  <div className="flex justify-between text-on-surface-variant font-body">
                    <span>{shipping} ج.م</span><span>مصاريف الشحن</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-secondary font-bold font-body">
                      <span>- {discount} ج.م</span><span>خصم</span>
                    </div>
                  )}
                  <div className="flex justify-between text-on-surface text-xl font-headline font-bold pt-4 border-t border-outline-variant/40 mt-4">
                    <span className="text-primary">{total.toLocaleString('ar-EG')} ج.م</span><span>الإجمالي النهائي</span>
                  </div>
                </div>

                {/* Address */}
                <div className="mt-8 p-4 rounded-xl bg-surface-container-lowest">
                  <div className="flex justify-between items-center mb-2">
                    <button className="text-xs text-primary underline">تعديل</button>
                    <h5 className="text-xs font-label uppercase tracking-widest text-on-surface-variant">عنوان الشحن</h5>
                  </div>
                  <p className="text-sm font-body text-on-surface leading-relaxed text-right">
                    ١٢ شارع التحرير، الدقي، الجيزة<br />الطابق الرابع، شقة ١٥
                  </p>
                </div>
              </div>

              {/* Trust Badge */}
              <div className="flex items-center gap-4 px-4">
                <span className="material-symbols-outlined text-secondary text-3xl">verified_user</span>
                <div className="text-right">
                  <h5 className="font-bold text-sm">ضمان الجودة والمنشأ</h5>
                  <p className="text-xs text-on-surface-variant">منتجات الفايد أصلية ١٠٠٪ من مزارعنا الخاصة</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Decorative glows */}
      <div className="fixed -bottom-40 -right-40 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -z-10"></div>
      <div className="fixed top-1/4 -left-40 w-80 h-80 bg-secondary/5 rounded-full blur-[80px] -z-10"></div>
    </div>
  )
}
