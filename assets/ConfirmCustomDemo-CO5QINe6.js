import"./rolldown-runtime-BLXQ4ufn.js";import{A as e,P as t,nt as n,ot as r}from"../index.BJB-UfOG.js";import{t as i}from"./CodeBlock-Bn18Xm9H.js";import{t as a}from"./ComponentDemo-DXN6ZPtK.js";r();var o=n(),s=[`topLeft`,`top`,`topRight`,`left`,`right`,`bottomLeft`,`bottom`,`bottomRight`],c=`Confirm.confirm(
  e.currentTarget as HTMLElement,
  'Submit the form? All data will be saved.',
  () => handleSubmit(),
  undefined,
  { title: 'Submit Form', confirmText: 'Submit', cancelText: 'Not yet', placement: 'topLeft' }
);`,l=()=>(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(a,{title:`Placement options`,description:`Click each button to see the popover in that position.`,children:(0,o.jsx)(`div`,{className:`flex gap-3 flex-wrap justify-center`,children:s.map(n=>(0,o.jsx)(e,{variant:`primary`,size:`sm`,onClick:e=>{t.confirm(e.currentTarget,`Submit the form? All data will be saved.`,()=>console.log(`Confirmed`),void 0,{title:`Submit Form`,confirmText:`Submit`,cancelText:`Not yet`,placement:n})},children:n},n))})}),(0,o.jsx)(`div`,{className:`mt-4`,children:(0,o.jsx)(i,{code:c})})]});export{l as default};