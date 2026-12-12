import { saveCard } from "@/dashboard/card-actions";
import { canEdit, one } from "@/dashboard/catalog";
import { getDash } from "@/dashboard/i18n";
import { SubmitButton } from "@/dashboard/Pending";
import { requireAdmin } from "@/dashboard/session";
import { btnLime, Field, InfoBanner, input, PageTitle } from "@/dashboard/ui";
import { type Card, CARD_PICTURES, getCard, pictureUrl } from "@/lib/card";

const box = "grid gap-3 rounded-3xl border border-d-line bg-d-card p-5 md:grid-cols-2";
const area = `${input} h-auto min-h-28 py-3 leading-7`;

export default async function CardEditor({ searchParams }: PageProps<"/dashboard/card">) {
  const { role } = await requireAdmin();
  const { t } = await getDash();
  const sp = await searchParams;
  const edit = canEdit(role);
  const card = await getCard();
  const c = t.card;

  const field = (name: keyof Card, label: string, extra?: React.InputHTMLAttributes<HTMLInputElement>) => (
    <Field label={label}>
      <input name={name} defaultValue={card[name]} maxLength={200} disabled={!edit} className={input} dir={name.endsWith("_ar") ? "rtl" : "ltr"} {...extra} />
    </Field>
  );
  const pair = (key: "name" | "title" | "app", label: string) => (
    <>
      {field(`${key}_en`, `${label} (${c.en})`)}
      {field(`${key}_ar`, `${label} (${c.ar})`)}
    </>
  );
  const link = { type: "url", placeholder: "https://" };
  const error = one(sp.err);

  return (
    <>
      <PageTitle sub={c.sub}>{c.title}</PageTitle>
      <InfoBanner>{c.info}</InfoBanner>
      <p className="mb-4 flex flex-wrap gap-4 text-sm font-semibold">
        <a href="/card" target="_blank" className="underline">{c.open}</a>
        <a href="/card?lang=ar" target="_blank" className="underline">{c.openAr}</a>
      </p>
      {one(sp.saved) && <p role="status" className="mb-4 text-sm font-semibold text-d-teal">{c.saved}</p>}
      {error && <p role="alert" className="mb-4 text-sm font-semibold text-d-danger">{error === "picture" ? c.errPicture : c.errSave}</p>}
      <form action={saveCard} className="grid gap-6">
        <section className={box}>
          <h2 className="text-lg font-bold md:col-span-2">{c.person}</h2>
          {pair("name", c.name)}
          {pair("title", c.job)}
          {(["about_en", "about_ar"] as const).map((name) => (
            <Field key={name} label={`${c.about} (${name.endsWith("ar") ? c.ar : c.en})`}>
              <textarea name={name} defaultValue={card[name]} maxLength={600} disabled={!edit} className={area} dir={name.endsWith("ar") ? "rtl" : "ltr"} />
            </Field>
          ))}
          {pair("app", c.appLine)}
        </section>
        <section className={box}>
          <h2 className="text-lg font-bold md:col-span-2">{c.contact}</h2>
          {field("phone", c.phone, { inputMode: "tel", placeholder: "+20 10 0000 0000" })}
          {field("whatsapp", c.whatsapp, { inputMode: "numeric", placeholder: "201000000000" })}
          {field("email", c.email, { type: "email" })}
          {field("website", c.website, link)}
          {field("linkedin", "LinkedIn", link)}
          {field("instagram", "Instagram", link)}
        </section>
        <section className={box}>
          <h2 className="text-lg font-bold md:col-span-2">{c.more}</h2>
          {(["link1", "link2"] as const).map((k) => (
            <div key={k} className="grid gap-3 md:col-span-2 md:grid-cols-3">
              {field(`${k}_en`, `${c.linkName} (${c.en})`)}
              {field(`${k}_ar`, `${c.linkName} (${c.ar})`)}
              {field(`${k}_url`, c.linkUrl, link)}
            </div>
          ))}
        </section>
        <section className={box}>
          <h2 className="text-lg font-bold md:col-span-2">{c.pictures}</h2>
          <p className="text-xs leading-5 text-d-muted md:col-span-2">{c.picturesHint}</p>
          {CARD_PICTURES.map((key) => (
            <Field key={key} label={c[key]}>
              <input type="file" name={`file_${key}`} accept="image/png,image/webp,image/jpeg" disabled={!edit} className="text-sm" />
              {card[key] && (
                <span className="mt-2 flex items-center gap-3 text-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={pictureUrl(card[key])} alt="" className="h-10 w-auto rounded bg-d-panel/10" />
                  <label className="flex items-center gap-2"><input type="checkbox" name={`rm_${key}`} /> {c.useDefault}</label>
                </span>
              )}
            </Field>
          ))}
        </section>
        {edit && <SubmitButton className={`${btnLime} justify-self-start`}>{c.save}</SubmitButton>}
      </form>
    </>
  );
}
