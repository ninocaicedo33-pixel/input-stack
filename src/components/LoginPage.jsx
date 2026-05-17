import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext.jsx';

export default function LoginPage() {
  const { signIn, isConfigured } = useApp();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setError('');
    try {
      const { error: err } = await signIn(email.trim());
      if (err) throw err;
      setSent(true);
    } catch (err) {
      setError(err.message || 'Failed to send link.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Deep ambient glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '20%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '400px',
          background: 'radial-gradient(ellipse, rgba(212,175,55,0.09) 0%, rgba(212,175,55,0.02) 50%, transparent 70%)',
          borderRadius: '50%',
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '300px',
          height: '200px',
          background: 'radial-gradient(ellipse, rgba(212,175,55,0.04) 0%, transparent 70%)',
          borderRadius: '50%',
        }}
      />

      <motion.div
        className="w-full max-w-sm relative z-10"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Logo / Title */}
        <div className="text-center mb-16">
          <motion.h1
            className="font-serif italic mb-3 leading-none"
            style={{
              fontSize: '5.5rem',
              background: 'linear-gradient(135deg, #b8941e 0%, #d4af37 20%, #f4cf57 45%, #ffe082 55%, #f4cf57 70%, #d4af37 85%, #b8941e 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: 'none',
              filter: 'drop-shadow(0 0 24px rgba(212,175,55,0.25))',
            }}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Input Stack
          </motion.h1>
          <motion.p
            className="text-[10px] tracking-[0.36em] uppercase font-medium"
            style={{ color: 'rgba(212,175,55,0.5)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Your Daily Operating System
          </motion.p>
        </div>

        {!isConfigured ? (
          <div
            className="rounded-2xl p-5 text-center"
            style={{
              background: 'rgba(100, 50, 0, 0.1)',
              border: '1px solid rgba(212, 175, 55, 0.18)',
              boxShadow: 'inset 0 1px 0 rgba(212,175,55,0.06)',
            }}
          >
            <p className="text-amber-400 text-sm mb-2 font-medium">Setup Required</p>
            <p className="text-cream/50 text-xs leading-relaxed">
              Create a <code className="text-gold">.env</code> file with your Supabase credentials.<br />
              See <code className="text-gold">README.md</code> for full instructions.
            </p>
          </div>
        ) : sent ? (
          <motion.div
            className="text-center py-10"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <div className="text-5xl mb-5">✉️</div>
            <p className="text-cream text-lg font-medium mb-2">Check your inbox</p>
            <p className="text-cream/40 text-sm">
              Magic link sent to{' '}
              <span style={{ color: '#f4cf57' }}>{email}</span>
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="gold-input w-full rounded-xl px-5 py-4 text-cream placeholder-cream/20"
              style={{ fontSize: '16px', color: '#f5ecd6' }}
              required
              autoFocus
            />
            {error && <p className="text-red-400 text-sm text-center">{error}</p>}
            <motion.button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl font-semibold disabled:opacity-50 relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #b8941e 0%, #d4af37 25%, #f4cf57 55%, #d4af37 80%, #b8941e 100%)',
                backgroundSize: '200% auto',
                color: '#050505',
                fontSize: '16px',
                boxShadow: '0 0 28px rgba(212,175,55,0.4), 0 4px 20px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.3)',
              }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? 'Sending…' : 'Send Magic Link'}
            </motion.button>
          </form>
        )}

        <p className="text-center text-xs mt-10 font-serif italic" style={{ color: 'rgba(212,175,55,0.3)' }}>
          God directs the path. You walk it.
        </p>
      </motion.div>
    </div>
  );
}
