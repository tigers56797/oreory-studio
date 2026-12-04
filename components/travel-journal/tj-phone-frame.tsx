import Image from "next/image";

type TjPhoneFrameProps = {
  src?: string | null;
  alt: string;
  pendingLabel: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

export function TjPhoneFrame({
  src,
  alt,
  pendingLabel,
  sizes,
  priority = false,
  className = "",
}: TjPhoneFrameProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[1.6rem] border-[5px] border-[#2a2118] bg-[#2a2118] shadow-[0_24px_50px_rgba(80,50,30,0.16)] ${className}`}
    >
      <div className="relative aspect-[9/21] overflow-hidden rounded-[1.2rem] bg-[linear-gradient(170deg,#fff8ef_0%,#efe4f4_55%,#e7f1ff_100%)]">
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            className="object-cover object-top"
            sizes={sizes}
          />
        ) : (
          <div className="absolute inset-3 flex flex-col items-center justify-center gap-2 rounded-[0.9rem] border border-dashed border-[var(--tj-primary-muted)] text-center">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/80 text-lg shadow-soft">
              ✈
            </span>
            <span className="px-2 text-[11px] leading-snug text-foreground-subtle">
              {pendingLabel}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
