import { site } from "@/lib/site";

// "Save contact" on the business card page: phones open this as a new contact.
export const dynamic = "force-static";

export function GET() {
  const card = ["BEGIN:VCARD", "VERSION:3.0", "N:;;;;", "FN:Bestim", "ORG:Bestim", `URL:${site.url}`, `EMAIL;TYPE=WORK:${site.email}`, "ADR;TYPE=WORK:;;;Obour City;Cairo;;Egypt", "END:VCARD", ""].join("\r\n");
  return new Response(card, { headers: { "Content-Type": "text/vcard; charset=utf-8", "Content-Disposition": 'attachment; filename="bestim.vcf"' } });
}
