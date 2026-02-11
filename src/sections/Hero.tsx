import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const productRef = useRef<HTMLImageElement>(null);
  const patternRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial states
      gsap.set(productRef.current, { opacity: 0, rotateX: 90, y: -100 });
      gsap.set(titleRef.current, { opacity: 0, y: 50 });
      gsap.set(subtitleRef.current, { opacity: 0, y: 30 });
      gsap.set(ctaRef.current, { opacity: 0, scale: 0 });
      gsap.set(patternRef.current, { opacity: 0, scale: 1.5, rotation: 90 });

      // Animation timeline
      const tl = gsap.timeline({ delay: 0.3 });

      tl.to(patternRef.current, {
        opacity: 0.15,
        scale: 1,
        rotation: 0,
        duration: 1.8,
        ease: 'expo.out',
      })
        .to(
          productRef.current,
          {
            opacity: 1,
            rotateX: 0,
            y: 0,
            duration: 1.5,
            ease: 'expo.out',
          },
          '-=1.4'
        )
        .to(
          titleRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'expo.out',
          },
          '-=1'
        )
        .to(
          subtitleRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'expo.out',
          },
          '-=0.6'
        )
        .to(
          ctaRef.current,
          {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: 'back.out(1.7)',
          },
          '-=0.4'
        );

      // Floating animation for product
      gsap.to(productRef.current, {
        y: -10,
        duration: 3,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Mouse move effect for 3D tilt
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!productRef.current || !containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const rotateY = ((e.clientX - centerX) / rect.width) * 10;
      const rotateX = ((centerY - e.clientY) / rect.height) * 10;

      gsap.to(productRef.current, {
        rotateY,
        rotateX,
        duration: 0.5,
        ease: 'power2.out',
      });
    };

    const handleMouseLeave = () => {
      if (!productRef.current) return;
      gsap.to(productRef.current, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.8,
        ease: 'expo.out',
      });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#f7f7f7]"
    >
      {/* Background Pattern */}
      <div
        ref={patternRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <img
          src="/images/hero-pattern.jpg"
          alt=""
          className="w-[120%] h-[120%] object-cover animate-rotate-slow opacity-15"
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <h1
              ref={titleRef}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold tracking-tight text-black mb-6"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              聆听。<br />
              <span className="text-neutral-500">感受。</span><br />
              生活。
            </h1>
            <p
              ref={subtitleRef}
              className="text-lg sm:text-xl text-neutral-600 max-w-md mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              体验前所未有的声音。纯净、清晰、沉浸。AURA Pro
              为追求极致的你而生。
            </p>
            <button
              ref={ctaRef}
              className="magnetic-btn group inline-flex items-center gap-3 px-8 py-4 bg-black text-white text-sm font-medium tracking-wide rounded-full hover:bg-neutral-800 transition-colors duration-300"
            >
              立即购买
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Product Image */}
          <div className="order-1 lg:order-2 flex justify-center perspective-1000">
            <img
              ref={productRef}
              src="/images/hero-headphone.png"
              alt="AURA Pro Headphones"
              className="w-full max-w-md lg:max-w-lg xl:max-w-xl h-auto preserve-3d drop-shadow-2xl"
            />
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#f7f7f7] to-transparent pointer-events-none" />
    </section>
  );
};

export default Hero;
