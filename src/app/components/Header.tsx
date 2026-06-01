import { useState } from 'react';

export function Header() {
  const [activeNav, setActiveNav] = useState('');

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-[#2a2a2a]">
      <div className="max-w-[1400px] mx-auto px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-[#d4af37] to-[#8b7355] rounded-sm" />
          <h1 className="tracking-[0.2em] text-xl text-[#d4af37]" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, letterSpacing: '0.25em' }}>
            RETRO LEGENDS
          </h1>
        </div>

        <nav className="flex gap-10">
          {['Filter', 'Catalog', 'Favorites'].map((item) => (
            <button
              key={item}
              onClick={() => setActiveNav(item)}
              className={`tracking-[0.15em] text-sm transition-colors ${
                activeNav === item ? 'text-[#d4af37]' : 'text-[#9ca3af] hover:text-white'
              }`}
              style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, letterSpacing: '0.15em' }}
            >
              {item.toUpperCase()}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
