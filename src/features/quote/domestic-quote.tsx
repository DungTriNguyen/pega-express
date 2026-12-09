"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, ArrowLeftRight, Zap } from "lucide-react";
import {
  domesticCities,
  domesticDestinations,
  domesticServices,
  validateDomesticRequest,
  type DomesticCity,
  type DomesticRequestError,
  type DomesticService,
} from "@/domain/domestic";
import { getPathname } from "@/i18n/navigation";
import { Button, FieldError, Input, Label, Select } from "@/shared/ui";
import { saveQuoteDraft } from "@/shared/lib/quote-draft";
import { track } from "@/features/analytics";

export type DomesticRoute = { from: DomesticCity; to: DomesticCity | "" };

/**
 * Yêu cầu báo giá hỏa tốc nội địa (5 thành phố). Chưa có bảng giá nội địa công khai
 * nên không tính tiền: gom tuyến + cân nặng + loại hàng rồi chuyển sang form lead.
 * Tuyến do component cha giữ để nhãn vận đơn đổi theo (HCM ⚡ HÀ NỘI).
 */
export function DomesticQuote({
  route,
  onRouteChange,
}: {
  route: DomesticRoute;
  onRouteChange: (route: DomesticRoute) => void;
}) {
  const t = useTranslations("domestic");
  const locale = useLocale() as "vi" | "en";
  const router = useRouter();
  const uid = useId();
  const [weight, setWeight] = useState("");
  const [service, setService] = useState<DomesticService>("documents");
  const [error, setError] = useState<DomesticRequestError>();

  const ids = {
    from: `${uid}-from`,
    to: `${uid}-to`,
    weight: `${uid}-w`,
    service: `${uid}-svc`,
    err: `${uid}-err`,
  };

  const setFrom = (from: DomesticCity) => {
    onRouteChange({ from, to: route.to === from ? "" : route.to });
    setError(undefined);
  };
  const setTo = (to: DomesticCity | "") => {
    onRouteChange({ ...route, to });
    setError(undefined);
  };
  const swap = () => {
    if (!route.to) return;
    onRouteChange({ from: route.to, to: route.from });
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const weightKg = Number(weight.replace(",", "."));
    const problem = validateDomesticRequest({ from: route.from, to: route.to, weightKg });
    setError(problem);
    if (problem || !route.to) return;

    track("quote_calculate", { scope: "domestic", route: `${route.from}-${route.to}`, weight: weightKg });
    saveQuoteDraft({
      service: "domestic",
      destination: "",
      weightKg,
      goodsType: service === "frozen" ? "frozen" : service === "general" ? "general" : undefined,
      note: t("draftNote", {
        from: t(`cities.${route.from}.name`),
        to: t(`cities.${route.to}.name`),
        service: t(`services.${service}`),
      }),
    });
    router.push(`${getPathname({ href: "/bao-gia", locale })}#lead-form`);
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4" aria-describedby={error ? ids.err : undefined}>
      <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
        <div className="min-w-0">
          <Label htmlFor={ids.from}>{t("from")}</Label>
          <Select id={ids.from} value={route.from} onChange={(e) => setFrom(e.target.value as DomesticCity)}>
            {domesticCities.map((c) => (
              <option key={c} value={c}>
                {t(`cities.${c}.name`)}
              </option>
            ))}
          </Select>
        </div>
        <button
          type="button"
          onClick={swap}
          disabled={!route.to}
          aria-label={t("swap")}
          title={t("swap")}
          className="mb-0.5 inline-flex size-10 items-center justify-center rounded-sm border border-border-strong text-label-ink transition-colors hover:text-brand-strong focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus disabled:opacity-40"
        >
          <ArrowLeftRight aria-hidden className="size-4" />
        </button>
        <div className="min-w-0">
          <Label htmlFor={ids.to}>{t("to")}</Label>
          <Select
            id={ids.to}
            value={route.to}
            onChange={(e) => setTo(e.target.value as DomesticCity | "")}
            aria-invalid={error === "missing_route" || error === "same_city" ? true : undefined}
          >
            <option value="">{t("chooseCity")}</option>
            {domesticDestinations(route.from).map((c) => (
              <option key={c} value={c}>
                {t(`cities.${c}.name`)}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="min-w-0">
          <Label htmlFor={ids.weight}>{t("weight")}</Label>
          <Input
            id={ids.weight}
            inputMode="decimal"
            autoComplete="off"
            placeholder="1.5"
            value={weight}
            onChange={(e) => {
              setWeight(e.target.value);
              setError(undefined);
            }}
            aria-invalid={error === "invalid_weight" ? true : undefined}
          />
        </div>
        <div className="min-w-0">
          <Label htmlFor={ids.service}>{t("service")}</Label>
          <Select id={ids.service} value={service} onChange={(e) => setService(e.target.value as DomesticService)}>
            {domesticServices.map((s) => (
              <option key={s} value={s}>
                {t(`services.${s}`)}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <Button type="submit" className="w-full" size="lg" icon={<ArrowRight aria-hidden className="size-4" />}>
        {t("submit")}
      </Button>

      <div aria-live="polite" className="min-h-6">
        {error ? (
          <FieldError id={ids.err}>{t(`errors.${error}`)}</FieldError>
        ) : (
          <p className="flex items-start gap-2 text-sm text-muted">
            <Zap aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-strong" />
            {t("note")}
          </p>
        )}
      </div>
    </form>
  );
}
