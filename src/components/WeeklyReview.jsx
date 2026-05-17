import { useApp } from '../context/AppContext.jsx';
import { getWeekStart } from '../lib/dateUtils.js';

const QUESTIONS = [
  { key: 'q1', label: 'Which pillar did I neglect most this week?' },
  { key: 'q2', label: 'What is the one input I am consistently missing?' },
  { key: 'q3', label: 'What does next week look like if I fix that one thing?' },
];

export default function WeeklyReview({ dateStr }) {
  const { reviews, updateReview } = useApp();
  const weekStart = getWeekStart(dateStr);
  const review = reviews[weekStart] || { q1: '', q2: '', q3: '' };

  return (
    <div
      className="mt-7 rounded-2xl p-6"
      style={{
        background: '#0a0a0a',
        border: '1px solid rgba(212,175,55,0.18)',
        boxShadow: 'inset 0 1px 0 rgba(212,175,55,0.07), 0 4px 24px rgba(0,0,0,0.6)',
      }}
    >
      <h3 className="font-serif text-xl mb-6" style={{ color: 'rgba(212,175,55,0.95)' }}>
        Weekly Review
      </h3>
      <div className="space-y-6">
        {QUESTIONS.map((q, idx) => (
          <div key={q.key}>
            <p className="mb-2.5 leading-relaxed" style={{ color: 'rgba(245,236,214,0.5)', fontSize: '14px' }}>
              <span className="mr-1.5" style={{ color: 'rgba(212,175,55,0.65)' }}>{idx + 1}.</span>
              {q.label}
            </p>
            <textarea
              value={review[q.key]}
              onChange={e => updateReview(weekStart, q.key, e.target.value)}
              rows={3}
              className="gold-textarea w-full rounded-xl px-4 py-3.5 resize-none"
              style={{ color: '#f5ecd6', fontSize: '16px' }}
              placeholder="Write your answer…"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
