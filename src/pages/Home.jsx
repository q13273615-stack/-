import { Link } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';
import { gameInfo } from '../data/script';
import { Users, Clock, Swords, ChevronRight } from 'lucide-react';

export default function Home() {
  return (
    <PageWrapper>
    <div className="min-h-screen pt-14 flex flex-col">
      {/* Hero */}
      <div
        className="relative flex-1 flex items-center justify-center text-center px-4 py-24"
        style={{
          background:
            'radial-gradient(ellipse at 50% 40%, rgba(195,144,112,0.12) 0%, rgba(26,21,16,0) 70%), #1a1510',
        }}
      >
        {/* Decorative lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
          <div className="absolute bottom-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/10 to-transparent" />
        </div>

        <div className="relative max-w-2xl">
          {/* Label */}
          <div className="inline-flex items-center gap-2 border border-accent/40 text-accent text-xs px-4 py-1.5 rounded-full mb-8 font-sans tracking-wider uppercase">
            <Swords size={12} />
            劇本殺 · 懸疑推理
          </div>

          {/* Title */}
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-text-primary mb-4 leading-tight">
            {gameInfo.title}
          </h1>

          {/* Tagline */}
          <p className="text-text-secondary text-lg sm:text-xl mb-12 leading-relaxed font-sans">
            {gameInfo.tagline}
          </p>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 mb-12">
            <div className="flex flex-col items-center gap-1">
              <div className="flex items-center gap-1.5 text-accent">
                <Users size={16} />
                <span className="font-serif font-semibold">{gameInfo.playerCount}</span>
              </div>
              <span className="text-text-muted text-xs">玩家人數</span>
            </div>
            <div className="w-px h-8 bg-border" />
            <div className="flex flex-col items-center gap-1">
              <div className="flex items-center gap-1.5 text-accent">
                <Clock size={16} />
                <span className="font-serif font-semibold">{gameInfo.duration}</span>
              </div>
              <span className="text-text-muted text-xs">遊戲時長</span>
            </div>
            <div className="w-px h-8 bg-border" />
            <div className="flex flex-col items-center gap-1">
              <div className="flex items-center gap-1.5 text-accent">
                <Swords size={16} />
                <span className="font-serif font-semibold">{gameInfo.difficulty}</span>
              </div>
              <span className="text-text-muted text-xs">難度</span>
            </div>
          </div>

          {/* CTA */}
          <Link to="/manual" className="btn-primary inline-flex items-center gap-2 text-base">
            開始閱讀
            <ChevronRight size={18} />
          </Link>
        </div>
      </div>

      {/* Chapter preview */}
      <div className="border-t border-border px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <p className="text-text-muted text-xs text-center uppercase tracking-widest mb-8">章節總覽</p>
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2">
            {[
              { to: '/manual', label: '說明書' },
              { to: '/characters', label: '角色介紹' },
              { to: '/script/lin', label: '林雅婷' },
              { to: '/script/wu', label: '吳建志' },
              { to: '/script/xie', label: '謝美玲' },
              { to: '/script/fang', label: '方俊凱' },
              { to: '/evidence', label: '蒐證' },
              { to: '/discussion', label: '討論' },
              { to: '/truth', label: '真相' },
            ].map((item, i) => (
              <Link
                key={item.to}
                to={item.to}
                className="chapter-card interactive text-center py-4 cursor-pointer group"
              >
                <div className="text-text-muted text-xs font-mono mb-1 group-hover:text-accent transition-colors">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="text-text-secondary text-xs group-hover:text-text-primary transition-colors leading-tight">
                  {item.label}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
    </PageWrapper>
  );
}
