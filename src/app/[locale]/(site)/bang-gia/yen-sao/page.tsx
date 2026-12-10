import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { getRepositories } from "@/data";
import { PageHeader, Section, buttonClass } from "@/shared/ui";
import { messengerUrl, whatsappUrl, zaloUrl } from "@/shared/config/site";
import { buildMetadata } from "@/shared/lib/seo";
import { formatDate } from "@/shared/lib/utils";
import { BirdNestRates } from "@/features/destinations";
import { PriceContact } from "@/features/price-contact";
import { PageCrumbs } from "../../_lib/crumbs";

type Props = { params: Promise<{ locale: AppLocale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.birdNest" });
  return buildMetadata({
    locale,
    title: t("title"),
    description: t("description"),
    hrefByLocale: { vi: "/bang-gia/yen-sao", en: "/bang-gia/yen-sao" },
  });
}

/** Trang bảng giá riêng cho yến sào có bảo hiểm (trang chủ và /bang-gia chỉ hiện bản tóm tắt + nút sang đây). */
export default async function BirdNestPricingPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const repos = await getRepositories();
  const [pricing, meta] = await Promise.all([repos.pricing.get(), repos.pricing.meta()]);

  return (
    <>
      <PageHeader
        eyebrow={t("birdNest.eyebrow")}
        title={t("pages.birdNest.h1")}
        lead={t("birdNest.title")}
        breadcrumbs={
          <PageCrumbs
            locale={locale}
            homeLabel={t("common.breadcrumbHome")}
            items={[
              { label: t("nav.pricing"), href: "/bang-gia" },
              { label: t("pages.birdNest.breadcrumb"), href: "/bang-gia/yen-sao" },
            ]}
          />
        }
      />
      <Section>
        <p className="max-w-2xl text-lg text-muted">{t("birdNest.subtitle")}</p>
        <p className="mt-2 mb-8 font-mono text-xs text-muted">
          {t("routes.updated", { date: formatDate(meta.updatedAt, locale) })}
          {pricing.validUntil &&
            ` · ${t("pages.pricing.validUntil", { date: formatDate(pricing.validUntil, locale) })}`}
        </p>
        <BirdNestRates pricing={pricing} locale={locale} />
        <p className="mt-2 text-sm text-muted">{t("routes.priceNotice")}</p>
        <PriceContact
          zaloUrl={zaloUrl()}
          messengerUrl={messengerUrl()}
          whatsappUrl={whatsappUrl()}
          location="bird_nest_pricing"
        />
      </Section>
    </>
  );
}
