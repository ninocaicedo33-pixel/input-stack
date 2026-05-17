import { createPortal } from 'react-dom';
import { useApp } from '../context/AppContext.jsx';

export default function XPFloatLayer() {
  const { xpFloats } = useApp();

  return createPortal(
    <>
      {xpFloats.map(f => (
        <div
          key={f.id}
          className="fixed pointer-events-none z-[99999] font-bold text-base animate-float-up select-none font-serif italic"
          style={{
            left: f.x - 22,
            top: f.y - 26,
            color: '#f4cf57',
            textShadow: '0 0 10px rgba(212,175,55,0.9), 0 0 20px rgba(212,175,55,0.5), 0 0 40px rgba(212,175,55,0.2)',
            letterSpacing: '0.03em',
          }}
        >
          +{f.xp} XP
        </div>
      ))}
    </>,
    document.body
  );
}
