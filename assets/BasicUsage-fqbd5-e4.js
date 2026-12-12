import"./rolldown-runtime-BLXQ4ufn.js";import{A as e,M as t,N as n,nt as r,ot as i}from"../index.BJB-UfOG.js";import{t as a}from"./CodeBlock-Bn18Xm9H.js";import{t as o}from"./ComponentDemo-DXN6ZPtK.js";i();var s=r(),c=`import { showTooltip, hideTooltip } from 'fluxo-ui';

<Button
  onMouseEnter={(e) => showTooltip(e, 'Hello, I am a tooltip!')}
  onMouseLeave={() => hideTooltip({ timeout: 0 })}
>
  Hover me
</Button>`,l=()=>(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(o,{title:`Simple string tooltip`,children:(0,s.jsx)(e,{variant:`primary`,onMouseEnter:e=>n(e,`Hello, I am a tooltip!`),onMouseLeave:()=>t({timeout:0}),children:`Hover me`})}),(0,s.jsx)(`div`,{className:`mt-4`,children:(0,s.jsx)(a,{code:c})})]});export{l as default};