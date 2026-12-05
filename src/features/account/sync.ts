"use client";
import type { GrowthRecord } from "@/features/growth/model";
import type { Preferences } from "@/features/discovery/preferences";
import { accountTabId, accountSnapshot, clearAccountMemory, setAccountState, setAccountWriter } from "./channel";
export type AccountData = { user: { id: string; email?: string }; record: GrowthRecord; preferences: Preferences; revision: number; displayName: string };
export async function accountFetch(path: string, body?: unknown, method = "POST") {
  const response = await fetch(`/api/account/${path}`, { method: body === undefined ? "GET" : method, credentials: "same-origin", cache: "no-store", headers: body === undefined ? {} : { "Content-Type": "application/json" }, ...(body !== undefined ? { body: JSON.stringify(body) } : {}) });
  const data = await response.json(); if (!response.ok) throw Object.assign(new Error(data.error || "Account request failed."), { status: response.status }); return data;
}
export function connectAccount() {
  let alive = true, busy = false, paused = false, revision = 0, owner = "", readSequence = 0, latest: { record: GrowthRecord; preferences: Preferences } | null = null;
  let timer: ReturnType<typeof setTimeout> | undefined;
  async function load() {
    if (busy || accountSnapshot().pending) return;
    const sequence = ++readSequence, startedRevision = revision;
    try { const data: AccountData & { authenticated?: boolean } = await accountFetch("bootstrap"); if (!alive || sequence !== readSequence || revision !== startedRevision || busy || accountSnapshot().pending) return; if(data.authenticated===false){latest=null;setAccountState({mode:owner?"expired":"guest",userId:"",pending:false,message:owner?"Session expired. Private account data was removed from this tab.":"Guest mode. Your progress stays in this browser."},null,null);owner="";return;} if (owner && owner !== data.user.id) latest = null; owner = data.user.id; revision = data.revision; paused = false; setAccountState({ mode: "account", userId: owner, revision, message: "Account data loaded. Existing guest data has not been imported.", pending: false }, data.record, data.preferences); }
    catch (error) { if (!alive) return; const status = (error as { status?: number }).status; latest = null; if (status === 401) { setAccountState({ mode: owner ? "expired" : "guest", userId: "", pending: false, message: owner ? "Session expired. Account data was removed from this tab. Sign in again; unsaved account changes were not copied into guest storage." : "Guest mode. Your progress stays in this browser." }, null, null); owner = ""; } else setAccountState({ mode: "guest", userId: "", pending: false, message: "Account connection unavailable. Working in local guest mode; no account save is confirmed." }, null, null); }
  }
  async function flush() {
    if (!alive || busy || paused || !latest) return;
    const next = latest; latest = null; busy = true; const mutationId = crypto.randomUUID();
    try { const data = await accountFetch("state", { ...next, accountId: owner, revision, mutationId }, "PUT"); if (!alive) return; revision = data.revision; setAccountState({ revision, pending: !!latest, message: latest ? "Saving account changes…" : "Saved to your account." }); }
    catch (error) { if (!alive) return; const status = (error as { status?: number }).status; paused = true; latest ||= next; if (status === 401) { latest = null; owner = ""; setAccountState({ mode: "expired", userId: "", pending: false, message: "Session expired. Sign in again. Unsaved account work was not uploaded or copied to guest storage." }, null, null); } else setAccountState({ pending: true, message: `${(error as Error).message} Unsaved work remains only in this tab. Use Account to export it or explicitly discard it and reload.` }); }
    finally { busy = false; if (alive && latest && !paused) void flush(); }
  }
  setAccountState({ mode: "loading", message: "Checking account mode…" });
  setAccountWriter((record, preferences) => { latest = { record, preferences }; setAccountState({ pending: true, message: "Saving account changes…" }); clearTimeout(timer); timer = setTimeout(() => void flush(), 100); });
  const refresh = () => {
    if(document.hidden)return;
    if(!accountSnapshot().pending){void load();return;}
    // Even a conflicting/unsaved tab must detect a signed-out or different user.
    void accountFetch("bootstrap").then((data:AccountData&{authenticated?:boolean})=>{if(!alive)return;if(data.authenticated===false){latest=null;paused=true;owner="";setAccountState({mode:"expired",userId:"",pending:false,message:"Session expired. Private account data was removed from this tab. Sign in again."},null,null);return;}if(owner&&data.user.id!==owner){latest=null;clearAccountMemory();location.reload();}}).catch(error=>{if(alive&&error.status===401){latest=null;paused=true;owner="";setAccountState({mode:"expired",userId:"",pending:false,message:"Session expired. Private account data was removed from this tab. Sign in again."},null,null);}});
  };
  const discard = () => { if (busy) return; latest = null; paused = false; setAccountState({ pending: false }); void load(); };
  const sessionChannel = typeof BroadcastChannel!=="undefined"?new BroadcastChannel("interactup-account-session"):null;
  if(sessionChannel)sessionChannel.onmessage=event=>{if(event.data?.source===accountTabId())return;clearAccountMemory();location.reload();};
  const beforeUnload = (event: BeforeUnloadEvent) => { if (accountSnapshot().pending) event.preventDefault(); };
  window.addEventListener("focus", refresh); document.addEventListener("visibilitychange", refresh); window.addEventListener("interactup:account-reload", discard); window.addEventListener("beforeunload", beforeUnload);
  void load();
  return () => { alive = false; clearTimeout(timer); sessionChannel?.close(); setAccountWriter(null); clearAccountMemory(); window.removeEventListener("focus", refresh); document.removeEventListener("visibilitychange", refresh); window.removeEventListener("interactup:account-reload", discard); window.removeEventListener("beforeunload", beforeUnload); };
}
