import { Link, useLocation } from 'react-router-dom';

const chapters = [
  { path: '/manual', label: '說明書', num: '01' },
  { path: '/characters', label: '角色介紹', num: '02' },
  { path: '/script/lin', label: '個人劇本：林雅婷', num: '03' },
  { path: '/script/wu', label: '個人劇本：吳建志', num: '04' },
  { path: '/script/xie', label: '個人劇本：謝美玲', num: '05' },
  { path: '/script/fang', label: '個人劇本：方俊凱', num: '06' },
  { path: '/evidence', label: '蒐證區域', num: '07' },
  { path: '/discussion', label: '討論與指控', num: '08' },
  { path: '/truth', label: '真相揭露', num: '09' },
];

export default function Layout({ children }) {
  const location = useLocation();

  return (
    <div className="min-h-screen pt-14">
      <div className="max-w-7xl mx-auto px-4 py-8 flex gap-8">
        {/* Sidebar */}
        <aside className="hidden xl:block w-56 shrink-0">
          <div className="sticky top-24">
            <p className="text-text-muted text-xs uppercase tracking-widest mb-4 font-sans">章節目錄</p>
            <nav className="flex flex-col gap-1">
              {chapters.map((ch) => {
                const active = location.pathname === ch.path;
                return (
                  <Link
                    key={ch.path}
                    to={ch.path}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 group ${
                      active
                        ? 'bg-accent/15 text-accent border border-accent/30'
                        : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
                    }`}
                  >
                    <span
                      className={`text-xs font-mono shrink-0 ${
                        active ? 'text-accent' : 'text-text-muted group-hover:text-text-secondary'
                      }`}
                    >
                      {ch.num}
                    </span>
                    <span className="leading-tight">{ch.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0 fade-in">{children}</main>
      </div>
    </div>
  );
}
