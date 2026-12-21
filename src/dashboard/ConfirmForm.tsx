"use client";
import type { ComponentProps } from "react";

// R3-025: a form that asks first. The browser's own question is enough for a rare admin action.
export function ConfirmForm({ ask, ...p }: ComponentProps<"form"> & { ask: string }) {
  return <form {...p} onSubmit={(e) => { if (!window.confirm(ask)) e.preventDefault(); }} />;
}
