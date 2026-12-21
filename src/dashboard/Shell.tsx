import { CreditCard, Activity, Bell, Bug, Car, FileText, Fuel, IdCard, Languages, Layers, LayoutDashboard, MapPin, List, ListChecks, LogOut, Mail, Plug, Sparkles, Users, WalletCards, Wrench } from "lucide-react";
import { cookies } from "next/headers";
import Image from "next/image";
import type { ReactNode } from "react";
import { setLang, signOut } from "./actions";
import { getDash } from "./i18n";
import { SubmitButton } from "./Pending";
import { Nav, type NavItem } from "./Nav";
import { SidebarToggle } from "./SidebarToggle";
import { Avatar } from "./ui";

const hideWhenCollapsed = "md:group-data-[collapsed=true]:hidden";

// White floating sidebar on computers (on the start side, collapsible to an icon rail), a top bar on phones.
export async function Shell({ email, role, children }: { email: string; role: string; children: ReactNode }) {
  const { lang, t } = await getDash();
  const collapsed = (await cookies()).get("dash_nav")?.value === "collapsed";
  const icon = { size: 20, strokeWidth: 1.8, "aria-hidden": true } as const;
  const items: NavItem[] = [
    { href: "/dashboard", label: t.nav.overview, icon: <LayoutDashboard {...icon} /> },
    { href: "/dashboard/users", label: t.nav.users, icon: <Users {...icon} /> },
    { href: "/dashboard/leads", label: t.nav.leads, icon: <Mail {...icon} /> },
    { href: "/dashboard/logs", label: t.nav.logs, icon: <List {...icon} /> },
    { href: "/dashboard/plans", label: t.nav.plans, icon: <WalletCards {...icon} /> },
    { href: "/dashboard/fuel", label: t.nav.fuel, icon: <Fuel {...icon} /> },
    { href: "/dashboard/places", label: t.nav.places, icon: <MapPin {...icon} /> },
    { href: "/dashboard/payments", label: t.nav.payments, icon: <CreditCard {...icon} /> },
    { href: "/dashboard/ai", label: t.nav.ai, icon: <Sparkles {...icon} /> },
    { href: "/dashboard/notifications", label: t.nav.notifications, icon: <Bell {...icon} /> },
    { heading: t.nav.content },
    { href: "/dashboard/cars", label: t.nav.cars, icon: <Car {...icon} /> },
    { href: "/dashboard/parts", label: t.nav.parts, icon: <Wrench {...icon} /> },
    { href: "/dashboard/types", label: t.nav.types, icon: <Layers {...icon} /> },
    { href: "/dashboard/pages", label: t.nav.pages, icon: <FileText {...icon} /> },
    { href: "/dashboard/card", label: t.nav.card, icon: <IdCard {...icon} /> },
    { heading: t.team.nav.heading },
    { href: "/dashboard/team", label: t.team.nav.overview, icon: <Activity {...icon} />, exact: true },
    { href: "/dashboard/team/bugs", label: t.team.nav.bugs, icon: <Bug {...icon} /> },
    { href: "/dashboard/team/tasks", label: t.team.nav.tasks, icon: <ListChecks {...icon} /> },
    { href: "/dashboard/team/connect", label: t.team.nav.connect, icon: <Plug {...icon} /> },
  ];
  const name = email.split("@")[0] || email;
  const roleLabel = (t.roles as Record<string, string>)[role] ?? role;
  const otherLang = lang === "ar" ? "en" : "ar";
  const row =
    "flex w-full items-center gap-3 rounded-full px-4 py-2.5 text-sm text-d-muted transition-colors hover:bg-d-paper hover:text-d-ink md:group-data-[collapsed=true]:justify-center md:group-data-[collapsed=true]:px-0";
  return (
    <div className="min-h-[125dvh] md:flex">
      <aside
        data-collapsed={collapsed}
        className="group flex shrink-0 flex-col gap-3 border-d-line bg-d-card p-4 shadow-card transition-[width] duration-200 max-md:border-b md:sticky md:top-3 md:m-3 md:me-0 md:h-[calc(125dvh-1.5rem)] md:rounded-[1.75rem] md:border md:w-70 md:gap-3 md:overflow-y-auto md:overflow-x-hidden md:px-5 md:py-4 md:[scrollbar-width:none] md:data-[collapsed=true]:w-21 md:data-[collapsed=true]:px-3"
      >
        <div className="flex items-center justify-between gap-2 md:group-data-[collapsed=true]:flex-col md:group-data-[collapsed=true]:gap-4">
          <Image src="/brand/logo-word.png" alt="Bestim" width={900} height={194} priority className={`h-6 w-auto md:ms-2 md:h-7 ${hideWhenCollapsed}`} />
          <Image
            src="/brand/logo-mark.png"
            alt="Bestim"
            width={512}
            height={401}
            priority
            className="hidden h-8 w-auto md:group-data-[collapsed=true]:block"
          />
          <SidebarToggle collapse={t.nav.collapse} expand={t.nav.expand} />
        </div>

        <Nav items={items} />

        <div className="flex flex-wrap items-center gap-x-1 gap-y-2 md:mt-auto md:flex-col md:flex-nowrap md:items-stretch md:gap-1 md:border-t md:border-d-line md:pt-5">
          <div
            title={`${email} · ${roleLabel}`}
            className="flex min-w-0 items-center gap-3 rounded-2xl bg-d-paper p-2.5 md:mb-2 md:group-data-[collapsed=true]:justify-center md:group-data-[collapsed=true]:bg-transparent md:group-data-[collapsed=true]:p-0"
          >
            <Avatar text={email} className="size-11 bg-lime text-lg text-ink" />
            <div className={`min-w-0 ${hideWhenCollapsed}`}>
              <p className="truncate text-sm font-bold">{name}</p>
              <p dir="ltr" className="break-all text-xs text-d-muted rtl:text-end">{email}</p>
              <span className="mt-1 inline-block rounded-full bg-lime px-2.5 py-0.5 text-[11px] font-semibold text-ink">{roleLabel}</span>
            </div>
          </div>
          <form action={setLang}>
            <input type="hidden" name="lang" value={otherLang} />
            <SubmitButton lang={otherLang} title={otherLang === "ar" ? "العربية" : "English"} className={row}>
              <Languages size={18} strokeWidth={1.8} aria-hidden="true" className="shrink-0" />
              <span className={hideWhenCollapsed}>{otherLang === "ar" ? "العربية" : "English"}</span>
            </SubmitButton>
          </form>
          <form action={signOut}>
            <SubmitButton title={t.nav.signOut} className={row}>
              <LogOut size={18} strokeWidth={1.8} aria-hidden="true" className="shrink-0 rtl:rotate-180" />
              <span className={hideWhenCollapsed}>{t.nav.signOut}</span>
            </SubmitButton>
          </form>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-4 md:p-10">
        <div className="mx-auto max-w-7xl">{children}</div>
      </main>
    </div>
  );
}
