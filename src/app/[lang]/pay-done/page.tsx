import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { hasLocale } from "@/lib/i18n";

// Where Paymob sends a person after paying inside the app: just a calm "go back to the app". Pro is switched on by Paymob's own message to the server.
export const metadata: Metadata = { robots: { index: false } };

export default async function PayDone({ params, searchParams }: PageProps<"/[lang]/pay-done">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const ar = lang === "ar";
  // Android: Chrome won't jump back into the app by itself, it needs a tap. Only our two schemes are ever linked.
  const { app } = await searchParams;
  const back = app === "bestim" || app === "bestim-dev" ? `${app}://pay-done` : null;
  const head = <PageHead title={ar ? "تمت العملية" : "All done"} body={ar ? "ارجع إلى تطبيق بستيم. ستجد حالة دفعتك هناك." : "Go back to the Bestim app. You will see your payment status there."} />;
  return (
    <>
      {head}
      {back && (
        <p className="pb-16 text-center">
          <a href={back} className="inline-block rounded-full bg-[#D3F53D] px-8 py-4 text-lg font-bold text-[#171B19]">ارجع لبستيم · Back to Bestim</a>
        </p>
      )}
    </>
  );
}
