import"./rolldown-runtime-BLXQ4ufn.js";import{A as e,O as t,et as n,it as r,j as i}from"../index.DGbpETPI.js";import{t as a}from"./CodeBlock-BGueewEj.js";import{t as o}from"./ComponentDemo-JrkhTVdS.js";r();var s=n(),c=`import { showTooltip, hideTooltip } from 'fluxo-ui';

<Button
  onMouseEnter={(e) => showTooltip(e, 'Hello, I am a tooltip!')}
  onMouseLeave={() => hideTooltip({ timeout: 0 })}
>
  Hover me
</Button>`,l=()=>(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(o,{title:`Simple string tooltip`,children:(0,s.jsx)(t,{variant:`primary`,onMouseEnter:e=>i(e,`Hello, I am a tooltip!`),onMouseLeave:()=>e({timeout:0}),children:`Hover me`})}),(0,s.jsx)(`div`,{className:`mt-4`,children:(0,s.jsx)(a,{code:c})})]});export{l as default};