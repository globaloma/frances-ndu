import { cn } from "@/lib/utils";
import { Monogram } from "./logo";

type Ratio = "portrait" | "landscape" | "square" | "wide" | "tall";
type Tone = "navy" | "ivory" | "gold";

const ratios: Record<Ratio, string> = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
  wide: "aspect-[16/9]",
  tall: "aspect-[3/4]",
};

const tones: Record<Tone, string> = {
  navy: "bg-navy-900 text-gold/25",
  ivory: "bg-ivory-deep text-navy-900/15",
  gold: "bg-[#efe3cf] text-gold-600/25",
};

/**
 * A refined image placeholder.
 * Clearly marks where real photography will live and stays elegant until then.
 * Swap this component for a next/image when assets are ready.
 */
export function ImagePlaceholder({
  ratio = "portrait",
  tone = "navy",
  label,
  className,
}: {
  ratio?: Ratio;
  tone?: Tone;
  label?: string;
  className?: string;
}) {
  const monoTone = tone === "navy" ? "gold" : "navy";
  return (
    <div
      className={cn(
        "relative overflow-hidden",
        ratios[ratio],
        tones[tone],
        className
      )}
      role="img"
      aria-label={label ? `${label}, image placeholder` : "Image placeholder"}
    >
      {/* soft radial light */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background:
            tone === "navy"
              ? "radial-gradient(120% 90% at 30% 15%, rgba(198,167,125,0.18), transparent 60%)"
              : "radial-gradient(120% 90% at 30% 15%, rgba(255,255,255,0.7), transparent 60%)",
        }}
      />
      {/* fine texture */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
          backgroundSize: "20px 20px",
        }}
      />
      {/* thin inset frame */}
      <div
        className={cn(
          "absolute inset-4 border",
          tone === "navy" ? "border-gold/20" : "border-navy-900/10"
        )}
      />
      {/* centred monogram */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
        <Monogram className="h-16 w-auto opacity-80" tone={monoTone} />
        {label && (
          <span
            className={cn(
              "text-[0.6rem] uppercase tracking-[0.3em]",
              tone === "navy" ? "text-gold/60" : "text-navy-900/40"
            )}
          >
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
