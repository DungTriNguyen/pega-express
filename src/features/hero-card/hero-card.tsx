"use client";

import { useState, type KeyboardEvent } from "react";
import { useTranslations } from "next-intl";
import type { Pricing } from "@/domain/schemas";
import { WaybillLabel } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import { DEFAULT_DOMESTIC_ORIGIN } from "@/domain/domestic";
import { DomesticQuote, QuoteCalculator, type DomesticRoute, type QuoteDestination } from "@/features/quote";
import { TrackingForm } from "@/features/tracking";

type Tab = "quote" | "track";
type Scope = "international" | "domestic";
const scopes: Scope[] = ["international", "domestic"];

/**
 * Thẻ 2 tab "Báo giá | Tra cứu" kiểu nhãn vận đơn trong hero (plan mục 6).
 * Tab Báo giá có công tắc Quốc tế | Nội địa; nhãn đầu thẻ đổi theo (SGN ✈ WORLD ↔ HCM ⚡ HÀ NỘI).
 * Tab Tra cứu dùng một ô nhập, tự nhận ra mã nội địa hay quốc tế.
 */
export function HeroCard({
  destinations,
  pricing,
  zaloUrl,
}: {
  destinations: QuoteDestination[];
  pricing: Pricing;
  zaloUrl: string;
}) {
  const t = useTranslations("heroCard");
  const td = useTranslations("domestic");
  const [tab, setTab] = useState<Tab>("quote");
  const [scope, setScope] = useState<Scope>("international");
  const [route, setRoute] = useState<DomesticRoute>({ from: DEFAULT_DOMESTIC_ORIGIN, to: "" });
  const domestic = tab === "quote" && scope === "domestic";
  const tabs: Tab[] = ["quote", "track"];

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = tab === "quote" ? "track" : "quote";
    setTab(next);
    document.getElementById(`hero-tab-${next}`)?.focus();
  };

  const onScopeKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    const next: Scope = scope === "international" ? "domestic" : "international";
    setScope(next);
    e.currentTarget.parentElement?.querySelector<HTMLButtonElement>(`[data-scope="${next}"]`)?.focus();
  };

  return (
    <WaybillLabel
      from={domestic ? td(`cities.${route.from}.label`) : "SGN"}
      to={domestic ? (route.to ? td(`cities.${route.to}.label`) : td("anywhere")) : "WORLD"}
      mark={domestic ? "⚡" : "✈"}
      title={t("label")}
      number="PGX · 0319722024 · SGN"
    >
      <div
        role="tablist"
        aria-label={t("label")}
        className="mb-5 grid grid-cols-2 border-2 border-charcoal-900 dark:border-charcoal-300/40"
      >
        {tabs.map((k) => (
          <button
            key={k}
            id={`hero-tab-${k}`}
            role="tab"
            type="button"
            aria-selected={tab === k}
            aria-controls={`hero-panel-${k}`}
            tabIndex={tab === k ? 0 : -1}
            onClick={() => setTab(k)}
            onKeyDown={onKey}
            className={cn(
              "min-h-11 font-sub text-sm font-semibold tracking-wider uppercase transition-colors",
              tab === k
                ? "bg-charcoal-900 text-ivory-50 dark:bg-ivory-50 dark:text-charcoal-900"
                : "text-label-ink hover:text-brand-strong",
            )}
          >
            {k === "quote" ? t("tabQuote") : t("tabTrack")}
          </button>
        ))}
      </div>
      <div id="hero-panel-quote" role="tabpanel" aria-labelledby="hero-tab-quote" hidden={tab !== "quote"}>
        <div
          role="radiogroup"
          aria-label={t("scopeLabel")}
          className="mb-4 inline-flex w-full rounded-sm border border-border-strong p-0.5"
        >
          {scopes.map((s) => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={scope === s}
              tabIndex={scope === s ? 0 : -1}
              onClick={() => setScope(s)}
              onKeyDown={onScopeKey}
              data-scope={s}
              className={cn(
                "min-h-11 flex-1 rounded-sm px-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus",
                scope === s ? "bg-btn text-on-btn" : "text-label-ink hover:text-brand-strong",
              )}
            >
              {s === "international" ? t("scopeInternational") : t("scopeDomestic")}
            </button>
          ))}
        </div>
        {scope === "international" ? (
          <QuoteCalculator destinations={destinations} pricing={pricing} compact />
        ) : (
          <DomesticQuote route={route} onRouteChange={setRoute} />
        )}
      </div>
      <div id="hero-panel-track" role="tabpanel" aria-labelledby="hero-tab-track" hidden={tab !== "track"}>
        <TrackingForm zaloUrl={zaloUrl} />
      </div>
    </WaybillLabel>
  );
}
