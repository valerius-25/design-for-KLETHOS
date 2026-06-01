import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const eras = [
  {
    decade: '1960s',
    title: 'The Golden Age',
    image: 'https://images.unsplash.com/photo-1484687742385-1249620c2687?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    description: 'Jaguar E-Type, Ferrari 250 GTO, Aston Martin DB5'
  },
  {
    decade: '1970s',
    title: 'Raw Power',
    image: 'https://images.unsplash.com/photo-1520665680252-610662b7377a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    description: 'Lamborghini Countach, Porsche 930, BMW 3.0 CSL'
  },
  {
    decade: '1980s',
    title: 'Turbo Era',
    image: 'https://images.unsplash.com/photo-1691488607965-61ae154c1ab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    description: 'Ferrari F40, Porsche 959, Audi Quattro'
  },
  {
    decade: '1990s',
    title: 'Modern Classics',
    image: 'https://images.unsplash.com/photo-1597858520171-563a8e8b9925?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    description: 'McLaren F1, Honda NSX, Dodge Viper'
  }
];

export function ErasSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-32 px-8 bg-[#0a0a0a]">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-20">
          <p className="text-[#d4af37] tracking-[0.3em] text-sm mb-4" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, letterSpacing: '0.3em' }}>
            EXPLORE BY ERA
          </p>
          <h3 className="text-5xl text-white mb-4" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}>
            Four Decades of Excellence
          </h3>
          <p className="text-[#9ca3af] max-w-2xl mx-auto" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
            Journey through the evolution of automotive artistry
          </p>
        </div>

        <div className="flex gap-4 h-[500px]">
          {eras.map((era, index) => (
            <div
              key={era.decade}
              className="relative overflow-hidden cursor-pointer transition-all duration-700 ease-out"
              style={{
                flex: hoveredIndex === index ? '2' : '1',
                filter: hoveredIndex !== null && hoveredIndex !== index ? 'brightness(0.4)' : 'brightness(1)'
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <ImageWithFallback
                src={era.image}
                alt={era.decade}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                <h4
                  className="text-white mb-2 transition-all duration-500"
                  style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontWeight: 700,
                    fontSize: hoveredIndex === index ? '4rem' : '3rem',
                    letterSpacing: '0.05em'
                  }}
                >
                  {era.decade}
                </h4>

                <div
                  className="transition-all duration-500 overflow-hidden"
                  style={{
                    maxHeight: hoveredIndex === index ? '200px' : '0px',
                    opacity: hoveredIndex === index ? 1 : 0
                  }}
                >
                  <p className="text-[#d4af37] text-xl mb-3" style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontWeight: 300 }}>
                    {era.title}
                  </p>
                  <p className="text-white/80 text-sm" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
                    {era.description}
                  </p>
                </div>
              </div>

              {hoveredIndex === index && (
                <div className="absolute inset-0 border-2 border-[#d4af37] pointer-events-none" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
