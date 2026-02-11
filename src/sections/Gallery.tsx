import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const galleryItems = [
  {
    image: '/images/gallery-1.jpg',
    title: '精密工艺',
    subtitle: '每一处细节，都经得起审视',
  },
  {
    image: '/images/gallery-2.jpg',
    title: '优雅收纳',
    subtitle: '专属保护盒，随身携带',
  },
  {
    image: '/images/gallery-3.jpg',
    title: '沉浸体验',
    subtitle: '专注当下，聆听内心',
  },
];

const Gallery = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);

    const slides = sliderRef.current?.querySelectorAll('.gallery-slide');
    if (!slides) return;

    const direction = index > currentIndex ? 1 : -1;

    // Animate out current slide
    gsap.to(slides[currentIndex], {
      x: -100 * direction + '%',
      opacity: 0,
      duration: 0.6,
      ease: 'expo.inOut',
    });

    // Animate in new slide
    gsap.fromTo(
      slides[index],
      { x: 100 * direction + '%', opacity: 0 },
      {
        x: '0%',
        opacity: 1,
        duration: 0.6,
        ease: 'expo.inOut',
        onComplete: () => {
          setIsAnimating(false);
        },
      }
    );

    setCurrentIndex(index);
  };

  const nextSlide = () => {
    const next = (currentIndex + 1) % galleryItems.length;
    goToSlide(next);
  };

  const prevSlide = () => {
    const prev =
      (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    goToSlide(prev);
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-[#f7f7f7] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-12 lg:mb-16">
          <div>
            <span className="text-xs font-medium tracking-[0.3em] text-neutral-500 uppercase mb-4 block">
              产品画廊
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-black"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              探索更多
            </h2>
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-3">
            <button
              onClick={prevSlide}
              disabled={isAnimating}
              className="w-12 h-12 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-black hover:border-black hover:text-white transition-all duration-300 disabled:opacity-50"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              disabled={isAnimating}
              className="w-12 h-12 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-black hover:border-black hover:text-white transition-all duration-300 disabled:opacity-50"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Gallery Slider */}
        <div
          ref={sliderRef}
          className="relative overflow-hidden rounded-2xl aspect-[16/9] lg:aspect-[21/9]"
        >
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className={`gallery-slide absolute inset-0 ${
                index === currentIndex ? 'z-10' : 'z-0 opacity-0'
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12">
                <h3
                  className="text-2xl lg:text-3xl font-semibold text-white mb-2"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  {item.title}
                </h3>
                <p className="text-white/70 text-sm lg:text-base">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Slide Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {galleryItems.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-1 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'w-8 bg-black'
                  : 'w-2 bg-neutral-300 hover:bg-neutral-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
