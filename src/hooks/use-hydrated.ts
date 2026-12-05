"use client";
import { useSyncExternalStore } from "react";
const subscribe=()=>()=>{};
// A visible native field must not accept changes before React owns its events.
export function useHydrated(){return useSyncExternalStore(subscribe,()=>true,()=>false);}
