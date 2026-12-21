import { notFound } from "next/navigation";

// Any unknown /dashboard address lands on ../not-found.tsx instead of the bare black 404.
export default function Unknown() {
  notFound();
}
