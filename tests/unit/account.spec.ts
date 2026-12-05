import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { z } from "zod";
import { growthSchema, growthShape, preferencesSchema, requestSchema, requestShape, initiativeIds, contextSchema } from "@/features/account/validation";
import { emptyRecord, type GrowthRecord } from "@/features/growth/model";
import { initiatives, programmeTypes } from "@/features/discovery/content";
import { mergeLocalProgress } from "@/features/account/import";
import { safeDestination } from "@/lib/security/redirect";
const at = "2026-12-01T10:00:00.000Z";
test("strict validation rejects unlock flags, ownership payloads, malformed identifiers and future events", () => {
  expect(growthSchema.safeParse(emptyRecord).success).toBe(true);
  for(const patch of [{milestones:["all"]},{user_id:"someone"},{events:[{id:"practice:fake",kind:"practice",at}]},{events:[{id:"review:unknown",kind:"review",initiative:"unknown",at}]},{events:[{id:"direction:ideas",kind:"direction",goal:"ideas",at:null}]},{events:[{id:"practice:legacy",kind:"legacy-practice",at}]},{events:[{id:"direction:ideas",kind:"direction",goal:"ideas",at:"2099-01-01T00:00:00Z"}]}])expect(growthSchema.safeParse({...emptyRecord,...patch}).success).toBe(false);
});
test("unknown legacy dates survive and canonical event IDs deduplicate",()=>{
 const e={id:"practice:legacy",kind:"legacy-practice" as const,at:null};expect(growthSchema.safeParse({...emptyRecord,events:[e]}).success).toBe(true);expect(growthSchema.safeParse({...emptyRecord,events:[e,e]}).success).toBe(false);
});
test("import excludes unconsented note text and preserves existing account collisions",()=>{
 const note={id:"note-1",text:"Account original",createdAt:at,updatedAt:at,goal:"ideas" as const,audience:"founders" as const};
 const account:GrowthRecord={...emptyRecord,reflections:[note],events:[{id:"reflection:note-1",kind:"reflection",at,reference:"note-1"}]};
 const local:GrowthRecord={...emptyRecord,reflections:[{...note,text:"Conflicting local text"},{...note,id:"note-2",text:"Local private text"}],events:[{id:"reflection:note-2",kind:"reflection",at,reference:"note-2"}]};
 expect(mergeLocalProgress(account,local,false,false)).toEqual(account);const merged=mergeLocalProgress(account,local,true,false);expect(merged.reflections[0].text).toBe("Account original");expect(merged.reflections).toHaveLength(2);expect(mergeLocalProgress(merged,local,true,false)).toEqual(merged);
});
test("plan replacement is explicit and merging cannot silently trim capacity",()=>{
 const context={goal:"ideas" as const,audience:"founders" as const,filter:"all" as const,initiative:null,q:"",type:"all",view:"auto",interests:[]};const plan={id:"account-plan",createdAt:at,context,initiative:null,reports:{}};
 const account:GrowthRecord={...emptyRecord,plan},local={...emptyRecord,plan:{...plan,id:"local-plan"}};
 expect(mergeLocalProgress(account,local,false,false).plan?.id).toBe("account-plan");expect(mergeLocalProgress(account,local,false,true).plan?.id).toBe("local-plan");
 const notes=Array.from({length:20},(_,i)=>({id:`note-${i}`,text:"A thought",createdAt:at,updatedAt:at,goal:"ideas" as const,audience:"founders" as const}));expect(growthSchema.safeParse(mergeLocalProgress({...emptyRecord,reflections:notes},{...emptyRecord,reflections:[{...notes[0],id:"extra"}]},true,false)).success).toBe(false);
});
test("request validation requires prototype consent, catalogue and organization boundaries",()=>{
 const payload={clientId:"00000000-0000-4000-8000-000000000001",kind:"participation",initiative:"fluency",name:"Synthetic Example",email:"example@example.test",organization:"",interest:"participation",message:"",acknowledged:true,website:""};
 expect(requestSchema.safeParse(payload).success).toBe(true);for(const patch of [{acknowledged:false},{user_id:"other"},{initiative:"fictional"},{kind:"company",initiative:null,organization:""},{website:"spam"},{message:"x".repeat(1001)}])expect(requestSchema.safeParse({...payload,...patch}).success).toBe(false);
});
test("redirect validation blocks external, protocol-relative, control and backslash redirects",()=>{
 for(const value of ["https://evil.test","//evil.test","/\\evil.test","/\nevil","/auth/confirm?token_hash=secret",null])expect(safeDestination(value)).toBe("/account");expect(safeDestination("/navigator?goal=ideas#plan")).toBe("/navigator?goal=ideas#plan");
});
test("SQL JSON schemas match the Zod source and catalogue version exactly",()=>{
 const sql=readFileSync("supabase/migrations/202612050001_account_foundation.sql","utf8");
 for(const [name,schema] of [["valid_growth_shape",growthShape],["valid_preferences",preferencesSchema],["valid_request_shape",requestShape]] as const){const expression=new RegExp(`create function public\\.${name}\\(value jsonb\\) returns boolean\\s+language sql immutable set search_path = '' as \\$\\$\\s+select [^;]*?jsonb_matches_schema\\('([\\s\\S]*?)'::json, value\\), false\\);\\s+\\$\\$;`);const literal=sql.match(expression)?.[1];expect(literal,`${name}: valid SQL dollar quoting and schema`).toBeTruthy();expect(JSON.parse(literal!.replaceAll("''","'"))).toEqual(z.toJSONSchema(schema,{target:"draft-7"}));}
 expect([...initiativeIds].sort()).toEqual(initiatives.map(i=>i.id).sort());for(const item of programmeTypes)expect(contextSchema.safeParse({goal:"ideas",audience:"all",filter:"all",initiative:null,q:"",type:item.id,view:"auto",interests:[]}).success).toBe(true);
});
