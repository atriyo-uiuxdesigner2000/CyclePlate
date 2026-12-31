// Set to true only after Google AdSense approval so zero empty ad boxes render during review.
const ENABLE_AD_SLOTS = false;

interface AdSlotProps {
  slotId: string;
  label?: string;
}

export function AdSlot({ slotId, label = 'Advertisement' }: AdSlotProps) {
  if (!ENABLE_AD_SLOTS) {
    return null;
  }

  return (
    <aside
      aria-label={label}
      data-ad-slot={slotId}
      className="my-8 flex min-h-[100px] sm:min-h-[250px] w-full items-center justify-center rounded-xl border border-stone-200 bg-[#F3F1EA]/60 px-4 py-6 text-xs text-slate-500"
    >
      <span>{label}</span>
    </aside>
  );
}
