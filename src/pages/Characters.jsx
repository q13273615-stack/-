import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import PageWrapper from '../components/PageWrapper';
import { characters } from '../data/script';
import { Users, ChevronRight } from 'lucide-react';

export default function Characters() {
  return (
    <PageWrapper>
    <Layout>
      <div className="max-w-3xl">
        {/* Page header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-accent text-xs font-sans uppercase tracking-widest mb-3">
            <Users size={14} />
            章節 02
          </div>
          <h1 className="font-serif text-4xl font-bold text-text-primary mb-3">角色介紹</h1>
          <div className="h-px w-16 bg-accent/50" />
        </div>

        <div className="grid gap-5">
          {characters.map((char, i) => (
            <div key={char.id} className="chapter-card flex gap-5">
              {/* Avatar */}
              <div
                className="shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center font-serif text-2xl font-bold text-white"
                style={{ backgroundColor: char.color + '33', border: `2px solid ${char.color}55` }}
              >
                <span style={{ color: char.color }}>{char.avatar}</span>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-text-primary">{char.name}</h3>
                    <p className="text-accent text-sm font-sans">{char.role}</p>
                  </div>
                  <span className="shrink-0 text-text-muted text-xs font-mono mt-1">
                    {String(i + 3).padStart(2, '0')}
                  </span>
                </div>
                <p className="text-text-secondary text-sm mb-2 italic font-sans">
                  外貌：{char.appearance}
                </p>
                <p className="text-text-primary text-sm font-sans leading-relaxed">{char.publicInfo}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Navigate to scripts */}
        <div className="mt-8 chapter-card">
          <p className="text-text-secondary text-sm mb-4 font-sans">閱讀個人劇本以了解每位角色的秘密：</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {characters.map((char) => (
              <Link
                key={char.id}
                to={`/script/${char.id}`}
                className="flex items-center justify-between px-4 py-3 bg-bg-hover rounded-xl text-sm border border-transparent hover:border-accent/30 transition-all group"
              >
                <span className="text-text-primary font-sans group-hover:text-accent transition-colors">
                  {char.name}
                </span>
                <ChevronRight size={14} className="text-text-muted group-hover:text-accent transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Layout>
    </PageWrapper>
  );
}
