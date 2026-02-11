import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const specs = [
  { label: '驱动单元', value: '40mm', detail: '定制动圈驱动' },
  { label: '阻抗', value: '32Ω', detail: '低阻抗易驱动' },
  { label: '频率响应', value: '20Hz - 40kHz', detail: '宽广频响范围' },
  { label: '蓝牙版本', value: '5.3', detail: '低延迟高稳定' },
  { label: '编解码支持', value: 'LDAC / AAC / SBC', detail: '高清音频传输' },
  { label: '重量', value: '254g', detail: '轻盈佩戴' },
];

const Specs = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image scale in
      gsap.fromTo(
        imageRef.current,
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // List items staggered slide in
      const listItems = listRef.current?.querySelectorAll('.spec-item');
      if (listItems) {
        gsap.fromTo(
          listItems,
          { x: 50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'expo.out',
            stagger: 0.1,
            scrollTrigger: {
              trigger: listRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Floating animation for image
      gsap.to(imageRef.current, {
        y: -10,
        duration: 4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-[#f7f7f7] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-24">
          <span className="text-xs font-medium tracking-[0.3em] text-neutral-500 uppercase mb-4 block">
            技术规格
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-black"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            参数，见证实力
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Product Image */}
          <div ref={imageRef} className="relative flex justify-center">
            <div className="relative w-full max-w-md aspect-square">
              <img
                src="/images/specs-headphone.png"
                alt="AURA Pro 技术规格"
                className="w-full h-full object-contain"
              />
              {/* Glow effect */}
              <div
                className={`absolute inset-0 rounded-full bg-black/5 blur-3xl transition-opacity duration-500 ${
                  activeIndex !== null ? 'opacity-100' : 'opacity-50'
                }`}
              />
            </div>
          </div>

          {/* Specs List */}
          <div ref={listRef} className="space-y-4">
            {specs.map((spec, index) => (
              <div
                key={index}
                className={`spec-item group p-5 rounded-xl border transition-all duration-300 cursor-pointer ${
                  activeIndex === index
                    ? 'bg-black border-black'
                    : 'bg-white border-neutral-200 hover:border-neutral-300'
                }`}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span
                      className={`text-sm font-medium transition-colors duration-300 ${
                        activeIndex === index
                          ? 'text-neutral-400'
                          : 'text-neutral-500'
                      }`}
                    >
                      {spec.label}
                    </span>
                    <span
                      className={`text-xs transition-colors duration-300 ${
                        activeIndex === index
                          ? 'text-neutral-500'
                          : 'text-neutral-400'
                      }`}
                    >
                      {spec.detail}
                    </span>
                  </div>
                  <span
                    className={`text-lg font-semibold transition-colors duration-300 ${
                      activeIndex === index
                        ? 'text-white'
                        : 'text-black'
                    }`}
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    {spec.value}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Specs;
