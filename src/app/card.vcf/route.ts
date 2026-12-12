import { getCard } from "@/lib/card";

// "Save contact" on the business card: phones open this as a new contact.
export const dynamic = "force-dynamic";

const safe = (v: string) => v.replace(/[\r\n]+/g, " ").replace(/([\;,])/g, "\\$1");

export async function GET() {
  const c = await getCard();
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:;${safe(c.name_en)};;;`,
    `FN:${safe(c.name_en)}`,
    "ORG:Bestim",
    c.title_en && `TITLE:${safe(c.title_en)}`,
    c.phone && `TEL;TYPE=CELL:${c.phone.replace(/ /g, "")}`,
    c.email && `EMAIL:${c.email}`,
    c.website && `URL:${c.website}`,
    "END:VCARD",
  ].filter(Boolean); // drops the empty lines of fields nobody filled in
  const file = c.name_en.replace(/[^A-Za-z0-9]+/g, "-") || "Bestim";
  return new Response(`${lines.join("\r\n")}\r\n`, {
    headers: { "Content-Type": "text/vcard; charset=utf-8", "Content-Disposition": `attachment; filename="${file}.vcf"` },
  });
}
