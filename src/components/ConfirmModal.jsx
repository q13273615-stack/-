import { AlertTriangle } from 'lucide-react';

export default function ConfirmModal({ onConfirm, onCancel }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{ background: 'rgba(10,8,5,0.85)', backdropFilter: 'blur(4px)' }}
    >
      <div className="bg-bg-card border border-border rounded-2xl p-8 max-w-sm w-full shadow-2xl fade-in">
        {/* Icon */}
        <div className="w-14 h-14 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center mx-auto mb-5">
          <AlertTriangle size={26} className="text-accent" />
        </div>

        {/* Text */}
        <h2 className="font-serif text-xl font-semibold text-text-primary text-center mb-3">
          確定要揭露真相嗎？
        </h2>
        <p className="text-text-secondary font-sans text-sm text-center leading-relaxed mb-7">
          揭露後將顯示真兇身份與完整案情。<br />
          請確保所有玩家已完成投票。
        </p>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-3 rounded-xl border border-border text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-all font-sans text-sm"
          >
            再等等
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-3 rounded-xl bg-accent text-bg-primary font-semibold hover:bg-accent-light transition-all font-sans text-sm"
          >
            確認揭露
          </button>
        </div>
      </div>
    </div>
  );
}
