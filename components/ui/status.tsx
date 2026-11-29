import * as React from "react";
import { cn } from "@/lib/utils";

export function Alert({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div role="alert" className={cn("alert", className)} {...props} />;
}

export function LoadingState({ label = "Loading" }: { label?: string }) {
  return <div className="state-card" role="status" aria-live="polite"><span className="state-spinner" aria-hidden="true" />{label}</div>;
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return <div className="state-card"><strong>{title}</strong><span>{description}</span></div>;
}

export function ErrorState({ title = "Something went wrong", description = "Please try again." }: { title?: string; description?: string }) {
  return <div className="state-card state-error" role="alert"><strong>{title}</strong><span>{description}</span></div>;
}
