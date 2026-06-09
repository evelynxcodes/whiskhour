import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

const features = [
  {
    icon: '🍵',
    title: 'Morning Matcha',
    description: 'Set your top 3 intentions to brew focus and clarity for the day ahead.',
    color: '#3D9E22',
    bg: '#E0EDD8',
  },
  {
    icon: '🥐',
    title: 'Evening Shio Pan',
    description: 'Log your mood and a gratitude note to reflect warmly on your day.',
    color: '#D9A25F',
    bg: '#F7EEE0',
  },
  {
    icon: '✨',
    title: 'Daily Brew Quote',
    description: 'One thoughtful quote each day, rotating through a curated collection of 50+.',
    color: '#9AA8B4',
    bg: '#DDE3E8',
  },
  {
    icon: '📅',
    title: 'Mood Calendar',
    description: 'A monthly mood grid — see your emotional journey painted in soft color.',
    color: '#C4A882',
    bg: '#F0E8DA',
  },
];

const moods = [
  { emoji: '✨', label: 'Radiant', color: '#3D9E22' },
  { emoji: '🌿', label: 'Good', color: '#A8C89A' },
  { emoji: '☁️', label: 'Okay', color: '#C8B8A2' },
  { emoji: '🍵', label: 'Tired', color: '#B8A49A' },
  { emoji: '🌧️', label: 'Stressed', color: '#C4A882' },
  { emoji: '🌙', label: 'Sad', color: '#9AA8B4' },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: '#FAF7F2' }}>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute top-[-80px] right-[-100px] w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ backgroundColor: '#3D9E22' }}
        />
        <div
          className="absolute bottom-[-60px] left-[-80px] w-80 h-80 rounded-full opacity-15 blur-3xl pointer-events-none"
          style={{ backgroundColor: '#D9A25F' }}
        />

        <div className="relative max-w-5xl mx-auto px-6 pt-24 pb-20 text-center">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8"
            style={{ backgroundColor: '#E0EDD8', color: '#3D7030' }}
          >
            <Sparkles size={14} />
            Cozy Productivity Journal
          </div>

          <h1
            className="font-display text-5xl md:text-7xl font-bold mb-6 leading-tight"
            style={{ color: '#2F2F2F' }}
          >
            Daily Brew{' '}
            <span style={{ color: '#3D9E22' }}>&amp;</span>{' '}
            <span style={{ color: '#D9A25F' }}>Bake</span>
          </h1>

          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-4 leading-relaxed" style={{ color: '#7A6A58' }}>
            Brew your focus in the morning.
            <br />
            Bake in reflection at night.
          </p>
          <p className="text-base max-w-xl mx-auto mb-10" style={{ color: '#A8B8A2' }}>
            A gentle, matcha-inspired journal for tracking tasks, moods, and small daily wins —
            without the overwhelm.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-base transition-all hover:opacity-90 active:scale-95"
              style={{
                backgroundColor: '#3D9E22',
                color: 'white',
                boxShadow: '0 8px 30px rgba(61,158,34,0.40)',
              }}
            >
              Start Your Day
              <ArrowRight size={18} />
            </Link>
            <a
              href="#features"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-base transition-all hover:opacity-80"
              style={{ backgroundColor: 'white', color: '#7A6A58', border: '1.5px solid #EDE4D4' }}
            >
              Learn More
            </a>
          </div>

          <div className="flex justify-center gap-8 mt-16 text-4xl opacity-60 select-none">
            {['🍵', '🥐', '✨', '🌿', '🌸'].map((emoji, i) => (
              <span
                key={emoji}
                className="animate-bounce"
                style={{ animationDelay: `${i * 300}ms`, animationDuration: '3s' }}
              >
                {emoji}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4" style={{ color: '#2F2F2F' }}>
            Everything you need, nothing you don&apos;t
          </h2>
          <p className="text-base" style={{ color: '#A8B8A2' }}>
            Intentionally simple. Beautifully warm.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl p-6 transition-all hover:shadow-md"
              style={{ backgroundColor: f.bg, border: `1px solid ${f.color}40` }}
            >
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-display font-semibold text-lg mb-2" style={{ color: f.color }}>
                {f.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: '#7A6A58' }}>
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Mood showcase */}
      <section
        className="py-20"
        style={{ backgroundColor: 'white', borderTop: '1px solid #EDE4D4', borderBottom: '1px solid #EDE4D4' }}
      >
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold mb-3" style={{ color: '#2F2F2F' }}>
              Every feeling has a color
            </h2>
            <p className="text-sm" style={{ color: '#A8B8A2' }}>
              Your mood calendar paints a gentle picture of how you&apos;re doing.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {moods.map((m) => (
              <div
                key={m.label}
                className="flex flex-col items-center gap-2 px-6 py-4 rounded-2xl"
                style={{ backgroundColor: `${m.color}22`, border: `1px solid ${m.color}50` }}
              >
                <span className="text-2xl">{m.emoji}</span>
                <span className="text-xs font-semibold" style={{ color: m.color }}>
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Ritual */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4" style={{ color: '#2F2F2F' }}>
            The Daily Ritual
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { step: '1', emoji: '🍵', title: 'Morning Brew', desc: 'Set your top 3 tasks. Sip and focus.' },
            { step: '2', emoji: '📝', title: 'Throughout the Day', desc: 'Check off tasks. Small wins matter.' },
            { step: '3', emoji: '🥐', title: 'Evening Bake', desc: "Log your mood and one thing you're grateful for." },
          ].map((item) => (
            <div key={item.step} className="flex flex-col items-center gap-3">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold font-display"
                style={{ backgroundColor: '#EDE4D4', color: '#7A6A58' }}
              >
                {item.step}
              </div>
              <span className="text-3xl">{item.emoji}</span>
              <h3 className="font-display font-semibold text-lg" style={{ color: '#2F2F2F' }}>
                {item.title}
              </h3>
              <p className="text-sm" style={{ color: '#A8B8A2' }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center" style={{ backgroundColor: '#E0EDD8' }}>
        <div className="max-w-2xl mx-auto px-6">
          <p className="text-4xl mb-6">🌱</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4" style={{ color: '#2F2F2F' }}>
            Ready to brew your first day?
          </h2>
          <p className="mb-8 text-base" style={{ color: '#7A6A58' }}>
            No sign-up needed. Your journal lives in your browser, private and cozy.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-base transition-all hover:opacity-90 active:scale-95"
            style={{
              backgroundColor: '#3D9E22',
              color: 'white',
              boxShadow: '0 8px 30px rgba(61,158,34,0.35)',
            }}
          >
            Open My Journal
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-sm" style={{ borderTop: '1px solid #EDE4D4', color: '#C8B8A2' }}>
        <p>Made with 🍵 and 🥐 — Daily Brew &amp; Bake</p>
        <p className="mt-1 text-xs">Your data stays in your browser. Always.</p>
      </footer>
    </main>
  );
}
