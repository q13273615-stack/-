import Layout from '../components/Layout';
import PageWrapper from '../components/PageWrapper';
import { evidence } from '../data/script';
import { Search, MapPin, Lightbulb } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function Evidence() {
  const [revealed, setRevealed] = useState({});

  const toggle = (id) => {
    const next = !revealed[id];
    setRevealed((prev) => ({ ...prev, [id]: next }));
    if (next) {
      const item = evidence.find((e) => e.id === id);
      toast('線索提示：' + item?.name, { icon: '🔍' });
    }
  };

  return (
    <PageWrapper>
    <Layout>
      <div className="max-w-3xl">
        {/* Page header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-accent text-xs font-sans uppercase tracking-widest mb-3">
            <Search size={14} />
            章節 07
          </div>
          <h1 className="font-serif text-4xl font-bold text-text-primary mb-3">蒐證區域</h1>
          <div className="h-px w-16 bg-accent/50 mb-4" />
          <p className="text-text-secondary font-sans text-sm">
            以下為本案相關物證與調查資料。點擊「線索提示」可展開分析。
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {evidence.map((item, i) => (
            <div key={item.id} className="chapter-card flex flex-col gap-3">
              {/* Header */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-text-muted text-xs font-mono">E{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="font-serif text-base font-semibold text-text-primary mt-0.5">{item.name}</h3>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-1.5 text-text-muted text-xs font-sans">
                <MapPin size={11} />
                {item.location}
              </div>

              {/* Description */}
              <p className="text-text-secondary text-sm font-sans leading-relaxed">{item.description}</p>

              {/* Clue toggle */}
              <button
                onClick={() => toggle(item.id)}
                className="flex items-center gap-1.5 text-xs text-accent/70 hover:text-accent transition-colors font-sans mt-auto pt-2 border-t border-border/60"
              >
                <Lightbulb size={12} />
                {revealed[item.id] ? '收起線索提示' : '展開線索提示'}
              </button>

              {revealed[item.id] && (
                <div className="bg-accent/8 border border-accent/20 rounded-xl p-3 text-sm text-accent/90 font-sans leading-relaxed">
                  {item.clue}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Layout>
    </PageWrapper>
  );
}
