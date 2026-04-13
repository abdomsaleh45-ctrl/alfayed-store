import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Contact() {
  return (
    <div className="bg-surface text-on-surface">
      <Navbar />

      <main className="pt-24 pb-20 px-6 max-w-7xl mx-auto">
        {/* Hero Header */}
        <header className="mb-20 text-center md:text-right max-w-3xl opacity-0 animate-fade-in">
          <span className="inline-block px-4 py-1 rounded-full bg-tertiary-container text-on-tertiary-container text-xs font-bold tracking-widest uppercase mb-4">
            تواصلوا معنا
          </span>
          <h1 className="text-5xl md:text-7xl font-headline text-on-surface leading-tight mb-6" style={{ fontFamily: "'Noto Serif','Tajawal',serif" }}>
            يسرنا دائماً الاستماع إليكم
          </h1>
          <p className="text-lg md:text-xl text-on-surface-variant font-body leading-relaxed max-w-2xl opacity-80">
            نحن هنا للإجابة على استفساراتكم ومشاركة شغفنا بالزيتون الفاخر. تواصلوا معنا عبر القنوات المتاحة أدناه.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Form */}
          <section className="lg:col-span-7 bg-surface-container-low rounded-[2rem] p-8 md:p-12 opacity-0 animate-fade-in stagger-2">
            <form className="space-y-8" onSubmit={e => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest px-1">الاسم الكامل</label>
                  <input
                    className="w-full bg-surface-container-lowest border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/20 transition-all duration-300 outline-none text-on-surface text-right"
                    placeholder="أدخل اسمك الكريم"
                    type="text"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest px-1">البريد الإلكتروني</label>
                  <input
                    className="w-full bg-surface-container-lowest border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/20 transition-all duration-300 outline-none text-on-surface text-left"
                    placeholder="example@domain.com"
                    type="email"
                    dir="ltr"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest px-1">رقم الهاتف</label>
                <input
                  className="w-full bg-surface-container-lowest border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/20 transition-all duration-300 outline-none text-on-surface text-left"
                  placeholder="+20 1XX XXX XXXX"
                  type="tel"
                  dir="ltr"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest px-1">رسالتكم</label>
                <textarea
                  className="w-full bg-surface-container-lowest border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/20 transition-all duration-300 outline-none text-on-surface resize-none text-right"
                  placeholder="كيف يمكننا مساعدتكم اليوم؟"
                  rows={5}
                />
              </div>
              <button
                type="submit"
                className="group/btn w-full md:w-auto px-12 py-5 bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-xl font-bold text-lg hover:shadow-xl hover:translate-y-[-4px] active:translate-y-[-1px] transition-all duration-300 flex items-center justify-center gap-3"
              >
                إرسال الرسالة
                <span className="material-symbols-outlined group-hover/btn:translate-x-[-4px] transition-transform duration-300">send</span>
              </button>
            </form>
          </section>

          {/* Sidebar Info */}
          <aside className="lg:col-span-5 space-y-8 opacity-0 animate-fade-in stagger-4">
            {/* Location Card */}
            <div className="bg-surface-container rounded-[2rem] overflow-hidden group">
              <div className="h-64 relative overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpQUvfTSqhltC8uZoBOUmAVTBj8z7dqDSy0txHpDeipizvPfd6tmV6x3yXyZTp0UfGrRYYGMsWi3ucHchlTqrKC4nxSEWyndumwFPVZlrzwlyDxn_6YQL4c6mM_q0nMDUTuwumbnD3mnyctx85M9pkGeKvPM31nwBCwOiYqO_f_rkihOZ0n6VPad9Kdr1uwyMKeIRZbm8punWUXyUFO_bnY9yDbtjQUkPDiqi51llLsD49gEoeV-5BQu34qXyE8ptK1twHAug5i_cQ"
                  alt="Cairo"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container to-transparent opacity-60"></div>
                <div className="absolute bottom-6 right-6">
                  <span className="inline-flex items-center gap-2 px-4 py-2 bg-surface/90 backdrop-blur-md rounded-full text-primary font-bold shadow-sm">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    القاهرة، مصر
                  </span>
                </div>
              </div>
              <div className="p-8 space-y-6">
                <div>
                  <h3 className="text-2xl font-headline mb-4" style={{ fontFamily: "'Noto Serif','Tajawal',serif" }}>المقر الرئيسي</h3>
                  <p className="text-on-surface-variant leading-relaxed opacity-90">
                    حي الزمالك، شارع الشجر، القاهرة. نحن نستقبل زوارنا بكل ود في صالة العرض الخاصة بنا من الأحد إلى الخميس.
                  </p>
                </div>
                <div className="space-y-4 pt-4">
                  {[
                    { icon: 'mail', label: 'البريد الإلكتروني', value: 'concierge@alfayedestate.com' },
                    { icon: 'call', label: 'اتصل بنا', value: '+20 2 2735 0000' },
                  ].map(({ icon, label, value }, i) => (
                    <div key={i} className="flex items-center gap-4 group/item cursor-pointer">
                      <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center text-primary group-hover/item:bg-primary group-hover/item:text-on-primary group-hover/item:scale-110 transition-all duration-300">
                        <span className="material-symbols-outlined">{icon}</span>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">{label}</p>
                        <p className="text-on-surface font-medium">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Social */}
                <div className="pt-6 border-t border-outline-variant/20">
                  <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-4">تابعونا على منصات التواصل</p>
                  <div className="flex gap-4">
                    {['camera_alt', 'language', 'share'].map((icon, i) => (
                      <a key={i} className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant hover:bg-secondary hover:text-white hover:scale-110 active:scale-95 transition-all duration-300" href="#">
                        <span className="material-symbols-outlined text-xl">{icon}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Map Section */}
      <section className="w-full h-[500px] mt-20 relative grayscale hover:grayscale-0 transition-all duration-1000 opacity-0 animate-fade-in stagger-4">
        <div className="absolute inset-0 bg-primary/5 pointer-events-none z-10"></div>
        <img
          className="w-full h-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqm40dURRmacOqhKxzpEP0sLf1EQjEwbNm592haN7CvByU4NYDkVvG2dFlDep-60n6V4gjgyx-E06EgpCMKkRmuBlYypZNecZV8R1d6fe7t3YTFAWe_f4blnWG0_n2Dz3tKEYiKMtktBdOdaJ4VlNqRWZWb9MrhNdbkgmvblda_l5zTCc2Ff31QoamcOS9msayoc1aUf0xTTq342Kamic_d1nsxCWTRDaxidwCwLnmdPesYeiwFgR9WHSKj7Zb3y4z0cZA0Ph-RxK0"
          alt="خريطة القاهرة"
        />
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="bg-surface/90 backdrop-blur-md p-6 rounded-3xl shadow-2xl flex flex-col items-center gap-4 max-w-xs text-center hover:scale-105 transition-transform duration-500">
            <div className="w-12 h-12 bg-primary text-on-primary rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined">location_on</span>
            </div>
            <div>
              <h4 className="font-headline text-lg">زيارة ضيافتنا</h4>
              <p className="text-sm text-on-surface-variant mt-1">شارع الشجر، الزمالك، القاهرة</p>
            </div>
            <button className="text-primary text-sm font-bold underline underline-offset-4 decoration-secondary hover:text-secondary transition-colors duration-300">
              فتح في الخرائط
            </button>
          </div>
        </div>
      </section>

      {/* WhatsApp FAB */}
      <a
        className="fixed bottom-8 left-8 z-[60] w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group"
        href="#"
      >
        <span className="material-symbols-outlined text-3xl">chat</span>
        <span className="absolute right-full mr-4 bg-surface text-on-surface px-4 py-2 rounded-xl text-sm font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
          تحدث معنا مباشرة
        </span>
      </a>

      <Footer />
    </div>
  )
}
