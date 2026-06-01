import { ImageWithFallback } from './figma/ImageWithFallback';

export function EditorialSection() {
  return (
    <section className="py-32 px-8 bg-black">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-[#d4af37]/20 to-transparent blur-2xl" />
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1539873907177-b024bb8c7523?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
              alt="Mercedes-Benz 300SL Gullwing"
              className="relative w-full h-[600px] object-cover"
            />
            <div className="absolute top-8 right-8 bg-black/80 backdrop-blur-sm px-6 py-3 border border-[#d4af37]/30">
              <p className="text-[#d4af37] text-sm tracking-[0.2em]" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, letterSpacing: '0.2em' }}>
                1954-1957
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <p className="text-[#d4af37] tracking-[0.3em] text-sm mb-4" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, letterSpacing: '0.3em' }}>
                FEATURED LEGEND
              </p>
              <h3 className="text-6xl text-white mb-6" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, letterSpacing: '0.02em' }}>
                Mercedes-Benz
              </h3>
              <h4 className="text-5xl text-white mb-6" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 700, letterSpacing: '0.1em' }}>
                300SL GULLWING
              </h4>
              <p className="text-[#9ca3af] text-sm tracking-[0.15em] mb-8" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, letterSpacing: '0.15em' }}>
                "1954–1957"
              </p>
            </div>

            <div className="space-y-6 text-[#b5b5b5] leading-relaxed" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }}>
              <p>
                The Mercedes-Benz 300SL "Gullwing" stands as one of the most iconic and
                revolutionary sports cars ever created. With its distinctive upward-opening
                doors and advanced fuel-injection system, it represented the pinnacle of
                1950s automotive engineering.
              </p>
              <p>
                Powered by a 3.0-liter inline-6 engine producing 215 horsepower, the 300SL
                could achieve a top speed of 260 km/h, making it the fastest production car
                of its era. Its lightweight tubular space frame and aerodynamic design were
                decades ahead of their time.
              </p>
              <p>
                Today, the Gullwing is not merely a collector's item but a testament to
                timeless design and engineering excellence. Each example represents a piece
                of automotive history, where form and function achieved perfect harmony.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[#2a2a2a]">
              <div>
                <p className="text-[#d4af37] text-xs tracking-[0.2em] mb-2" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, letterSpacing: '0.2em' }}>
                  TOP SPEED
                </p>
                <p className="text-white text-2xl" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 700 }}>
                  260 km/h
                </p>
              </div>
              <div>
                <p className="text-[#d4af37] text-xs tracking-[0.2em] mb-2" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, letterSpacing: '0.2em' }}>
                  HORSEPOWER
                </p>
                <p className="text-white text-2xl" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 700 }}>
                  215 PS
                </p>
              </div>
              <div>
                <p className="text-[#d4af37] text-xs tracking-[0.2em] mb-2" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, letterSpacing: '0.2em' }}>
                  ENGINE
                </p>
                <p className="text-white text-2xl" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 700 }}>
                  3.0L I6
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
