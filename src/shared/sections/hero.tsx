import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { Eyebrow, ResponsiveImage, type ResponsiveImageData } from "@/shared/ui";
import { ParallaxImage } from "./parallax-image";

/**
 * Hero (plan mục 6): ảnh kho thật làm tối + đường bay cam + 1 dòng tiêu đề condensed rất lớn + thẻ Báo giá|Tra cứu.
 * Tiêu đề và thẻ là phần LCP → render ngay ở server; hiệu ứng chạy sau.
 * Khung chừa sẵn chỗ cho video: truyền `video` để thay ảnh, bố cục giữ nguyên.
 */
export function Hero({
  eyebrow,
  title,
  subtitle,
  highlights = [],
  actions,
  card,
  image,
  routeMap,
  caption,
  video,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  /** 2–3 ý ngắn hiện dạng danh sách có dấu tích dưới mô tả */
  highlights?: string[];
  actions: ReactNode;
  card: ReactNode;
  image: ResponsiveImageData;
  routeMap: ReactNode;
  caption?: string;
  video?: { mp4: string; webm?: string; poster: string };
}) {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal-950 text-ivory-50">
      <div className="absolute inset-0 -z-10">
        {video ? (
          <video
            className="h-full w-full object-cover opacity-45"
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            poster={video.poster}
          >
            {video.webm && <source src={video.webm} type="video/webm" />}
            <source src={video.mp4} type="video/mp4" />
          </video>
        ) : (
          <ParallaxImage>
            <ResponsiveImage
              image={image}
              priority
              sizes="100vw"
              className="h-full"
              imgClassName="object-cover object-center"
              decorative
            />
          </ParallaxImage>
        )}
        <div className="absolute inset-0 bg-charcoal-950/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/90 via-charcoal-950/55 to-transparent lg:via-charcoal-950/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-transparent to-charcoal-950/50" />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-10 -z-10 text-ivory-50/70 opacity-25 lg:top-6 lg:left-[40%] lg:opacity-40"
      >
        {routeMap}
      </div>

      <div className="container-page grid gap-10 pt-10 pb-16 sm:pt-16 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-14 lg:pt-20 lg:pb-24">
        <div className="@container min-w-0">
          <Eyebrow inverse>{eyebrow}</Eyebrow>
          {/* Chữ hoa tiếng Việt có dấu chồng (Ố, Ệ…): line-height ≥ 1.1 để dấu không đè dòng trên.
              Cỡ chữ theo bề rộng cột (cqi) để dòng dài nhất "Nhanh Chóng, An Toàn," vừa một hàng. */}
          <h1 className="mt-5 font-display text-[clamp(2.1rem,9.2cqi,4rem)] leading-[1.12] font-extrabold tracking-[-0.005em] uppercase">
            {title.split("\n").map((line) => (
              <span key={line} className="block text-balance">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-[34rem] text-base leading-relaxed text-pretty text-ivory-50 [text-shadow:0_1px_12px_rgb(0_0_0/0.65)] sm:text-lg">
            {subtitle}
          </p>
          {highlights.length > 0 && (
            <ul className="mt-5 grid max-w-[36rem] gap-2.5 text-sm text-ivory-50 [text-shadow:0_1px_10px_rgb(0_0_0/0.6)] sm:grid-cols-3 sm:gap-4 sm:text-[0.95rem]">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 leading-snug">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-orange-300" strokeWidth={2.5} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-8">{actions}</div>
          <p className="mt-10 hidden font-mono text-[0.7rem] tracking-[0.18em] text-charcoal-300 uppercase lg:block">
            {/* ◉ {caption} */}
          </p>
        </div>
        <div className="text-fg lg:w-full lg:max-w-md lg:justify-self-end">{card}</div>
      </div>
    </section>
  );
}
