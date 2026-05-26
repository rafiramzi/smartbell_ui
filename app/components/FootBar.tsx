interface FooterBarProps {
  nextBellLabel: string;
}

export default function FooterBar({ nextBellLabel }: FooterBarProps) {
  return (
    <div className="fixed bottom-0 left-[120px] right-0 h-10 bg-[#C0001D] flex items-center justify-between px-6 z-30">
      <span className="text-xs font-medium text-white/90">{nextBellLabel}</span>
      <div className="flex gap-4">
        <a href="/privacy" className="text-[11px] text-white/60 hover:text-white transition-colors">
          Privacy Policy
        </a>
        <a href="/support" className="text-[11px] text-white/60 hover:text-white transition-colors">
          Support
        </a>
      </div>
    </div>
  );
}