import { Instagram, Facebook, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black border-t border-[#2a2a2a] py-16 px-8">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-[#d4af37] to-[#8b7355] rounded-sm" />
              <h5 className="tracking-[0.2em] text-lg text-[#d4af37]" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, letterSpacing: '0.2em' }}>
                RETRO LEGENDS
              </h5>
            </div>
            <p className="text-[#9ca3af] text-sm leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
              Curating the finest collection of classic automobiles from 1960 to 1990.
            </p>
          </div>

          <div>
            <h6 className="text-white tracking-[0.2em] text-xs mb-6" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, letterSpacing: '0.2em' }}>
              EXPLORE
            </h6>
            <ul className="space-y-3">
              {['Collection', 'About Us', 'Gallery', 'Events'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[#9ca3af] hover:text-[#d4af37] transition-colors text-sm" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h6 className="text-white tracking-[0.2em] text-xs mb-6" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, letterSpacing: '0.2em' }}>
              RESOURCES
            </h6>
            <ul className="space-y-3">
              {['Contact', 'FAQ', 'Terms', 'Privacy'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[#9ca3af] hover:text-[#d4af37] transition-colors text-sm" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h6 className="text-white tracking-[0.2em] text-xs mb-6" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, letterSpacing: '0.2em' }}>
              FOLLOW US
            </h6>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 flex items-center justify-center border border-[#d4af37]/30 hover:border-[#d4af37] hover:bg-[#d4af37]/10 transition-all">
                <Instagram className="w-4 h-4 text-[#9ca3af]" />
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center border border-[#d4af37]/30 hover:border-[#d4af37] hover:bg-[#d4af37]/10 transition-all">
                <Facebook className="w-4 h-4 text-[#9ca3af]" />
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center border border-[#d4af37]/30 hover:border-[#d4af37] hover:bg-[#d4af37]/10 transition-all">
                <Twitter className="w-4 h-4 text-[#9ca3af]" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#2a2a2a] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#9ca3af] text-xs" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
            © 2026 Retro Legends. All rights reserved.
          </p>
          <p className="text-[#9ca3af] text-xs tracking-[0.2em]" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, letterSpacing: '0.2em' }}>
            CRAFTED WITH PASSION
          </p>
        </div>
      </div>
    </footer>
  );
}
