import { ArrowRight, ShieldCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Pricing } from "@/domain/schemas";
import { buttonClass } from "@/shared/ui";
import { formatVnd } from "@/shared/lib/utils";

/**
 * Bảng giá gửi yến sào có bảo hiểm: giá trọn gói theo số kg yến, mỗi cột là một vùng đến.
 * Thiếu dữ liệu trong `pricing.birdNest` → chỉ hiện lời mời báo giá.
 */
export async function BirdNestRates({ pricing, locale }: { pricing: Pricing; locale: "vi" | "en" }) {
  const t = await getTranslations("birdNest");
  const tc = await getTranslations("common");
  const table = pricing.birdNest;

  return (
    <div>
      <p className="flex max-w-3xl items-start gap-3 border-l-4 border-brand bg-surface p-4 sm:p-5">
        <ShieldCheck aria-hidden className="mt-0.5 size-6 shrink-0 text-brand-strong" />
        <span>{t("compensation")}</span>
      </p>
      {table ? (
        <div className="mt-6 overflow-x-auto border border-border">
          <table className="w-full min-w-[36rem] border-collapse text-left">
            <caption className="sr-only">{t("caption")}</caption>
            <thead className="bg-charcoal-900 text-ivory-50">
              <tr className="font-mono text-xs tracking-widest uppercase">
                <th scope="col" className="px-4 py-3">
                  {t("colKg")}
                </th>
                {table.columns.map((c) => (
                  <th key={c} scope="col" className="px-4 py-3 text-right">
                    {t.has(`cols.${c}`) ? t(`cols.${c}`) : c.toUpperCase()}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((r) => (
                <tr key={r.kg} className="border-b border-border even:bg-surface-2">
                  <th scope="row" className="px-4 py-3 font-mono text-sm font-semibold">
                    {r.kg.toLocaleString(locale === "vi" ? "vi-VN" : "en-US")} kg
                  </th>
                  {r.prices.map((p, i) => (
                    <td key={table.columns[i] ?? i} className="px-4 py-3 text-right font-mono text-sm">
                      {formatVnd(p, locale)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <Link href="/bao-gia" className="mt-6 inline-block font-semibold text-brand-strong underline">
          {tc("getQuote")}
        </Link>
      )}
      <p className="mt-4 text-sm text-muted">{t("conditions")}</p>
    </div>
  );
}

/**
 * Bản tóm tắt cho trang chủ / trang Bảng giá: giá ưu đãi thấp nhất + đền bù + nút sang trang bảng giá riêng.
 * Bảng đầy đủ chỉ nằm ở /bang-gia/yen-sao để tránh trùng nội dung.
 */
export async function BirdNestSummary({ pricing, locale }: { pricing: Pricing; locale: "vi" | "en" }) {
  const t = await getTranslations("birdNest");
  // Mốc nhỏ nhất (0,5 kg yến), lấy vùng rẻ nhất
  const first = pricing.birdNest?.rows[0];
  const from = first?.prices.length ? Math.min(...first.prices) : undefined;

  return (
    <div className="grid gap-6 border border-border bg-surface p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
      <div>
        <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">{t("destinations")}</p>
        {from && (
          <p className="mt-3">
            <span className="text-muted">{t("fromLabel")} </span>
            <span className="font-display text-3xl font-extrabold text-brand-strong sm:text-4xl">
              {formatVnd(from, locale)}
            </span>{" "}
            <span className="text-sm text-muted">{t("fromUnit")}</span>
          </p>
        )}
        <p className="mt-4 flex max-w-2xl items-start gap-3">
          <ShieldCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-strong" />
          <span>{t("compensation")}</span>
        </p>
      </div>
      <Link href="/bang-gia/yen-sao" className={buttonClass("primary", "lg", "w-full sm:w-auto")}>
        {t("viewTable")} <ArrowRight aria-hidden className="size-4" />
      </Link>
    </div>
  );
}
