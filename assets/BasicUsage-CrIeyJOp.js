import"./rolldown-runtime-BLXQ4ufn.js";import{rt as e,st as t}from"../index.BF4D_GjB.js";import{t as n}from"./EmptyState-Dkcrwq7c.js";import{t as r}from"./CodeBlock-C_lzLmq5.js";import{t as i}from"./ComponentDemo-DrRPdujy.js";t();var a=e(),o=`import { EmptyState } from 'fluxo-ui';

<EmptyState
  title="No items yet"
  description="Get started by creating your first item."
  action={{ label: 'Create item', onClick: () => {} }}
  secondaryAction={{ label: 'Learn more', href: '#' }}
/>`,s=()=>(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(i,{title:`Default Empty State`,description:`Title + description + primary and secondary actions.`,children:(0,a.jsx)(n,{title:`No items yet`,description:`Get started by creating your first item.`,action:{label:`Create item`,onClick:()=>alert(`Create clicked`)},secondaryAction:{label:`Learn more`,onClick:()=>alert(`Learn clicked`)}})}),(0,a.jsx)(`div`,{className:`mt-4`,children:(0,a.jsx)(r,{code:o,language:`tsx`})})]});export{s as default};