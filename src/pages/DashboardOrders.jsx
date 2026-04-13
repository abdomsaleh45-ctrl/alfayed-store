import DashboardLayout from '../components/DashboardLayout'
import { useAppContext } from '../context/AppContext'

export default function DashboardOrders() {
  const { orders, updateOrderStatus } = useAppContext()

  const getStatusClass = (status) => {
    switch(status) {
      case 'تم الشحن': return 'bg-primary/10 text-primary'
      case 'قيد المعالجة': return 'bg-secondary/10 text-secondary'
      case 'تم التوصيل': return 'bg-surface-container-highest text-on-surface-variant'
      default: return 'bg-surface-container-highest text-on-surface-variant'
    }
  }

  return (
    <DashboardLayout>
      <div className="p-8 max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="flex justify-between items-end mb-8 text-right flex-row-reverse opacity-0 animate-fade-in stagger-1">
          <div>
            <h1 className="text-3xl font-black text-on-surface tracking-tight mb-2 font-serif">إدارة الطلبات</h1>
            <p className="text-on-surface-variant font-medium text-sm">متابعة وتحديث حالة طلبات الزبائن لمتجر الجيدد أوليف</p>
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-2.5 bg-surface-container-highest text-primary font-bold rounded-xl text-sm flex items-center gap-2 transition-all hover:bg-surface-container-high">
              <span className="material-symbols-outlined text-lg">download</span>
              تصدير التقرير
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 opacity-0 animate-fade-in stagger-2">
          <div className="bg-primary p-4 rounded-2xl flex items-center justify-between text-on-primary flex-row-reverse">
            <div className="flex gap-4 items-center flex-row-reverse">
              <span className="material-symbols-outlined bg-white/20 p-3 rounded-xl">trending_up</span>
              <div className="text-right">
                <p className="text-[10px] opacity-70 font-bold uppercase tracking-wider">إجمالي المبيعات</p>
                <p className="text-lg font-black mt-1">12,450 ر.س</p>
              </div>
            </div>
          </div>
          <div className="bg-surface-container-low p-4 rounded-2xl flex items-center justify-between flex-row-reverse">
            <div className="flex gap-4 items-center flex-row-reverse">
              <span className="material-symbols-outlined text-secondary bg-secondary/10 p-3 rounded-xl">filter_list</span>
              <div className="text-right">
                <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">حالة الطلب</p>
                <p className="text-sm font-bold mt-1">جميع الطلبات</p>
              </div>
            </div>
            <button className="text-primary material-symbols-outlined">expand_more</button>
          </div>
          <div className="md:col-span-2 bg-surface-container-low p-4 rounded-2xl flex items-center justify-between flex-row-reverse">
            <div className="flex gap-4 items-center flex-row-reverse">
              <span className="material-symbols-outlined text-primary bg-primary/10 p-3 rounded-xl">calendar_today</span>
              <div className="text-right">
                <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">نطاق التاريخ</p>
                <div className="flex items-center gap-2 mt-1 flex-row-reverse">
                  <span className="text-sm font-bold">1 يونيو 2024</span>
                  <span className="text-xs opacity-40">—</span>
                  <span className="text-sm font-bold">30 يونيو 2024</span>
                </div>
              </div>
            </div>
            <button className="text-primary material-symbols-outlined">expand_more</button>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-surface-container-lowest rounded-[2rem] shadow-sm border border-outline-variant/5 overflow-hidden opacity-0 animate-fade-up stagger-3">
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-surface-container-low/50">
                  <th className="px-6 py-5 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest border-b border-outline-variant/10 text-left">الإجراءات</th>
                  <th className="px-6 py-5 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest border-b border-outline-variant/10">الحالة</th>
                  <th className="px-6 py-5 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest border-b border-outline-variant/10">الدفع</th>
                  <th className="px-6 py-5 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest border-b border-outline-variant/10">الإجمالي</th>
                  <th className="px-6 py-5 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest border-b border-outline-variant/10">التاريخ</th>
                  <th className="px-6 py-5 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest border-b border-outline-variant/10">العميل</th>
                  <th className="px-6 py-5 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest border-b border-outline-variant/10">معرف الطلب</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/5">
                {orders.map((o, i) => (
                  <tr key={o.id} className="hover:bg-surface-container-low/30 transition-colors group">
                    <td className="px-6 py-4 text-left">
                      <div className="flex gap-2 justify-end opacity-0 group-hover:opacity-100 transition-opacity flex-row-reverse">
                        <button className="p-2 text-on-surface-variant hover:text-primary transition-colors"><span className="material-symbols-outlined text-lg">visibility</span></button>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <select 
                        value={o.status}
                        onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                        className={`${getStatusClass(o.status)} border-none rounded-full px-3 py-1 text-xs font-bold focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer outline-none text-right`}
                      >
                        <option value="تم الشحن">تم الشحن</option>
                        <option value="قيد المعالجة">قيد المعالجة</option>
                        <option value="تم التوصيل">تم التوصيل</option>
                        <option value="ملغي">ملغي</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 flex-row-reverse">
                        <span className="text-xs font-medium">{o.paymentMethod}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-bold text-sm">{o.total.toLocaleString('ar-EG')} ج.م</td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium">{o.date}</p>
                      <p className="text-[10px] opacity-50">{o.time}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3 flex-row-reverse">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold bg-primary-container/10 text-primary`}>ز</div>
                        <div className="text-right">
                          <p className="text-sm font-bold leading-tight">زائر</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-primary font-bold text-sm tracking-wide">{o.id}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="px-6 py-6 border-t border-outline-variant/10 flex justify-between items-center bg-surface-container-low/20 flex-row-reverse">
            <p className="text-xs text-on-surface-variant font-medium">عرض {orders.length} طلب</p>
            <div className="flex gap-2 flex-row-reverse">
              <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-surface border border-outline-variant/20 text-on-surface-variant hover:border-primary hover:text-primary transition-all">
                <span className="material-symbols-outlined text-sm">chevron_right</span>
              </button>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-white font-bold text-xs shadow-md">1</button>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-surface border border-outline-variant/20 text-on-surface-variant hover:border-primary hover:text-primary transition-all text-xs">2</button>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-surface border border-outline-variant/20 text-on-surface-variant hover:border-primary hover:text-primary transition-all text-xs">3</button>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-surface border border-outline-variant/20 text-on-surface-variant hover:border-primary hover:text-primary transition-all">
                <span className="material-symbols-outlined text-sm">chevron_left</span>
              </button>
            </div>
          </div>
        </div>

        {/* Banner */}
        <div className="mt-12 grid grid-cols-12 gap-8 items-center bg-tertiary text-on-tertiary rounded-[2.5rem] p-10 overflow-hidden relative opacity-0 animate-fade-in stagger-4">
          <div className="absolute left-[-5%] top-[-20%] w-[500px] h-[500px] bg-gradient-to-br from-secondary/40 to-transparent rounded-full blur-3xl opacity-20"></div>
          <div className="col-span-12 md:col-span-5 relative h-full min-h-[300px]">
            <img alt="System Update" className="absolute inset-0 w-full h-full object-cover rounded-3xl rotate-3 scale-110 shadow-2xl hover:rotate-0 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA60e5JEoe-GrEZ1TSvMyan922rXqjld_1aB3LMZD7rznBbqQNLmF-rS4L2dR-yjIG43YjnogU5Gmk-zsckSM1cTFq43U2n8ClOUHRvsEhXl8y1nHlwOvh-0satnoTP9VBBrTHucHMpZM8lVJGD0JfhkXvk2_4Yvfr2Q2Ty-u6PYPDGbEmtrVoeUc_CudLAmyf9FswhrJJz8XBcgGC18Vysw9m6v0w7gcRAsCbAFXYu7lkUPiCEFizdHQcURfnGSOsst2GpaPoNlteZ" />
          </div>
          <div className="col-span-12 md:col-span-7 z-10 text-right">
            <div className="bg-white/10 backdrop-blur-sm px-4 py-1.5 rounded-full inline-block mb-6">
              <span className="text-xs font-bold uppercase tracking-widest">تحديثات النظام</span>
            </div>
            <h2 className="text-4xl font-black mb-6 leading-tight font-serif">تحسينات جديدة لنظام <br/>تتبع الشحنات المتقدم</h2>
            <p className="text-white/80 text-lg leading-relaxed mb-8 max-w-lg ml-auto">لقد قمنا بتحديث لوحة التحكم لتشمل ربطاً مباشراً مع شركات الشحن المحلية، مما يسمح لك بتتبع مسار الطلب لحظة بلحظة.</p>
            <button className="px-8 py-4 bg-secondary text-on-secondary font-black rounded-xl hover:scale-105 transition-transform active:scale-95 shadow-lg">استكشف المزايا الجديدة</button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
