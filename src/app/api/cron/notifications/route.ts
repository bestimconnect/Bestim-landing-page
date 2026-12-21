import { deliver, serviceClient, type Message } from "@/dashboard/push";

// Called every 5 minutes by the database (migration *_qa_scheduled_notifications.sql). Only with the shared secret.
export const maxDuration = 60;

export async function POST(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) return new Response("Unauthorized", { status: 401 });
  const service = serviceClient();
  if (!service) return new Response("No server key", { status: 500 });
  const { data, error } = await service.rpc("claim_due_notifications");
  if (error) return new Response("Claim failed", { status: 500 });
  const due = (data ?? []) as (Message & { id: string; created_by: string | null })[];
  for (const s of due) {
    const r = await deliver(service, s, s.created_by, s.id);
    await service.from("admin_audit_log").insert({ admin_id: s.created_by, action: "send_push_scheduled", target: r.announcementId ?? s.id, detail: { schedule: s.id, sent: r.sent, failed: r.failed, error: r.error ?? null } });
  }
  return Response.json({ sent: due.length });
}
