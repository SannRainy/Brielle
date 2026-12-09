import{r as s,h as u,j as i}from"./app-DmWT81ab.js";/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),c=(...r)=>r.filter((e,a,t)=>!!e&&e.trim()!==""&&t.indexOf(e)===a).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var b={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=s.forwardRef(({color:r="currentColor",size:e=24,strokeWidth:a=2,absoluteStrokeWidth:t,className:o="",children:n,iconNode:p,...l},h)=>s.createElement("svg",{ref:h,...b,width:e,height:e,stroke:r,strokeWidth:t?Number(a)*24/Number(e):a,className:c("lucide",o),...l},[...p.map(([m,k])=>s.createElement(m,k)),...Array.isArray(n)?n:[n]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d=(r,e)=>{const a=s.forwardRef(({className:t,...o},n)=>s.createElement(g,{ref:n,iconNode:e,className:c(`lucide-${x(r)}`,t),...o}));return a.displayName=`${r}`,a};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],y=d("Moon",f);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],j=d("Sun",w);function A({language:r="id"}){const{appearance:e,updateAppearance:a}=u(),t=e==="dark"||e==="system"&&typeof window<"u"&&window.matchMedia("(prefers-color-scheme: dark)").matches,o=r==="en"?t?"Light":"Dark":t?"Terang":"Gelap",n=r==="en"?`Switch to ${t?"light":"dark"} mode`:`Aktifkan mode ${t?"terang":"gelap"}`;return i.jsxs("button",{type:"button",onClick:()=>a(t?"light":"dark"),className:"inline-flex h-10 items-center gap-2 border border-ink/20 bg-paper/80 px-3 text-[10px] font-semibold tracking-[0.12em] text-ink uppercase backdrop-blur transition hover:border-rust hover:text-rust","aria-label":n,title:n,children:[t?i.jsx(j,{size:16}):i.jsx(y,{size:16}),i.jsx("span",{className:"hidden sm:inline",children:o})]})}export{A,d as c};
