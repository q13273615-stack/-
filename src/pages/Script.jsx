import { useParams, Link } from 'react-router-dom';
import Layout from '../components/Layout';
import PageWrapper from '../components/PageWrapper';
import { personalScripts, characters } from '../data/script';
import { FileText, ChevronLeft, ChevronRight } from 'lucide-react';

const charOrder = ['lin', 'wu', 'xie', 'fang'];
const chapterNums = { lin: '03', wu: '04', xie: '05', fang: '06' };

export default function Script() {
  const { id } = useParams();
  const script = personalScripts[id];
  const char = characters.find((c) => c.id === id);

  if (!script || !char) {
    return (
      <PageWrapper>
        <Layout>
          <div className="text-text-secondary text-center py-20 font-sans">找不到此角色的劇本。</div>
        </Layout>
      </PageWrapper>
    );
  }

  const currentIndex = charOrder.indexOf(id);
  const prevId = currentIndex > 0 ? charOrder[currentIndex - 1] : null;
  const nextId = currentIndex < charOrder.length - 1 ? charOrder[currentIndex + 1] : null;

  return (
    <PageWrapper>
    <Layout>
      <div className="max-w-2xl">
        {/* Page header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-accent text-xs font-sans uppercase tracking-widest mb-3">
            <FileText size={14} />
            章節 {chapterNums[id]} · 個人劇本
          </div>
          <div className="flex items-center gap-4 mb-3">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center font-serif text-xl font-bold shrink-0"
              style={{ backgroundColor: char.color + '33', border: `2px solid ${char.color}55` }}
            >
              <span style={{ color: char.color }}>{char.avatar}</span>
            </div>
            <div>
              <h1 className="font-serif text-4xl font-bold text-text-primary">{char.name}</h1>
              <p className="text-accent text-sm font-sans">{char.role}</p>
            </div>
          </div>
          <div className="h-px w-16 bg-accent/50" />
        </div>

        {/* Script sections */}
        <div className="flex flex-col gap-5">
          {script.sections.map((section, i) => (
            <section key={i} className="chapter-card">
              <h2 className="section-title">{section.title}</h2>
              <div className="prose prose-mystery prose-sm font-sans whitespace-pre-line">
                {section.content}
              </div>
            </section>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
          {prevId ? (
            <Link
              to={`/script/${prevId}`}
              className="flex items-center gap-2 text-text-secondary hover:text-accent transition-colors font-sans text-sm"
            >
              <ChevronLeft size={16} />
              {characters.find((c) => c.id === prevId)?.name}
            </Link>
          ) : (
            <Link
              to="/characters"
              className="flex items-center gap-2 text-text-secondary hover:text-accent transition-colors font-sans text-sm"
            >
              <ChevronLeft size={16} />
              角色介紹
            </Link>
          )}
          {nextId ? (
            <Link
              to={`/script/${nextId}`}
              className="flex items-center gap-2 text-text-secondary hover:text-accent transition-colors font-sans text-sm"
            >
              {characters.find((c) => c.id === nextId)?.name}
              <ChevronRight size={16} />
            </Link>
          ) : (
            <Link
              to="/evidence"
              className="flex items-center gap-2 text-text-secondary hover:text-accent transition-colors font-sans text-sm"
            >
              蒐證區域
              <ChevronRight size={16} />
            </Link>
          )}
        </div>
      </div>
    </Layout>
    </PageWrapper>
  );
}
