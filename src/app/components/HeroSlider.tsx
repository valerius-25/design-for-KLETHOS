import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const slides = [
  {
    url: 'https://images.unsplash.com/photo-1601465621041-643db9cc051d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
    title: 'Porsche 911 Turbo',
    year: '1987',
    description: 'The Icon of Performance'
  },
  {
    url: 'https://images.unsplash.com/photo-1691488607965-61ae154c1ab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
    title: 'Ferrari F40',
    year: '1987-1992',
    description: 'The Last of the Legends'
  },
  {
    url: 'https://images.unsplash.com/photo-1539873907177-b024bb8c7523?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
    title: 'Mercedes-Benz 300SL',
    year: '1954-1957',
    description: 'Gullwing Excellence'
  },
  {
    url: 'https://images.unsplash.com/photo-1484687742385-1249620c2687?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
    title: 'Jaguar E-Type',
    year: '1961-1975',
    description: 'British Elegance'
  }
];

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <ImageWithFallback
            src={slide.url}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        </div>
      ))}

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
        <div className="max-w-4xl">
          <p className="text-[#d4af37] tracking-[0.3em] text-sm mb-4" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, letterSpacing: '0.3em' }}>
            {slides[currentSlide].year}
          </p>
          <h2 className="text-7xl mb-6 text-white" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, letterSpacing: '0.02em' }}>
            Timeless Icons
          </h2>
          <p className="text-3xl mb-4 text-white/90" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300, fontStyle: 'italic' }}>
            1960–1990
          </p>
          <p className="text-lg text-[#9ca3af] mb-10 max-w-2xl mx-auto leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
            A curated collection of automotive masterpieces that defined an era.
            Each vehicle represents the pinnacle of design, engineering, and passion.
          </p>
          <button className="px-10 py-4 bg-[#d4af37] text-black tracking-[0.15em] text-sm hover:bg-[#c5a028] transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500, letterSpacing: '0.15em' }}>
            EXPLORE COLLECTION
          </button>
        </div>
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-8 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-black/50 hover:bg-black/80 border border-[#d4af37]/30 backdrop-blur-sm transition-all"
      >
        <ChevronLeft className="w-6 h-6 text-[#d4af37]" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-8 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-black/50 hover:bg-black/80 border border-[#d4af37]/30 backdrop-blur-sm transition-all"
      >
        <ChevronRight className="w-6 h-6 text-[#d4af37]" />
      </button>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentSlide ? 'bg-[#d4af37] w-8' : 'bg-white/30'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
