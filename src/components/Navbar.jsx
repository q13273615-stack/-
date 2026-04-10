import { Link, useLocation } from 'react-router-dom';
import { Train, Menu, X } from 'lucide-react';
import { useState } from 'react';

const chapters = [
  { path: '/', label: '封面', short: '封面' },
  { path: '/manual', label: '說明書', short: '說明' },
  { path: '/characters', label: '角色介紹', short: '角色' },
  { path: '/script/lin', label: '林雅婷', short: '林' },
  { path: '/script/wu', label: '吳建志', short: '吳' },
  { path: '/script/xie', label: '謝美玲', short: '謝' },
  { path: '/script/fang', label: '方俊凱', short: '方' },
  { path: '/evidence', label: '蒐證區域', short: '蒐證' },
  { path: '/discussion', label: '討論與指控', short: '討論' },
  { path: '/truth', label: '真相揭露', short: '真相' },
];

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-bg-primary/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-14">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-accent font-serif font-bold text-lg shrink-0">
          <Train size={20} />
          <span className="hidden sm:inline">最後一班捷運</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1 overflow-x-auto">
          {chapters.map((ch) => {
            const active = location.pathname === ch.path;
            return (
              <Link
                key={ch.path}
                to={ch.path}
                className={`px-3 py-1.5 rounded-lg text-sm transition-all duration-200 whitespace-nowrap font-sans ${
                  active
                    ? 'bg-accent/20 text-accent border border-accent/40'
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
                }`}
              >
                {ch.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu button */}
        <button
          className="lg:hidden text-text-secondary hover:text-accent p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="選單"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <nav className="lg:hidden bg-bg-card border-t border-border px-4 py-3 grid grid-cols-3 gap-2">
          {chapters.map((ch) => {
            const active = location.pathname === ch.path;
            return (
              <Link
                key={ch.path}
                to={ch.path}
                onClick={() => setMenuOpen(false)}
                className={`px-3 py-2 rounded-lg text-sm text-center transition-all duration-200 ${
                  active
                    ? 'bg-accent/20 text-accent border border-accent/40'
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
                }`}
              >
                {ch.short}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
