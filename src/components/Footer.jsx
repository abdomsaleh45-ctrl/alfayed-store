import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-[#F2F2EB] dark:bg-[#141614] border-t border-outline-variant/10">
      <div className="flex flex-col md:flex-row-reverse justify-between items-center px-12 py-16 w-full max-w-screen-2xl mx-auto">
        {/* Logo & Social */}
        <div className="mb-8 md:mb-0">
          <div className="text-xl font-serif text-[#1A1C19] mb-4">الفايِد</div>
          <div className="flex gap-4">
            <a className="text-[#1A1C19]/60 hover:text-[#2E7D32] transition-all hover:scale-110" href="#">
              <span className="material-symbols-outlined">public</span>
            </a>
            <a className="text-[#1A1C19]/60 hover:text-[#2E7D32] transition-all hover:scale-110" href="#">
              <span className="material-symbols-outlined">camera_alt</span>
            </a>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-col md:flex-row-reverse gap-8 items-center text-sm font-serif">
          <a className="text-[#1A1C19]/60 dark:text-[#FAFAF5]/60 hover:text-[#2E7D32] transition-colors" href="#">
            سياسة الخصوصية
          </a>
          <a className="text-[#1A1C19]/60 dark:text-[#FAFAF5]/60 hover:text-[#2E7D32] transition-colors" href="#">
            الشروط والأحكام
          </a>
          <Link to="/contact" className="text-[#1A1C19]/60 dark:text-[#FAFAF5]/60 hover:text-[#2E7D32] transition-colors">
            اتصل بنا
          </Link>
        </div>

        {/* Copyright */}
        <div className="mt-8 md:mt-0 text-[#1A1C19]/60 dark:text-[#FAFAF5]/60 text-sm font-serif">
          © ٢٠٢٥ الفايد. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  )
}
