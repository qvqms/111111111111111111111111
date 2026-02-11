import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

const footerLinks = [
  { label: '首页', href: '#' },
  { label: '产品', href: '#' },
  { label: '特性', href: '#' },
  { label: '规格', href: '#' },
  { label: '支持', href: '#' },
];

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      setEmail('');
    }, 1500);
  };

  return (
    <footer className="relative w-full bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-5">
            <h3
              className="text-2xl lg:text-3xl font-semibold mb-4"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              AURA
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-sm mb-8">
              聆听。感受。生活。<br />
              为追求极致音质与设计美学的你，打造纯粹的聆听体验。
            </p>

            {/* Newsletter */}
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-neutral-500 mb-4">
                订阅新闻通讯
              </p>
              <form onSubmit={handleSubmit} className="flex gap-2">
                <div className="relative flex-1 max-w-xs">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="输入邮箱地址"
                    disabled={isSubmitted || isLoading}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-full text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-white/40 transition-colors disabled:opacity-50"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitted || isLoading}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isSubmitted
                      ? 'bg-green-500'
                      : 'bg-white text-black hover:bg-neutral-200'
                  } disabled:opacity-50`}
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  ) : isSubmitted ? (
                    <Check className="w-4 h-4 text-white" />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Links Section */}
          <div className="lg:col-span-3 lg:col-start-7">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-500 mb-6">
              导航
            </p>
            <ul className="space-y-3">
              {footerLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="link-underline text-neutral-300 hover:text-white transition-colors text-sm inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div className="lg:col-span-3">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-500 mb-6">
              联系我们
            </p>
            <ul className="space-y-3 text-sm text-neutral-300">
              <li>support@aura-audio.com</li>
              <li>400-888-9999</li>
              <li className="text-neutral-500 text-xs mt-4">
                周一至周五 9:00-18:00
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 lg:mt-24 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-neutral-500 text-xs">
            © 2026 AURA Audio. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-neutral-500 hover:text-white text-xs transition-colors"
            >
              隐私政策
            </a>
            <a
              href="#"
              className="text-neutral-500 hover:text-white text-xs transition-colors"
            >
              使用条款
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
