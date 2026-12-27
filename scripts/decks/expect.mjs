// Lists every piece of portal content each deck must contain, for qa-decks.py.
const R = new URL("../../src/", import.meta.url).pathname;
const G={en:(await import(R+"guides/en.js")).default,fr:(await import(R+"guides/fr.js")).default};
const {localizeCurriculum}=await import(R+"curriculumFr.js");
const out={};
for(const lang of ["en","fr"]){ const C=localizeCurriculum(lang).CUR;
 for(const pk of ["p1","p2","p3","p4"]){ const e=[];
  for(const m of C[pk].modules){ const g=G[lang][m.id]; const add=(k,v)=>v&&e.push([m.id+":"+k,String(v).replace(/\*\*/g,"")]);
   add("title",m.title); add("def",g.def); g.outcomes.forEach((o,i)=>add("out"+i,o));
   g.concepts.forEach((c,i)=>{add("c"+i+".n",c.n);add("c"+i+".d",c.d);add("c"+i+".why",c.why);add("c"+i+".miss",c.miss)});
   g.examples.forEach((x,i)=>{add("e"+i+".t",x.t);add("e"+i+".scene",x.scene);add("e"+i+".first",x.first);add("e"+i+".better",x.better);x.changes.forEach((c,j)=>add("e"+i+".ch"+j,c))});
   g.steps.forEach((x,i)=>{add("s"+i+".do",x.do);add("s"+i+".how",x.how);add("s"+i+".time",x.time);add("s"+i+".done",x.done)});
   g.template.split("\n").forEach((l,i)=>l.trim()&&add("tpl"+i,l)); g.reflect.forEach((r,i)=>add("ref"+i,r)); add("checkpoint",g.checkpoint);
   g.vocab.forEach((v,i)=>{add("v"+i+".w",v.w);add("v"+i+".d",v.d);add("v"+i+".ex",v.ex);add("v"+i+".warn",v.warn)});
   m.dt.forEach((x,i)=>add("dt"+i,x)); m.ve.forEach((x,i)=>add("ve"+i,x)); m.rd.forEach((x,i)=>add("rd"+i,x.t)); add("cp",m.cp);
  } out[`${pk.slice(1)}-${lang}`]=e; } }
import { writeFileSync } from "node:fs";
writeFileSync(new URL("../../.decks-build/expect.json", import.meta.url), JSON.stringify(out));
console.log("expected content:", Object.values(out).reduce((a, e) => a + e.length, 0), "items");
