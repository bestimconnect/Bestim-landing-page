import Link from "next/link";
import { getDash } from "@/dashboard/i18n";
import { btnLime } from "@/dashboard/ui";

export default async function NotFound() {
  const { t } = await getDash();
  return (
    <main className="grid min-h-dvh place-content-center justify-items-center gap-5 p-6 text-center">
      <h1 className="text-2xl font-extrabold">{t.notFound.title}</h1>
      <Link href="/dashboard" className={`${btnLime} inline-flex items-center`}>{t.notFound.back}</Link>
    </main>
  );
}
