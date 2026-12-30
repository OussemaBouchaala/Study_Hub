import fs from "node:fs"; import vm from "node:vm"; import path from "node:path";
const [,, root, s, out] = process.argv; const strip=t=>String(t).replace(/<svg[\s\S]*?<\/svg>/g,"[svg]").replace(/<[^>]*>/g,"").replace(/\s+/g," ").trim();
const g={console};g.window=g;vm.createContext(g);let txt="";
const fr=v=>{ if(v==null||typeof v==="boolean")return ""; if(typeof v!=="object")return strip(v); if(Array.isArray(v))return v.map(fr).filter(Boolean).join(" | "); if(v.fr!==undefined||v.en!==undefined)return fr(v.fr??v.en); return Object.entries(v).filter(([k])=>!/^(t|id|src|img|type|sim|credit|audio)$/.test(k)).map(([k,x])=>k+": "+fr(x)).filter(x=>!/: $/.test(x)).join("; ");};
g.SHContent={page:(k,p)=>{txt+="\n\n### "+k+"\n"+p.blocks.map(b=>"["+b.t+"] "+fr(b)).join("\n");},glossary(){},cheat(){},cheatsheet(){}};
for(const f of fs.readdirSync(path.join(root,"assets/content",s)).filter(f=>/^m\d+\.js$/.test(f)).sort((a,b)=>a.slice(1).localeCompare(b.slice(1),"en",{numeric:true})))vm.runInContext(fs.readFileSync(path.join(root,"assets/content",s,f),"utf8"),g);
fs.writeFileSync(out,txt);console.log(s,txt.length);
