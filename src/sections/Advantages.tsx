import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Battery, Zap, VolumeX } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const advantages = [
  {
    icon: Battery,
    title: '持久续航',
    description: '单次充电可连续播放 40 小时，满足一周通勤所需。',
    stat: '40h',
    statLabel: '续航时间',
  },
  {
    icon: Zap,
    title: '快速充电',
    description: '充电 10 分钟，即可畅听 5 小时。告别电量焦虑。',
    stat: '10min',
    statLabel: '快充时间',
  },
  {
    icon: VolumeX,
    title: '主动降噪',
    description: '智能降噪技术，隔绝外界喧嚣，沉浸于纯粹音乐世界。',
    stat: '-35dB',
    statLabel: '降噪深度',
  },
];

const Advantages = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background text fade in
      gsap.fromTo(
        bgTextRef.current,
        { opacity: 0 },
        {
          opacity: 0.03,
          duration: 2,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Background text horizontal scroll
      gsap.to(bgTextRef.current, {
        x: '-50%',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Cards staggered entrance
      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        gsap.fromTo(
          card,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'expo.out',
            delay: 0.2 + index * 0.2,
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Parallax for each card
        gsap.to(card, {
          y: -30 - index * 10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1 + index * 0.3,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-[#f7f7f7] overflow-hidden"
    >
      {/* Background Scrolling Text */}
      <div
        ref={bgTextRef}
        className="absolute top-1/2 -translate-y-1/2 left-0 whitespace-nowrap pointer-events-none select-none"
      >
        <span
          className="text-[20vw] font-bold text-black tracking-tighter"
          style={{ fontFamily: 'Poppins, sans-serif' }}
        >
          ADVANTAGES • ADVANTAGES • ADVANTAGES •
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-24">
          <span className="text-xs font-medium tracking-[0.3em] text-neutral-500 uppercase mb-4 block">
            产品优势
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-black"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            为什么选择 AURA
          </h2>
        </div>

        {/* Advantage Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {advantages.map((advantage, index) => {
            const Icon = advantage.icon;
            return (
              <div
                key={index}
                ref={(el) => { cardsRef.current[index] = el; }}
                className="group relative glass rounded-2xl p-8 lg:p-10 border border-white/50 hover:border-black/10 transition-colors duration-500"
              >
                {/* Stat Badge */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-black rounded-2xl flex flex-col items-center justify-center text-white">
                  <span
                    className="text-xl font-bold"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    {advantage.stat}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider opacity-70">
                    {advantage.statLabel}
                  </span>
                </div>

                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-neutral-100 flex items-center justify-center mb-6 group-hover:bg-black transition-colors duration-500">
                  <Icon className="w-5 h-5 text-black group-hover:text-white transition-colors duration-500" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-medium text-black mb-3">
                  {advantage.title}
                </h3>
                <p className="text-neutral-600 text-sm leading-relaxed">
                  {advantage.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Advantages;
