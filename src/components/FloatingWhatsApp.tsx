import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config/brand';

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrolledPastHero = window.scrollY > 360;
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 160;
      setVisible(scrolledPastHero && !nearBottom);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Reservar o pedir información por WhatsApp al ${BRAND_CONFIG.phone.display}`}
      className={`btn-editorial fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#FAF7F2]/25 bg-[#5D4D41] px-4 py-3 text-xs font-medium tracking-[0.12em] text-[#FAF7F2] shadow-[0_12px_32px_rgba(46,38,32,0.22)] hover:bg-[#43372E] dark:border-[#362D27] dark:bg-[#E8D2C8] dark:text-[#1A1512] dark:hover:bg-[#FAF7F2] sm:right-7 sm:bottom-7 sm:px-5 ${
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <MessageCircle className="h-4 w-4 text-[#E8D2C8] dark:text-[#5D4D41]" />
      <span className="hidden uppercase sm:inline">WhatsApp</span>
    </a>
  );
}
