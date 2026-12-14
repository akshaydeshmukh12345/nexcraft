const fs=require('fs');
const files=['global.css','home.css','service-pages.css','business-pages.css'];
const all=new Map();
for(const f of files){const s=fs.readFileSync('client/src/styles/'+f,'utf8');
 for(const m of s.matchAll(/#([0-9A-Fa-f]{3,8})\b/g)){let h=m[1].toLowerCase();
  if(h.length===3)h=h.split('').map(c=>c+c).join('');
  if(h.length===8)h=h.slice(0,6);
  if(h.length!==6)continue;
  if(!all.has(h))all.set(h,{n:0,files:new Set()});
  const e=all.get(h);e.n++;e.files.add(f);}}
const rgb=h=>[0,2,4].map(i=>parseInt(h.slice(i,i+2),16));
function hsl(h){let [r,g,b]=rgb(h).map(v=>v/255);const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let hh=0,s=0,l=(mx+mn)/2;const d=mx-mn;
 if(d){s=l>0.5?d/(2-mx-mn):d/(mx+mn);
  if(mx===r)hh=((g-b)/d+(g<b?6:0));else if(mx===g)hh=(b-r)/d+2;else hh=(r-g)/d+4;hh*=60;}
 return {h:Math.round(hh),s:Math.round(s*100),l:Math.round(l*100)};}
function map(h){const {h:hu,s,l}=hsl(h);
 if(l>=85)return'#FFFFFF';
 if(s<=12){ if(l<=55)return'#17191C'; return l>=70?'#A8C9C8':'#17191C'; }
 if(hu>=20&&hu<=55&&s>=15&&l<85)return l<48?'#C2410C':l<62?'#E14E08':'#F45B0B';
 if(hu>=20&&hu<=55)return'#A8C9C8';
 if(hu>=80&&hu<=178){ if(l<=35)return'#17191C'; if(l<=47)return'#17191C'; return'#A8C9C8'; }
 if(l<=25)return'#17191C';
 if(hu>=255&&hu<=300)return'#A8C9C8';
 if(hu<20||hu>340)return'#F45B0B';
 return'#A8C9C8';
}
const out=[];
for(const [h,e] of all){const {h:hu,s,l}=hsl(h);out.push({h,hu,s,l,n:e.n,f:[...e.files].join(','),m:map(h)});}
out.sort((a,b)=>a.m.localeCompare(b.m)||b.n-a.n);
let last='';const counts={};
for(const r of out){if(r.m!==last){console.log('\n### -> '+r.m);last=r.m;} counts[r.m]=(counts[r.m]||0)+1; if(r.n>=2||['#a7a8ad','#a7a7a1','#829487','#b9c5ba','#516c5b','#526a5b','#536d60','#465b57','#39443e','#496b57'].includes('#'+r.h)) console.log(`#${r.h} h${r.hu} s${r.s} l${r.l} x${r.n} [${r.f}]`);}
console.log('\nSUMMARY',counts,'TOTAL',out.length);
