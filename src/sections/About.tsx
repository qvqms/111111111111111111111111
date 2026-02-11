import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const image1Ref = useRef<HTMLDivElement>(null);
  const image2Ref = useRef<HTMLDivElement>(null);
  const text1Ref = useRef<HTMLDivElement>(null);
  const text2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image 1 reveal animation
      gsap.fromTo(
        image1Ref.current,
        { clipPath: 'circle(0% at 50% 50%)', opacity: 0 },
        {
          clipPath: 'circle(100% at 50% 50%)',
          opacity: 1,
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: image1Ref.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Text 1 slide in
      gsap.fromTo(
        text1Ref.current,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: text1Ref.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Image 2 reveal animation
      gsap.fromTo(
        image2Ref.current,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        {
          clipPath: 'inset(0% 0 0 0)',
          opacity: 1,
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: image2Ref.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Text 2 slide in
      gsap.fromTo(
        text2Ref.current,
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: text2Ref.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Parallax effect for images
      gsap.to(image1Ref.current, {
        y: -80,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to(image2Ref.current, {
        y: -120,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });

      // Floating animation for images
      gsap.to(image1Ref.current, {
        y: '+=15',
        duration: 4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });

      gsap.to(image2Ref.current, {
        y: '-=15',
        duration: 5,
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
        <div className="mb-20 lg:mb-32">
          <span className="text-xs font-medium tracking-[0.3em] text-neutral-500 uppercase mb-4 block">
            设计理念
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-black max-w-2xl leading-tight"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            精密工艺，<br />
            为纯粹音质而生
          </h2>
        </div>

        {/* First Row - Text Left, Image Right */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-0 items-center mb-24 lg:mb-40">
          <div ref={text1Ref} className="lg:col-span-5 lg:pr-8">
            <h3 className="text-2xl sm:text-3xl font-medium text-black mb-6">
              人体工学设计
            </h3>
            <p className="text-neutral-600 leading-relaxed mb-6">
              每一处曲线都经过精心计算，只为完美贴合。记忆海绵耳罩轻柔包裹，
              铝合金头梁均匀分散压力，让长时间佩戴依然舒适如初。
            </p>
            <p className="text-neutral-500 text-sm leading-relaxed">
              采用航空级铝合金材质，经过阳极氧化工艺处理，
              呈现深邃的太空灰质感。每一个接缝、每一个倒角，
              都体现着对细节的极致追求。
            </p>
          </div>
          <div className="lg:col-span-7 lg:-mr-12">
            <div
              ref={image1Ref}
              className="relative aspect-square max-w-lg ml-auto"
            >
              <img
                src="/images/about-1.png"
                alt="耳机头梁细节"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Second Row - Image Left, Text Right */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-0 items-center">
          <div className="lg:col-span-7 lg:-ml-12 order-2 lg:order-1">
            <div
              ref={image2Ref}
              className="relative aspect-square max-w-lg mr-auto"
            >
              <img
                src="/images/about-2.png"
                alt="耳机整体展示"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
          <div
            ref={text2Ref}
            className="lg:col-span-5 lg:pl-8 order-1 lg:order-2"
          >
            <h3 className="text-2xl sm:text-3xl font-medium text-black mb-6">
              纯粹材质美学
            </h3>
            <p className="text-neutral-600 leading-relaxed mb-6">
              我们相信，真正的美来自材质本身。精选蛋白皮耳罩，
              触感细腻如肤；不锈钢铰链结构，坚固耐用。
              每一种材料都经过严苛筛选，只为呈现最纯粹的质感。
            </p>
            <p className="text-neutral-500 text-sm leading-relaxed">
              从金属的冷冽到皮革的温暖，材质之间的对话
              构成了 AURA Pro 独特的设计语言。这不仅是一款耳机，
              更是一件值得收藏的工艺精品。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
