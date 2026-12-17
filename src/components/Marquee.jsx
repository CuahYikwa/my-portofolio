import { siteConfig } from '../data/siteConfig';

function MarqueeItems() {
  const segments = [
    'CuahD3v Web Developer',
    'Wamena Papua Pegunungan',
    'Website Development',
    'Digital Solutions',
    'Creative Technology',
  ];

  return (
    <div className="flex items-center shrink-0">
      {segments.map((segment, index) => (
        <span key={index} className="inline-flex items-center">
          <span className="text-xs sm:text-[13px] font-medium tracking-wide text-slate-600 dark:text-[#94A3B8] whitespace-nowrap px-4 sm:px-6">
            {segment}
          </span>
          <span
            aria-hidden="true"
            className="text-[#2563EB] dark:text-[#3B82F6] text-xs font-mono select-none"
          >
            —
          </span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div
      className="pt-[68px] bg-[#F8FAFC] dark:bg-[#080B12]"
      aria-label={siteConfig.marqueeText}
    >
      <div className="marquee-wrapper overflow-hidden border-y border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-[#101521]/70 py-2.5 select-none">
        <div className="animate-marquee-track">
          <MarqueeItems />
          <MarqueeItems />
          <MarqueeItems />
          <MarqueeItems />
        </div>
      </div>
    </div>
  );
}
