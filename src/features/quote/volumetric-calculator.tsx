"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import { chargeableWeightKg, volumetricWeightKg } from "@/domain/volumetric";
import { Input, Label } from "@/shared/ui";

/** Công cụ tính khối lượng quy đổi — tính ngay khi gõ, không cần nút. */
export function VolumetricCalculator({
  divisor: defaultDivisor = 5000,
  divisors,
}: {
  divisor?: number;
  /** Có danh sách → cho khách chọn hệ số quy đổi (4000 / 5000 / 6000 tùy nước) */
  divisors?: readonly number[];
}) {
  const t = useTranslations("pages.volumetric");
  const tq = useTranslations("quote");
  const uid = useId();
  const [v, setV] = useState({ l: "", w: "", h: "", kg: "" });
  const [divisor, setDivisor] = useState(defaultDivisor);
  const num = (s: string) => Number(s.replace(",", ".")) || 0;
  const vol = volumetricWeightKg({ lengthCm: num(v.l), widthCm: num(v.w), heightCm: num(v.h) }, divisor);
  const ready = vol > 0 || num(v.kg) > 0;
  const charge = chargeableWeightKg(num(v.kg), vol);
  const field = (k: keyof typeof v, label: string) => (
    <div>
      <Label htmlFor={`${uid}-${k}`}>{label}</Label>
      <Input
        id={`${uid}-${k}`}
        inputMode="decimal"
        value={v[k]}
        onChange={(e) => setV((s) => ({ ...s, [k]: e.target.value.replace(/[^\d.,]/g, "") }))}
      />
    </div>
  );
  return (
    <div>
      {divisors && divisors.length > 1 && (
        <fieldset className="mb-6">
          <legend className="mb-2 font-sub text-sm font-semibold">{t("divisor")}</legend>
          <div className="inline-flex flex-wrap gap-2">
            {divisors.map((d) => (
              <label
                key={d}
                className="cursor-pointer rounded-md border border-border-strong px-4 py-2 font-mono text-sm transition-colors has-[:checked]:border-btn has-[:checked]:bg-btn has-[:checked]:text-on-btn has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-strong"
              >
                <input
                  type="radio"
                  name={`${uid}-divisor`}
                  value={d}
                  checked={divisor === d}
                  onChange={() => setDivisor(d)}
                  className="sr-only"
                />
                ÷ {d}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <div className="grid gap-4 sm:grid-cols-4">
        {field("l", `${tq("length")} (cm)`)}
        {field("w", `${tq("width")} (cm)`)}
        {field("h", `${tq("height")} (cm)`)}
        {field("kg", t("actual"))}
      </div>
      <div aria-live="polite" className="mt-6 border-t-2 border-dashed border-border-strong pt-5">
        {ready && (
          <>
            <p className="font-mono text-sm text-muted">{t("resultVol", { kg: vol.toFixed(2) })}</p>
            <p className="mt-1 font-display text-4xl font-extrabold text-brand-strong">{t("result", { kg: charge })}</p>
          </>
        )}
      </div>
    </div>
  );
}
