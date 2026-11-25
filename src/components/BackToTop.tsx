import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label="Volver arriba"
      title="Volver arriba"
      className={`btn-editorial fixed right-5 bottom-20 z-40 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D4C3AE] bg-[#FAF7F2]/95 text-[#5D4D41] shadow-[0_10px_28px_rgba(46,38,32,0.16)] backdrop-blur-sm hover:border-[#5D4D41] hover:bg-[#5D4D41] hover:text-[#FAF7F2] dark:border-[#4A3E36] dark:bg-[#26201C]/95 dark:text-[#E8D2C8] dark:hover:border-[#E8D2C8] dark:hover:bg-[#E8D2C8] dark:hover:text-[#1A1512] sm:right-7 sm:bottom-24 ${
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
