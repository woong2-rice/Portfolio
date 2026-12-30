import type { Metadata } from "next";
import { CareerPage } from "@/components/pages/career-page";
import { careerMetadata } from "@/lib/career-meta";
import type { Locale } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return careerMetadata(lang as Locale);
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <CareerPage lang={lang as Locale} />;
}
