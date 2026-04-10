import Layout from '../components/Layout';
import PageWrapper from '../components/PageWrapper';
import { manual } from '../data/script';
import { BookOpen, Clock, Shield } from 'lucide-react';

export default function Manual() {
  return (
    <PageWrapper>
    <Layout>
      <div className="max-w-2xl">
        {/* Page header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-accent text-xs font-sans uppercase tracking-widest mb-3">
            <BookOpen size={14} />
            章節 01
          </div>
          <h1 className="font-serif text-4xl font-bold text-text-primary mb-3">說明書</h1>
          <div className="h-px w-16 bg-accent/50" />
        </div>

        {/* Background */}
        <section className="chapter-card mb-6">
          <h2 className="section-title">故事背景</h2>
          <div className="prose prose-mystery font-sans">
            {manual.background.split('\n\n').map((para, i) => (
              <p key={i} className={i === 0 ? 'text-accent font-serif text-lg' : ''}>
                {para}
              </p>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="chapter-card mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock size={16} className="text-accent" />
            <h2 className="section-title mb-0 border-0 pb-0">事件時間軸</h2>
          </div>
          <div className="relative">
            <div className="absolute left-16 top-0 bottom-0 w-px bg-border" />
            <div className="flex flex-col gap-0">
              {manual.timeline.map((item, i) => (
                <div key={i} className="flex gap-6 py-3 relative">
                  <span className="w-16 shrink-0 text-accent font-mono text-sm font-semibold text-right">
                    {item.time}
                  </span>
                  <div className="relative flex-1 pl-6">
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-accent/60 -translate-x-[4.5px]" />
                    <p className="text-text-primary font-sans text-sm">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Rules */}
        <section className="chapter-card">
          <div className="flex items-center gap-2 mb-4">
            <Shield size={16} className="text-accent" />
            <h2 className="section-title mb-0 border-0 pb-0">遊戲規則</h2>
          </div>
          <ol className="flex flex-col gap-3">
            {manual.rules.map((rule, i) => (
              <li key={i} className="flex gap-4">
                <span className="shrink-0 w-6 h-6 rounded-full bg-accent/20 text-accent text-xs font-mono font-semibold flex items-center justify-center mt-0.5">
                  {i + 1}
                </span>
                <p className="text-text-primary font-sans text-sm leading-relaxed">{rule}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </Layout>
    </PageWrapper>
  );
}
