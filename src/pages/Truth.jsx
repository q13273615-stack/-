import { useState } from 'react';
import Layout from '../components/Layout';
import PageWrapper from '../components/PageWrapper';
import ConfirmModal from '../components/ConfirmModal';
import { truth, characters } from '../data/script';
import { Eye, EyeOff, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Truth() {
  const [showModal, setShowModal] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const handleReveal = () => {
    setRevealed(true);
    setShowModal(false);
    toast.success('真相已揭露——兇手身份確認');
  };

  return (
    <PageWrapper>
    <Layout>
      <div className="max-w-2xl">
        {/* Page header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-accent text-xs font-sans uppercase tracking-widest mb-3">
            <Eye size={14} />
            章節 09
          </div>
          <h1 className="font-serif text-4xl font-bold text-text-primary mb-3">真相揭露</h1>
          <div className="h-px w-16 bg-accent/50" />
        </div>

        {!revealed ? (
          /* Locked state */
          <div className="chapter-card text-center py-16">
            <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center mx-auto mb-6">
              <EyeOff size={28} className="text-accent/60" />
            </div>
            <h2 className="font-serif text-2xl font-semibold text-text-primary mb-3">真相尚未揭曉</h2>
            <p className="text-text-secondary font-sans text-sm max-w-sm mx-auto mb-8 leading-relaxed">
              請確保所有玩家已完成討論並投票完畢，再點擊下方按鈕揭露本案的完整真相。
            </p>
            <div className="flex items-center justify-center gap-2 text-text-muted text-xs font-sans mb-8">
              <AlertTriangle size={12} />
              此操作將揭露完整劇情，包含真兇身份
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="btn-primary inline-flex items-center gap-2"
            >
              <Eye size={16} />
              揭露真相
            </button>
          </div>
        ) : (
          /* Revealed state */
          <div className="fade-in">
            {/* Killer reveal */}
            <div className="chapter-card mb-6 border-accent/40 bg-accent/5">
              <p className="text-text-muted text-xs font-sans uppercase tracking-widest mb-2">真兇</p>
              <h2 className="font-serif text-3xl font-bold text-accent mb-1">{truth.killer}</h2>
              <p className="text-text-secondary text-sm font-sans">
                {characters.find((c) => c.name === truth.killer)?.role}
              </p>
            </div>

            {/* Summary */}
            <section className="chapter-card mb-6">
              <h2 className="section-title">完整案情</h2>
              <div className="prose prose-mystery prose-sm font-sans whitespace-pre-line">
                {truth.summary}
              </div>
            </section>

            {/* Epilogue */}
            <section className="chapter-card">
              <h2 className="section-title">各角色後記</h2>
              <div className="flex flex-col gap-5">
                {characters.map((char) => (
                  <div key={char.id} className="flex gap-4">
                    <div
                      className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center font-serif text-lg font-bold"
                      style={{ backgroundColor: char.color + '33', border: `2px solid ${char.color}55` }}
                    >
                      <span style={{ color: char.color }}>{char.avatar}</span>
                    </div>
                    <div>
                      <p className="font-serif font-semibold text-text-primary mb-1">{char.name}</p>
                      <p className="text-text-secondary font-sans text-sm leading-relaxed">
                        {truth.epilogue[char.id]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {showModal && (
          <ConfirmModal
            onConfirm={handleReveal}
            onCancel={() => setShowModal(false)}
          />
        )}
      </div>
    </Layout>
    </PageWrapper>
  );
}
