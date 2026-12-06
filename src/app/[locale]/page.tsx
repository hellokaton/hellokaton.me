import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { HomeView } from "@/components/home-view";
import { routing } from "@/i18n/routing";
import { getGithubTelemetry } from "@/lib/github";

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const telemetry = await getGithubTelemetry();

  return <HomeView locale={locale} telemetry={telemetry} />;
}
