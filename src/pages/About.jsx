import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function About() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('active')),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="antialiased overflow-x-hidden bg-surface text-on-surface">
      <Navbar />

      <main className="pt-12">
        {/* Hero Section */}
        <section className="relative px-8 py-20 md:py-32 overflow-hidden" style={{ background: 'linear-gradient(135deg, rgba(13,99,27,0.05) 0%, rgba(250,250,245,0) 100%)' }}>
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-7 z-10 animate-slide-in-right">
              <span className="label-md uppercase tracking-[0.05em] text-secondary font-bold mb-4 block">منذ عام ١٩٢٤</span>
              <h1 className="font-headline text-5xl md:text-7xl text-on-surface leading-tight mb-8" style={{ fontFamily: "'Noto Serif','Tajawal',serif" }}>
                إرث يمتد عبر <br /><span className="italic text-primary">أجيال الفايد</span>
              </h1>
              <p className="text-lg md:text-xl text-on-surface-variant max-w-xl leading-relaxed mb-10">
                حكاية بدأت في قلب واحة سيوة، حيث تعانق الشمس أشجار الزيتون العتيقة لتروي قصة شغف عائلة الفايد بالأرض والصفاء.
              </p>
            </div>
            <div className="md:col-span-5 relative animate-slide-in-left">
              <div className="rounded-xl overflow-hidden editorial-shadow transform rotate-2 hover:rotate-0 transition-transform duration-700">
                <img
                  alt="عائلة الفايد"
                  className="w-full h-[500px] object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuClMqjo4XnNKvnxCg4fT1zfGM9dVWUJ4YY_WYATlZLpqw6NeY6a6esR7rr9NEHfVX8pmLmyGWxwWjdBHqJtbMM_PNsNOutjTOX8rWWG28JFSyutkAHOmZkuLkr0ilkPFv6A7KN_O5bW2GP3XNXmnccDu1dlGGpi5OAyVNQUznRK38joD6t9hey-PRLUeI5sh874dvNQpzRu-UvNDAfQXDrK-awtYuMSSzCmjRGa-Opg3MsYEQFQXNQpEQoa5IgS_X4MuOm3mIYLSuQ-"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-tertiary-container text-on-tertiary-container p-6 rounded-xl editorial-shadow max-w-[200px] animate-fade-in-up">
                <p className="font-serif italic text-sm">"الأرض لا تعطي أسرارها إلا لمن يحبها بصدق."</p>
              </div>
            </div>
          </div>
        </section>

        {/* Heritage Bento Grid */}
        <section className="py-24 px-8 bg-surface-container-low">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="max-w-2xl reveal">
                <h2 className="font-headline text-4xl text-primary mb-4 text-right" style={{ fontFamily: "'Noto Serif','Tajawal',serif" }}>تراثنا العريق</h2>
                <div className="h-1 w-24 bg-secondary rounded-full"></div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Big card */}
              <div className="md:col-span-2 bg-surface-container-lowest p-8 rounded-xl editorial-shadow group overflow-hidden relative reveal">
                <div className="flex flex-col h-full justify-between z-10 relative">
                  <div>
                    <h3 className="font-headline text-2xl mb-4">بساتين الزيتون في سيوة</h3>
                    <p className="text-on-surface-variant leading-relaxed text-lg">
                      نمتلك في الفايد بساتين زيتون تمتد لقرون، حيث تُسقى الأشجار بمياه الآبار العذبة وتنمو في تربة غنية بالمعادن، مما يمنح زيتنا نكهة لا تضاهى تمزج بين الحدة والنعومة.
                    </p>
                  </div>
                  <div className="mt-8 flex items-center gap-4 text-primary font-bold cursor-pointer hover:translate-x-[-8px] transition-transform duration-300">
                    <span>اكتشف المزيد عن مزارعنا</span>
                    <span className="material-symbols-outlined">arrow_back</span>
                  </div>
                </div>
                <div className="absolute top-0 left-0 w-1/3 h-full opacity-10 group-hover:opacity-20 transition-opacity">
                  <img
                    alt="Olive branch"
                    className="object-cover h-full"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWUZxYE_RghAYszKMiYOCNU9QPeIX5uNeq87zmp7g_kpyCgqf-uliKhXIbSlODw_wKyir5XtCwtnGrFBJ-YvjgWOV3nTTSYnGPhxVjFy7Ms8o_6S9OS27AVV-Au-xGpAqn7JQu2wK5IN-EFt5DFCY5XujrWR-AS42xeBEqX_dMjWQrhXx7REdiELjm--B2IjOrokKZBcH9OxkAJiB1GB-bzZr9IQy4KIn9lHvGPT9lWMtYyJVrL22xu9pt3W-1lbJVb39_Y1snevQz"
                  />
                </div>
              </div>
              {/* Small card */}
              <div className="bg-primary text-on-primary p-8 rounded-xl editorial-shadow flex flex-col justify-center text-center reveal">
                <span className="material-symbols-outlined text-5xl mb-6 text-secondary-container">eco</span>
                <h3 className="font-headline text-3xl mb-4">حصاد يدوي</h3>
                <p className="opacity-90 leading-relaxed">
                  نلتزم بطرق الحصاد التقليدية باليد لضمان سلامة كل حبة زيتون والحفاظ على خصائصها الغذائية الكاملة.
                </p>
              </div>
              {/* Wide row */}
              <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="rounded-xl overflow-hidden h-80 editorial-shadow reveal">
                  <img
                    alt="Traditional harvesting"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBldWcsMleXdOqnj45uGzvOCRaPPQRUnPjN9dY0eayqHw3nXGcxsy7pLYFtg9gdI02BrqLe5DtesH78baC_MxWBirdWV02ajBU8g2PNUBXK5BK_PyVz5L8MiFslvMJI6eiCN4h61RvOTZzgCaQb39PY2LUnPyzg7rBCd3KVuHCUPq6WDF47aGqS2o8Vbqz9Rctj4rqxK3Q08fqrgkcWFpEDQ79VAQj0CIAddToCckY18Av0XVqJvrrSYk5G4-xBeaxvgGqYiKE8EEj"
                  />
                </div>
                <div className="flex flex-col justify-center reveal">
                  <h3 className="font-headline text-2xl mb-6">التقاليد تلتقي بالحداثة</h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    رغم اعتزازنا بالماضي، نستخدم أحدث التقنيات في عصر الزيتون على البارد في غضون ساعات من الحصاد، لنضمن وصول المنتج إليكم طازجاً وبأعلى معايير الجودة العالمية.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-24 px-8 bg-surface">
          <div className="max-w-5xl mx-auto text-center">
            <span className="label-md text-secondary tracking-widest mb-6 block reveal">رسالتنا وقيمنا</span>
            <h2 className="font-headline text-4xl md:text-5xl mb-12 leading-tight reveal" style={{ fontFamily: "'Noto Serif','Tajawal',serif" }}>
              نسعى لنكون الجسر بين <span className="italic text-primary">نقاوة الطبيعة</span> وطاولتكم العامرة
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16">
              {[
                { icon: 'verified_user', title: 'الثقة المطلقة', desc: 'الشفافية الكاملة في كل مرحلة من مراحل الإنتاج، من الشجرة إلى الزجاجة.' },
                { icon: 'psychology', title: 'الجودة الفائقة', desc: 'لا نرضى بأقل من التميز، زيت زيتون بكر ممتاز يعيد تعريف المذاق الأصيل.' },
                { icon: 'volunteer_activism', title: 'الاستدامة', desc: 'نحمي أرضنا كما حمتنا، ممارسات زراعية تحافظ على التوازن البيئي.' },
              ].map(({ icon, title, desc }, i) => (
                <div key={i} className="space-y-4 reveal">
                  <div className="w-16 h-16 bg-surface-container-high rounded-full flex items-center justify-center mx-auto mb-6 hover:bg-primary-container/20 transition-colors duration-300">
                    <span className="material-symbols-outlined text-primary text-3xl">{icon}</span>
                  </div>
                  <h4 className="font-bold text-xl">{title}</h4>
                  <p className="text-on-surface-variant">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quality Certifications */}
        <section className="py-24 px-8 bg-surface-container-low/50">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="md:w-1/2 reveal">
                <h2 className="font-headline text-3xl mb-8" style={{ fontFamily: "'Noto Serif','Tajawal',serif" }}>شهادات الجودة العالمية</h2>
                <p className="text-on-surface-variant mb-10 leading-relaxed">
                  فخورون بحصولنا على أرقى الشهادات الدولية التي تؤكد التزامنا بالمعايير الصحية والبيئية الصارمة. إنها ليست مجرد أوراق، بل وعد بالتميز لكل عميل يختار الفايد.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { icon: 'workspace_premium', label: 'ISO 22000' },
                    { icon: 'crop_original', label: 'BIO Organic' },
                    { icon: 'language', label: 'Global GAP' },
                    { icon: 'nutrition', label: 'HACCP Certified' },
                  ].map(({ icon, label }, i) => (
                    <div key={i} className="bg-surface p-6 rounded-lg editorial-shadow flex items-center gap-4 hover:bg-surface-container transition-colors duration-300 cursor-default">
                      <span className="material-symbols-outlined text-secondary">{icon}</span>
                      <span className="font-bold text-sm">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="md:w-1/2 relative reveal">
                <div className="aspect-square bg-primary-container/20 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] -z-10 blur-3xl"></div>
                <img
                  alt="Luxury Olive Oil"
                  className="w-full h-auto rounded-xl editorial-shadow hover:scale-105 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1CgC35FHn9fASdywfymNoK8_q_kmXPXXzgQiCc50cl-mCCR1PDFxN0s8b8FvzrbdrENV107NIDiU21XlL9yS44oKR6S-SDCc_b31MrFuQjuQhQRZeZL_dVtYz3ih3Ka20VeYkxLFdcyKSADlI7vfMvgjI1vKw4MpGpeTqkbAZChT5pBPjDPl97JSIw7IXbvL44DqHYLR_8dwPQ0sud7gZKK_vJ5qggcie7bM62x-UTXA-i-2uUq6Cg21dlRvdRdPux--XWVxZNrae"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-8 text-center">
          <div className="max-w-3xl mx-auto bg-primary py-16 px-8 rounded-[2rem] text-on-primary editorial-shadow relative overflow-hidden reveal">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/30 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <h2 className="font-headline text-3xl mb-6 relative z-10" style={{ fontFamily: "'Noto Serif','Tajawal',serif" }}>هل ترغب في تجربة المذاق الأصيل؟</h2>
            <p className="mb-10 opacity-90 text-lg relative z-10">اكتشف مجموعتنا المختارة من زيت الزيتون البكر الممتاز والمنتجات العضوية.</p>
            <div className="flex flex-wrap justify-center gap-4 relative z-10">
              <Link to="/shop" className="bg-secondary-container text-on-secondary-container px-10 py-4 rounded-xl font-bold text-lg hover:opacity-90 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 active:scale-95 editorial-shadow">
                تسوق الآن
              </Link>
              <Link to="/contact" className="bg-on-primary/10 backdrop-blur-sm border border-on-primary/20 px-10 py-4 rounded-xl font-bold text-lg hover:bg-on-primary/20 hover:-translate-y-1 transition-all duration-300 active:scale-95">
                تواصل معنا
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
