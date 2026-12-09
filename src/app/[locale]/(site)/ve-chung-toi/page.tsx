import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, Globe, Package, Snowflake } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { PageHeader, ResponsiveImage, Section, WingDivider, buttonClass } from "@/shared/ui";
import { buildMetadata } from "@/shared/lib/seo";
import { PageCrumbs } from "../_lib/crumbs";
import { loadImages } from "../_lib/page-data";

type Props = { params: Promise<{ locale: AppLocale }> };

const shippingScenarios = [
  { key: "personal", Icon: Globe },
  { key: "business", Icon: Package },
  { key: "frozen", Icon: Snowflake },
] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.about" });
  return buildMetadata({
    locale,
    title: t("title"),
    description: t("description"),
    hrefByLocale: { vi: "/ve-chung-toi", en: "/ve-chung-toi" },
  });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const images = await loadImages(locale);
  const photo = images.find((i) => i.id === "company") ?? images[0]!;
  return (
    <>
      <PageHeader
        title={t("pages.about.h1")}
        lead={t("pages.about.lead")}
        breadcrumbs={
          <PageCrumbs
            locale={locale}
            homeLabel={t("common.breadcrumbHome")}
            items={[{ label: t("nav.about"), href: "/ve-chung-toi" }]}
          />
        }
      />
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-display-md font-bold uppercase">{t("pages.about.mission")}</h2>
            <p className="mt-5 max-w-prose text-lg">{t("pages.about.missionText")}</p>
            <p className="mt-4 max-w-prose text-muted">{t("pages.about.approach")}</p>
          </div>
          <figure>
            <ResponsiveImage
              image={photo}
              sizes="(min-width:1024px) 50vw, 100vw"
              className="aspect-[4/3] border border-border"
            />
            <figcaption className="mt-2 font-mono text-xs text-muted">
              ◉ {photo.real ? t("capability.realBadge") : t("capability.illustrationBadge")} — {photo.alt}
            </figcaption>
          </figure>
        </div>
      </Section>
      <Section
        id="gui-hang"
        tone="alt"
        title={t("pages.about.shippingTitle")}
        subtitle={t("pages.about.shippingIntro")}
        actions={
          <Link href="/dich-vu" className={buttonClass("secondary", "md", "self-start md:shrink-0 md:self-end")}>
            {t("pages.about.exploreServices")} <ArrowRight aria-hidden className="size-4" />
          </Link>
        }
      >
        <ul className="grid gap-px border border-border bg-border md:grid-cols-3">
          {shippingScenarios.map(({ key, Icon }) => (
            <li key={key} className="bg-surface p-6 lg:p-8">
              <Icon aria-hidden className="size-6 text-brand-strong" />
              <h3 className="mt-5 font-display text-2xl font-bold uppercase">
                {t(`pages.about.scenarios.${key}.title`)}
              </h3>
              <p className="mt-3 text-muted">{t(`pages.about.scenarios.${key}.body`)}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="inverse">
        <WingDivider className="text-orange-400" />
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {(
            [
              ["support", "supportText"],
              ["vision", "visionText"],
              ["story", "storyText"],
            ] as const
          ).map(([h, b]) => (
            <div key={h}>
              <h2 className="font-display text-3xl font-bold text-orange-300 uppercase">{t(`pages.about.${h}`)}</h2>
              <p className="mt-3 text-charcoal-200">{t(`pages.about.${b}`)}</p>
            </div>
          ))}
        </div>
        <h2 className="mt-14 font-display text-3xl font-bold text-orange-300 uppercase">{t("pages.about.values")}</h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
          {(["speed", "trust", "connect", "breakthrough", "together"] as const).map((k) => (
            <li key={k} className="border-charcoal-600 border-t pt-4">
              <h3 className="font-display text-xl font-bold uppercase">{t(`why.items.${k}.title`)}</h3>
              <p className="mt-2 text-sm text-charcoal-200">{t(`why.items.${k}.body`)}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="chuan-bi-gui-hang" title={t("pages.about.prepareTitle")} subtitle={t("pages.about.prepareIntro")}>
        <ul className="grid gap-6 sm:grid-cols-3">
          {(["destination", "contents", "measurements"] as const).map((key) => (
            <li key={key} className="border-t border-border-strong pt-5">
              <h3 className="font-display text-2xl font-bold uppercase">{t(`pages.about.preparation.${key}.title`)}</h3>
              <p className="mt-2 text-muted">{t(`pages.about.preparation.${key}.body`)}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/bao-gia" className={buttonClass("primary", "md")}>
            {t("common.getQuote")} <ArrowRight aria-hidden className="size-4" />
          </Link>
          <Link href="/quy-trinh-gui-hang" className={buttonClass("secondary", "md")}>
            {t("pages.about.viewProcess")}
          </Link>
        </div>
      </Section>
    </>
  );
}
