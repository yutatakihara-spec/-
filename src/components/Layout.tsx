import { Outlet, Link, useLocation } from 'react-router-dom';

export default function Layout() {
  const location = useLocation();
  
  const isActive = (path: string) => {
    return location.pathname === path ? "text-primary font-medium" : "text-on-surface-variant hover:text-primary transition-colors";
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-surface/90 backdrop-blur-md border-b border-outline-variant/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                home_repair_service
              </span>
              <Link to="/" className="font-headline text-2xl font-bold text-primary tracking-tight">
                コットンスペース
              </Link>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <Link to="/" className={isActive('/')}>ホーム</Link>
              <Link to="/repair" className={isActive('/repair')}>修理・調整</Link>
              <Link to="/sales" className={isActive('/sales')}>販売・アフターサービス</Link>
              <Link to="/store" className={isActive('/store')}>店舗情報・アクセス</Link>
              <Link to="/store#contact" className="bg-primary text-on-primary px-6 py-2.5 rounded-full font-medium hover:bg-primary/90 transition-colors shadow-sm">
                お問い合わせ
              </Link>
            </div>
            
            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button className="text-on-surface p-2">
                <span className="material-symbols-outlined text-2xl">menu</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-highest py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  home_repair_service
                </span>
                <span className="font-headline text-xl font-bold text-primary">コットンスペース</span>
              </div>
              <p className="text-on-surface-variant mb-4">
                岩手県盛岡市のミシン専門店。<br />
                販売から修理、調整まで、ミシンのことなら何でもお任せください。
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-colors">
                  <span className="material-symbols-outlined">photo_camera</span>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-colors">
                  <span className="material-symbols-outlined">share</span>
                </a>
              </div>
            </div>
            
            <div>
              <h3 className="font-bold text-on-surface mb-4">リンク</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="text-on-surface-variant hover:text-primary transition-colors">ホーム</Link></li>
                <li><Link to="/repair" className="text-on-surface-variant hover:text-primary transition-colors">修理・調整</Link></li>
                <li><Link to="/sales" className="text-on-surface-variant hover:text-primary transition-colors">販売・アフターサービス</Link></li>
                <li><Link to="/store" className="text-on-surface-variant hover:text-primary transition-colors">店舗情報・アクセス</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold text-on-surface mb-4">営業時間</h3>
              <ul className="space-y-2 text-on-surface-variant">
                <li className="flex justify-between">
                  <span>平日・土曜</span>
                  <span>10:00 - 18:00</span>
                </li>
                <li className="flex justify-between text-error">
                  <span>日曜・祝日</span>
                  <span>定休日</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-outline-variant/30 mt-12 pt-8 text-center text-on-surface-variant text-sm">
            <p>&copy; {new Date().getFullYear()} Cotton Space. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
