import type { ReactNode } from "react";
import { cn } from "@/shared/lib/utils";

type Tone = "default" | "alt" | "inverse";

const tones: Record<Tone, string> = {
  default: "bg-bg text-fg",
  alt: "bg-surface-2 text-fg",
  // "inverse" luôn tối (charcoal) ở cả 2 chế độ — đúng hướng "Charcoal biên tập"
  inverse: "bg-charcoal-900 text-ivory-50",
};

type Props = {
  id?: string;
  tone?: Tone;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  /** Dòng chữ nhỏ dưới phụ đề (vd. ngày cập nhật bảng giá) */
  note?: string;
  headingLevel?: "h1" | "h2";
  className?: string;
  children: ReactNode;
  actions?: ReactNode;
};

export function Section({
  id,
  tone = "default",
  eyebrow,
  title,
  subtitle,
  note,
  headingLevel = "h2",
  className,
  actions,
  children,
}: Props) {
  const Heading = headingLevel;
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={cn("py-16 sm:py-24", tones[tone], className)}
    >
      <div className="container-page">
        {(eyebrow || title) && (
          <header className="reveal mb-10 flex flex-col gap-4 sm:mb-14 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl md:w-full">
              {eyebrow && <Eyebrow inverse={tone === "inverse"}>{eyebrow}</Eyebrow>}
              {title && (
                <Heading
                  id={headingId}
                  className="mt-3 font-display text-display-lg leading-tight font-extrabold uppercase"
                >
                  {title}
                </Heading>
              )}
              {subtitle && (
                <p className={cn("mt-4 max-w-2xl text-lg", tone === "inverse" ? "text-charcoal-200" : "text-muted")}>
                  {subtitle}
                </p>
              )}
              {note && (
                <p
                  className={cn(
                    "mt-2 font-mono text-xs tracking-wide",
                    tone === "inverse" ? "text-charcoal-300" : "text-muted",
                  )}
                >
                  {note}
                </p>
              )}
            </div>
            {actions}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

export function Eyebrow({ children, inverse }: { children: ReactNode; inverse?: boolean }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.18em] uppercase",
        inverse ? "text-orange-300" : "text-brand-strong",
      )}
    >
      {/* Logo Pegasus thay gạch ngang: thân trắng trên nền tối, thân charcoal trên nền sáng (đổi theo theme) */}
      <span aria-hidden className="inline-flex h-5 shrink-0 items-center">
        {/* eslint-disable @next/next/no-img-element -- icon tĩnh rất nhỏ */}
        {!inverse && (
          <img
            src="/brand/pegasus-mark-dark.webp"
            alt=""
            width={120}
            height={84}
            className="h-full w-auto dark:hidden"
          />
        )}
        <img
          src="/brand/pegasus-mark-white.webp"
          alt=""
          width={120}
          height={84}
          className={cn("h-full w-auto", !inverse && "hidden dark:block")}
        />
        {/* eslint-enable @next/next/no-img-element */}
      </span>
      {children}
    </p>
  );
}
