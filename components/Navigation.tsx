'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Home } from 'lucide-react';

export default function Navigation() {
  const pathname = usePathname();
  const today = new Date();
  const dayName = today.toLocaleDateString('en-US', { weekday: 'long' });
  const dateStr = today.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <nav
      className="sticky top-0 z-50 w-full border-b"
      style={{
        backgroundColor: 'rgba(250, 247, 242, 0.92)',
        backdropFilter: 'blur(12px)',
        borderColor: '#EDE4D4',
      }}
    >
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl">🍵</span>
          <div>
            <span
              className="font-display font-bold text-lg leading-tight block"
              style={{ color: '#2F2F2F' }}
            >
              Daily Brew &amp; Bake
            </span>
            <span className="text-xs" style={{ color: '#A8B8A2' }}>
              your cozy productivity journal
            </span>
          </div>
        </Link>

        <div className="hidden md:flex flex-col items-end">
          <span className="text-sm font-semibold" style={{ color: '#2F2F2F' }}>
            {dayName}
          </span>
          <span className="text-xs" style={{ color: '#A8B8A2' }}>
            {dateStr}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <NavLink href="/" active={pathname === '/'}>
            <Home size={16} />
            <span className="hidden sm:inline">Home</span>
          </NavLink>
          <NavLink href="/dashboard" active={pathname === '/dashboard'}>
            <BookOpen size={16} />
            <span className="hidden sm:inline">Journal</span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all"
      style={{
        backgroundColor: active ? '#3D9E22' : 'transparent',
        color: active ? 'white' : '#7A6A58',
      }}
    >
      {children}
    </Link>
  );
}
