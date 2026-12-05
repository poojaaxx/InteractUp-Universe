import { test, expect } from "@playwright/test";
import { connectAccount } from "@/features/account/sync";
import { persistPreferences } from "@/features/discovery/preferences";
import { accountRecord, accountSnapshot, clearAccountMemory, writeAccountRecord } from "@/features/account/channel";
import { emptyRecord } from "@/features/growth/model";
const owner="00000000-0000-4000-8000-000000000001",preferences={goal:"confidence",audience:"all",filter:"all",initiative:null};
test("mock adapter serializes writes, reports conflicts, retains unsaved work and never stores account data locally",async()=>{
 const oldWindow=globalThis.window,oldDocument=globalThis.document,oldFetch=globalThis.fetch,oldBroadcast=globalThis.BroadcastChannel;
 const target=new EventTarget();Object.assign(globalThis,{window:target,document:Object.assign(new EventTarget(),{hidden:false}),BroadcastChannel:undefined});
 let revision=4,fail=false,puts=0;const requests:Record<string,unknown>[]=[];
 globalThis.fetch=async(_input,init)=>{if(init?.method==="PUT"){puts++;const body=JSON.parse(String(init.body));requests.push(body);if(fail)return Response.json({error:"Account changed elsewhere"},{status:409});revision++;return Response.json({revision});}return Response.json({user:{id:owner},record:emptyRecord,preferences,revision});};
 const dispose=connectAccount();try{
  await expect.poll(()=>accountSnapshot().mode).toBe("account");expect(accountRecord()).toEqual(emptyRecord);
  persistPreferences({goal:"ideas",audience:"founders",filter:"all",initiative:null});await new Promise(resolve=>setTimeout(resolve,150));expect(puts).toBe(0);
  writeAccountRecord({...emptyRecord,saved:[{initiative:"fluency",at:"2026-12-01T00:00:00Z"}]});writeAccountRecord({...emptyRecord,saved:[{initiative:"connect",at:"2026-12-01T00:00:00Z"}]});await expect.poll(()=>accountSnapshot().pending).toBe(false);expect(puts).toBe(1);expect(requests[0].accountId).toBe(owner);expect(requests[0].revision).toBe(4);
  fail=true;writeAccountRecord({...emptyRecord,reflections:[{id:"private",text:"Synthetic private draft",createdAt:"2026-12-01T00:00:00Z",updatedAt:"2026-12-01T00:00:00Z",goal:"ideas",audience:"all"}]});await expect.poll(()=>accountSnapshot().message).toContain("Account changed elsewhere");expect(accountRecord()?.reflections[0].text).toBe("Synthetic private draft");expect(accountSnapshot().pending).toBe(true);
  fail=false;target.dispatchEvent(new Event("interactup:account-reload"));await expect.poll(()=>accountSnapshot().pending).toBe(false);expect(accountRecord()?.reflections).toEqual([]);
 }finally{dispose();Object.assign(globalThis,{window:oldWindow,document:oldDocument,fetch:oldFetch,BroadcastChannel:oldBroadcast});}
});
test("mock adapter clears private records on expired sessions instead of leaking to guest mode",async()=>{
 const original={window:globalThis.window,document:globalThis.document,fetch:globalThis.fetch,BroadcastChannel:globalThis.BroadcastChannel};Object.assign(globalThis,{window:new EventTarget(),document:Object.assign(new EventTarget(),{hidden:false}),BroadcastChannel:undefined});
 globalThis.fetch=async(_input,init)=>init?.method==="PUT"?Response.json({error:"Session expired"},{status:401}):Response.json({user:{id:owner},record:{...emptyRecord,reflections:[{id:"note",text:"Synthetic private note",createdAt:"2026-12-01T00:00:00Z",updatedAt:"2026-12-01T00:00:00Z",goal:"ideas",audience:"all"}]},preferences,revision:0});
 const dispose=connectAccount();try{await expect.poll(()=>accountSnapshot().mode).toBe("account");writeAccountRecord(emptyRecord);await expect.poll(()=>accountSnapshot().mode).toBe("expired");expect(accountRecord()).toBeNull();expect(accountSnapshot().userId).toBe("");}finally{clearAccountMemory();dispose();Object.assign(globalThis,original);}
});

test("guest bootstrap discovers a missing session without calling a protected endpoint",async()=>{
 const original={window:globalThis.window,document:globalThis.document,fetch:globalThis.fetch,BroadcastChannel:globalThis.BroadcastChannel};Object.assign(globalThis,{window:new EventTarget(),document:Object.assign(new EventTarget(),{hidden:false}),BroadcastChannel:undefined});
 const paths:string[]=[];globalThis.fetch=async input=>{paths.push(String(input));return Response.json({authenticated:false});};
 const dispose=connectAccount();try{await expect.poll(()=>accountSnapshot().mode).toBe("guest");expect(paths).toEqual(["/api/account/bootstrap"]);expect(accountRecord()).toBeNull();}finally{dispose();Object.assign(globalThis,original);}
});

test("a late refresh response cannot overwrite newly confirmed account work",async()=>{
 const original={window:globalThis.window,document:globalThis.document,fetch:globalThis.fetch,BroadcastChannel:globalThis.BroadcastChannel};const target=new EventTarget();Object.assign(globalThis,{window:target,document:Object.assign(new EventTarget(),{hidden:false}),BroadcastChannel:undefined});
 let reads=0,finishRead:((response:Response)=>void)|undefined;
 globalThis.fetch=async(_input,init)=>{if(init?.method==="PUT")return Response.json({revision:5});reads++;if(reads===1)return Response.json({authenticated:true,user:{id:owner},record:emptyRecord,preferences,revision:4});return new Promise<Response>(resolve=>{finishRead=resolve;});};
 const dispose=connectAccount();try{await expect.poll(()=>accountSnapshot().mode).toBe("account");target.dispatchEvent(new Event("focus"));await expect.poll(()=>reads).toBe(2);writeAccountRecord({...emptyRecord,saved:[{initiative:"fluency",at:"2026-12-01T00:00:00Z"}]});await expect.poll(()=>accountSnapshot().revision).toBe(5);finishRead!(Response.json({authenticated:true,user:{id:owner},record:emptyRecord,preferences,revision:4}));await new Promise(resolve=>setTimeout(resolve,20));expect(accountSnapshot().revision).toBe(5);expect(accountRecord()?.saved).toHaveLength(1);}finally{dispose();Object.assign(globalThis,original);}
});
