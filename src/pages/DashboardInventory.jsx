import DashboardLayout from '../components/DashboardLayout'
import { useAppContext } from '../context/AppContext'

export default function DashboardInventory() {
  const { products } = useAppContext()

  return (
    <DashboardLayout>
      <div className="p-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-end mb-10">
          <div className="text-right">
            <h1 className="font-serif text-4xl font-bold text-on-surface">إدارة مخزون الزيوت</h1>
            <p className="text-on-surface-variant mt-2 text-lg">عرض وتعديل قائمة منتجات زيت الزيتون الفاخرة</p>
          </div>
          <div className="flex gap-4">
            <div className="bg-surface-container-low p-1 rounded-xl flex opacity-0 animate-fade-in stagger-2">
              <button className="px-6 py-2 rounded-lg bg-surface-container-lowest shadow-sm text-primary font-bold transition-all">الكل</button>
              <button className="px-6 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container-highest/20 transition-all">نشط</button>
              <button className="px-6 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container-highest/20 transition-all">غير نشط</button>
            </div>
          </div>
        </div>

        {/* Inventory Table */}
        <div className="grid grid-cols-1 gap-6 opacity-0 animate-fade-up stagger-3">
          <div className="bg-surface-container-low/40 rounded-[2rem] overflow-hidden border border-outline-variant/10">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 px-8 py-4 bg-surface-container-low text-on-surface-variant font-bold text-sm uppercase tracking-wider">
              <div className="col-span-1 text-left">إجراءات</div>
              <div className="col-span-1 text-center">الحالة</div>
              <div className="col-span-1 text-center">المخزون</div>
              <div className="col-span-2 text-center">السعر</div>
              <div className="col-span-2 text-center">الفئة</div>
              <div className="col-span-5 text-right">المنتج</div>
            </div>
            
            {/* Table Body */}
            <div className="divide-y divide-outline-variant/10">
              {products.map(p => (
                <div key={p.id} className="grid grid-cols-12 gap-4 px-8 py-6 items-center hover:bg-surface-container-lowest transition-all group">
                  <div className="col-span-1 flex justify-start gap-4 flex-row-reverse">
                    <button className="text-on-surface-variant hover:text-primary transition-colors">
                      <span className="material-symbols-outlined">edit</span>
                    </button>
                    <button className="text-on-surface-variant hover:text-error transition-colors">
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                  <div className={`col-span-1 flex justify-center ${p.stock === 0 ? 'opacity-60' : ''}`}>
                    <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold ${p.status === 'نشط' ? 'bg-primary/10 text-primary' : 'bg-on-surface-variant/10 text-on-surface-variant'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${p.status === 'نشط' ? 'bg-primary' : 'bg-on-surface-variant'}`}></span>
                      {p.status || 'نشط'}
                    </div>
                  </div>
                  <div className={`col-span-1 text-center font-medium ${p.stock < 10 && p.stock > 0 ? 'text-error font-bold' : ''} ${p.stock === 0 ? 'opacity-60' : ''}`}>{p.stock}</div>
                  <div className={`col-span-2 text-center font-bold text-on-surface ${p.stock === 0 ? 'opacity-60' : ''}`}>{p.price.toLocaleString('ar-EG')} ج.م</div>
                  <div className={`col-span-2 text-center ${p.stock === 0 ? 'opacity-60' : ''}`}>
                    <span className="bg-tertiary-container/30 text-tertiary px-4 py-1 rounded-full text-xs font-bold">{p.category}</span>
                  </div>
                  <div className={`col-span-5 flex items-center gap-5 flex-row-reverse ${p.stock === 0 ? 'opacity-60' : ''}`}>
                    <div className={`w-16 h-20 bg-surface-variant rounded-xl overflow-hidden flex-shrink-0 ${p.stock === 0 ? 'grayscale opacity-60' : ''}`}>
                      <img alt={p.name} className="w-full h-full object-cover" src={p.img} />
                    </div>
                    <div className="text-right">
                      <h3 className="font-bold text-lg text-on-surface group-hover:text-primary transition-colors cursor-pointer">{p.name}</h3>
                      <p className="text-on-surface-variant text-sm mt-1">{p.shortDesc || p.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Pagination */}
          <div className="mt-4 flex justify-between items-center px-4">
            <div className="flex gap-2">
              <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant/30 text-on-surface hover:bg-surface-container-low transition-all">
                <span className="material-symbols-outlined transform scale-x-[-1]">chevron_right</span>
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-on-primary font-bold">1</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant/30 text-on-surface hover:bg-surface-container-low transition-all">2</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant/30 text-on-surface hover:bg-surface-container-low transition-all">3</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant/30 text-on-surface hover:bg-surface-container-low transition-all">
                <span className="material-symbols-outlined transform scale-x-[-1]">chevron_left</span>
              </button>
            </div>
            <div className="text-on-surface-variant text-sm">عرض {products.length} من أصل {products.length} منتج</div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
