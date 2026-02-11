import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Headphones, Waves, Bluetooth } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Headphones,
    title: '舒适佩戴',
    description: '符合人体工学设计，记忆海绵耳罩轻柔贴合，长时间佩戴依然舒适如初。',
  },
  {
    icon: Waves,
    title: '高清音质',
    description: '40mm 定制驱动单元，呈现宽广音场与细腻层次，还原每一个音符的本真。',
  },
  {
    icon: Bluetooth,
    title: '无线自由',
    description: '蓝牙 5.3 技术，稳定连接低延迟，支持多设备无缝切换。',
  },
];

const Features = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered card entrance animation
      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        gsap.fromTo(
          card,
          { rotateY: 90, opacity: 0 },
          {
            rotateY: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'expo.out',
            delay: index * 0.1,
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((centerY - y) / centerY) * 10;
    const rotateY = ((x - centerX) / centerX) * 10;

    gsap.to(card, {
      rotateX,
      rotateY,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = (index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;

    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: 'expo.out',
    });
    setHoveredIndex(null);
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-[#f7f7f7] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-24">
          <span className="text-xs font-medium tracking-[0.3em] text-neutral-500 uppercase mb-4 block">
            核心特性
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-black"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            为聆听而设计
          </h2>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 perspective-1000">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                ref={(el) => { cardsRef.current[index] = el; }}
                onMouseMove={(e) => handleMouseMove(e, index)}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => handleMouseLeave(index)}
                className="group relative bg-white rounded-2xl p-8 lg:p-10 preserve-3d cursor-pointer shadow-sm hover:shadow-xl transition-shadow duration-500"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl bg-neutral-100 flex items-center justify-center mb-6 transition-all duration-500 ${
                    hoveredIndex === index ? 'bg-black' : ''
                  }`}
                >
                  <Icon
                    className={`w-6 h-6 transition-all duration-500 ${
                      hoveredIndex === index
                        ? 'text-white rotate-[360deg]'
                        : 'text-black'
                    }`}
                    style={{
                      transition: 'color 0.3s ease, transform 0.6s ease',
                    }}
                  />
                </div>

                {/* Content */}
                <h3 className="text-xl font-medium text-black mb-3">
                  {feature.title}
                </h3>
                <p className="text-neutral-600 text-sm leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover indicator */}
                <div
                  className={`absolute bottom-0 left-0 h-1 bg-black rounded-b-2xl transition-all duration-500 ${
                    hoveredIndex === index ? 'w-full' : 'w-0'
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
