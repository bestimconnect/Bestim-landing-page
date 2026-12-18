import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { hasLocale } from "@/lib/i18n";

// Where Paymob sends a person after paying inside the app: just a calm "go back to the app". Pro is switched on by Paymob's own message to the server.
export const metadata: Metadata = { robots: { index: false } };

export default async function PayDone({ params }: PageProps<"/[lang]/pay-done">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const ar = lang === "ar";
  return <PageHead title={ar ? "تمت العملية" : "All done"} body={ar ? "ارجع إلى تطبيق بستيم. ستجد حالة دفعتك هناك." : "Go back to the Bestim app. You will see your payment status there."} />;
}
