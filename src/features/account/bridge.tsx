"use client";
import { useEffect } from "react";
export function AccountBridge({ configured }: { configured: boolean }) {
  useEffect(() => { if (!configured) return; let dispose: (() => void) | undefined, cancelled = false; void import("./sync").then(module => { if (!cancelled) dispose = module.connectAccount(); }); return () => { cancelled = true; dispose?.(); }; }, [configured]);
  return null;
}
