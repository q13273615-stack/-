import Layout from '../components/Layout';
import PageWrapper from '../components/PageWrapper';
import { discussion } from '../data/script';
import { MessageSquare, Lightbulb } from 'lucide-react';

export default function Discussion() {
  return (
    <PageWrapper>
    <Layout>
      <div className="max-w-2xl">
        {/* Page header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-accent text-xs font-sans uppercase tracking-widest mb-3">
            <MessageSquare size={14} />
            章節 08
          </div>
          <h1 className="font-serif text-4xl font-bold text-text-primary mb-3">討論與指控</h1>
          <div className="h-px w-16 bg-accent/50" />
        </div>

        {/* Rules */}
        <section className="chapter-card mb-6">
          <h2 className="section-title">討論流程</h2>
          <ol className="flex flex-col gap-4">
            {discussion.rules.map((rule, i) => (
              <li key={i} className="flex gap-4">
                <span className="shrink-0 w-7 h-7 rounded-full bg-accent/20 text-accent text-xs font-mono font-bold flex items-center justify-center mt-0.5">
                  {i + 1}
                </span>
                <p className="text-text-primary font-sans text-sm leading-relaxed pt-1">{rule}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Tips */}
        <section className="chapter-card">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb size={16} className="text-accent" />
            <h2 className="section-title mb-0 border-0 pb-0">推理提示</h2>
          </div>
          <ul className="flex flex-col gap-3">
            {discussion.tips.map((tip, i) => (
              <li key={i} className="flex gap-3">
                <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-accent/60 mt-2" />
                <p className="text-text-primary font-sans text-sm leading-relaxed">{tip}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Vote reminder */}
        <div className="mt-6 border border-accent/30 bg-accent/5 rounded-2xl p-5">
          <p className="text-accent font-serif font-semibold mb-2">最終投票</p>
          <p className="text-text-secondary font-sans text-sm leading-relaxed">
            討論結束後，每位玩家在紙條上寫下自己認為的真兇姓名。
            主持人統計票數，票數最高者被正式指控，接著進入真相揭露。
          </p>
        </div>
      </div>
    </Layout>
    </PageWrapper>
  );
}
