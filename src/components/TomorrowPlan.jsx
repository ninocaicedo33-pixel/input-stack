import { useApp } from '../context/AppContext.jsx';

const TEMPLATE = '1. \n2. \n3. \n\nNon-negotiable commitment:';

export default function TomorrowPlan({ dateStr, value, mi9Checked }) {
  const { updateDayField } = useApp();

  return (
    <div className="mt-7">
      <div className="flex items-center gap-3 mb-3">
        <span
          className="text-[10px] font-semibold tracking-[0.22em] uppercase"
          style={{ color: 'rgba(212,175,55,0.8)' }}
        >
          Plan Tomorrow
        </span>
        {mi9Checked && (
          <span
            className="text-[9px] font-medium"
            style={{ color: 'rgba(212,175,55,0.4)' }}
          >
            ✓ mi9 auto-checked
          </span>
        )}
      </div>
      <div
        className="rounded-xl p-1.5"
        style={{
          background: 'rgba(212,175,55,0.03)',
          border: '1px solid rgba(212,175,55,0.2)',
          boxShadow: 'inset 0 1px 0 rgba(212,175,55,0.06)',
        }}
      >
        <textarea
          value={value}
          onChange={e => updateDayField(dateStr, 'tomorrow_plan', e.target.value)}
          rows={6}
          className="gold-textarea w-full rounded-lg leading-relaxed resize-none p-3.5 placeholder-cream/20 whitespace-pre-wrap"
          style={{ color: '#f5ecd6', fontSize: '16px' }}
          placeholder={TEMPLATE}
        />
      </div>
    </div>
  );
}
