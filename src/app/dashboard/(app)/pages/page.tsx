import { Pager, pageOf, sizeOf } from "@/dashboard/pager";
import { canEdit, link, one } from "@/dashboard/catalog";
import { fmtDate, getDash } from "@/dashboard/i18n";
import { Modal } from "@/dashboard/Modal";
import { savePage, saveAppUpdate, saveStoreLinks } from "@/dashboard/page-actions";
import { PendingLink, SubmitButton } from "@/dashboard/Pending";
import { requireAdmin } from "@/dashboard/session";
import type { SitePage } from "@/dashboard/types";
import { btnLime, btnSmall, CatalogForm, Chip, Field, InfoBanner, input, PageTitle, Table, td, th } from "@/dashboard/ui";

const PATH = "/dashboard/pages";
const area = `${input} h-auto min-h-72 py-3 leading-7`;

export default async function PagesPage({ searchParams }: PageProps<"/dashboard/pages">) {
  const { supabase, role } = await requireAdmin();
  const { t, lang } = await getDash();
  const sp = await searchParams;
  const edit = canEdit(role);
  const pg = pageOf(sp.page);
  const size = sizeOf(sp.size);

  // The list needs only the short columns; the 60 KB bodies are loaded for the one page being edited.
  const { data, count } = await supabase.from("site_pages").select("slug,sort,title_ar,title_en,is_published,updated_at", { count: "exact" }).order("sort").range((pg - 1) * size, pg * size - 1);
  const pages = (data ?? []) as Omit<SitePage, "body_ar" | "body_en">[];
  const slug = one(sp.modal) === "page-edit" && /^[a-z0-9-]{1,60}$/i.test(one(sp.id)) ? one(sp.id) : "";
  const { data: full } = slug ? await supabase.from("site_pages").select("*").eq("slug", slug).maybeSingle() : { data: null };
  const page = (full ?? undefined) as SitePage | undefined;
  const { data: config } = await supabase.from("app_config").select("value").eq("key", "app_update").maybeSingle();
  const links = (config?.value ?? {}) as Record<string, string | null>;
  const stores = one(sp.stores);
  const update = one(sp.update);
  const canForce = role === "owner" || role === "admin";

  return (
    <>
      <PageTitle sub={t.pages.sub}>{t.pages.title}</PageTitle>
      <InfoBanner>{t.pages.info}</InfoBanner>
      <Table height="max-h-[28rem]" footer={<Pager size={size} page={pg} total={count ?? pages.length} base={PATH} />}>
        <thead>
          <tr>
            <th className={th}>{t.pages.page}</th>
            <th className={th}>{t.pages.updated}</th>
            <th className={th} />
          </tr>
        </thead>
        <tbody>
          {pages.map((p) => (
            <tr key={p.slug}>
              <td className={td}>
                <span className="font-semibold">{lang === "ar" ? p.title_ar : p.title_en}</span>{" "}
                <span className="text-xs text-d-muted" dir="ltr">/{p.slug}</span>{" "}
                {!p.is_published && <Chip tone="amber">{t.pages.hidden}</Chip>}
              </td>
              <td className={td}>{fmtDate(lang, p.updated_at)}</td>
              <td className={`${td} text-end`}>
                <PendingLink href={link(PATH, { modal: "page-edit", id: p.slug })} className={btnSmall}>{edit ? t.catalog.edit : t.catalog.view}</PendingLink>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <form action={saveStoreLinks} className="mt-6 grid gap-3 rounded-3xl border border-d-line bg-d-card p-5">
        <h2 className="text-lg font-bold">{t.pages.storeTitle}</h2>
        <p className="text-xs leading-5 text-d-muted">{t.pages.storeHint}</p>
        {([["ios", "ios_url", t.pages.ios], ["android", "android_url", t.pages.android], ["gallery", "gallery_url", t.pages.gallery]] as const).map(([name, key, label]) => (
          <Field key={name} label={label}>
            <input name={name} type="text" inputMode="url" dir="ltr" maxLength={300} placeholder="https://" defaultValue={links[key] ?? ""} disabled={!edit} className={input} />
          </Field>
        ))}
        {stores && <p role="status" className={`text-sm font-semibold ${stores === "saved" ? "text-d-teal" : "text-d-danger"}`}>{stores === "saved" ? t.pages.storeSaved : `${t.pages.storeError} ${one(sp.why)}`}</p>}
        {edit && <SubmitButton className={`${btnLime} justify-self-start`}>{t.pages.storeSave}</SubmitButton>}
      </form>

      {canForce && (
        <form action={saveAppUpdate} className="mt-6 grid gap-3 rounded-3xl border border-d-line bg-d-card p-5">
          <h2 className="text-lg font-bold">{t.pages.updTitle}</h2>
          <p className="text-xs leading-5 text-d-muted">{t.pages.updHint}</p>
          <Field label={t.pages.minVersion}>
            <input name="min_version" dir="ltr" required pattern="[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}" defaultValue={links.min_version ?? "0.0.0"} className={input} />
          </Field>
          <Field label={t.pages.requiredAfter}>
            <input name="required_after" type="date" dir="ltr" defaultValue={links.required_after ?? ""} className={input} />
          </Field>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="confirm" value="1" /> {t.pages.confirmStores}
          </label>
          {update && <p role="status" className={`text-sm font-semibold ${update === "saved" ? "text-d-teal" : "text-d-danger"}`}>{update === "saved" ? t.pages.updSaved : t.pages.updError}</p>}
          <SubmitButton className={`${btnLime} justify-self-start`}>{t.pages.updSave}</SubmitButton>
        </form>
      )}

      {page && (
        <Modal title={`${t.pages.modalEdit}: ${lang === "ar" ? page.title_ar : page.title_en}`} closeHref={PATH} closeLabel={t.catalog.close}>
          <CatalogForm action={savePage} list={PATH} here={link(PATH, { modal: "page-edit", id: page.slug })} id={page.slug} edit={edit} err={one(sp.err)} t={t}>
            <p className="text-xs leading-5 text-d-muted">{t.pages.bodyHint}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label={t.pages.titleAr}><input name="title_ar" required maxLength={80} defaultValue={page.title_ar} className={input} /></Field>
              <Field label={t.pages.titleEn}><input name="title_en" dir="ltr" required maxLength={80} defaultValue={page.title_en} className={input} /></Field>
            </div>
            <Field label={t.pages.bodyAr}><textarea name="body_ar" maxLength={60000} defaultValue={page.body_ar} className={area} /></Field>
            <Field label={t.pages.bodyEn}><textarea name="body_en" dir="ltr" maxLength={60000} defaultValue={page.body_en} className={area} /></Field>
            <label className="flex items-center justify-between text-sm font-semibold">
              {t.pages.published}
              <input type="checkbox" name="is_published" defaultChecked={page.is_published} className="size-5 accent-d-teal" />
            </label>
            <a href={`/${lang}/${page.slug}`} target="_blank" rel="noreferrer" className="text-sm font-semibold text-d-teal underline">{t.pages.open}</a>
          </CatalogForm>
        </Modal>
      )}
    </>
  );
}
