import"./rolldown-runtime-BLXQ4ufn.js";import{A as e,M as t,N as n,rt as r,st as i}from"../index.BF4D_GjB.js";import{t as a}from"./CodeBlock-C_lzLmq5.js";import{t as o}from"./ComponentDemo-DrRPdujy.js";i();var s=r(),c=`import { showTooltip, hideTooltip } from 'fluxo-ui';

<Button
  onMouseEnter={(e) => showTooltip(e, 'Hello, I am a tooltip!')}
  onMouseLeave={() => hideTooltip({ timeout: 0 })}
>
  Hover me
</Button>`,l=()=>(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(o,{title:`Simple string tooltip`,children:(0,s.jsx)(e,{variant:`primary`,onMouseEnter:e=>n(e,`Hello, I am a tooltip!`),onMouseLeave:()=>t({timeout:0}),children:`Hover me`})}),(0,s.jsx)(`div`,{className:`mt-4`,children:(0,s.jsx)(a,{code:c})})]});export{l as default};