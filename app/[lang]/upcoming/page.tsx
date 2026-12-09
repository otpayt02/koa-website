import { notFound, redirect } from "next/navigation";
import { isLang } from "@/components/i18n";

export default async function UpcomingPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  redirect(`/${lang}/events`);
}
