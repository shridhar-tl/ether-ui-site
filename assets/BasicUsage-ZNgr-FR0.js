import{n as e,r as t}from"./rolldown-runtime-BLXQ4ufn.js";import{nt as n,ot as r}from"../index.BJB-UfOG.js";import{t as i}from"./Chips-C850ieuf.js";import{t as a}from"./CodeBlock-Bn18Xm9H.js";import{t as o}from"./ComponentDemo-DXN6ZPtK.js";var s=t(r(),1),c=`import { Chips } from 'fluxo-ui';

function MyComponent() {
  const [chips, setChips] = useState(['React', 'TypeScript']);

  return (
    <Chips
      value={chips}
      placeholder="Add tags..."
      onChange={(e) => setChips(e.value)}
    />
  );
}`,l=`import { Chips } from 'fluxo-ui';

function MyComponent() {
  const [chips, setChips] = useState([]);

  return (
    <Chips
      value={chips}
      placeholder="Max 5 tags, comma separated..."
      maxItems={5}
      separator=","
      allowDuplicates={false}
      onChange={(e) => setChips(e.value)}
    />
  );
}`,u=e({default:()=>f}),d=n(),f=()=>{let[e,t]=(0,s.useState)([`React`,`TypeScript`]),[n,r]=(0,s.useState)([`Apple`,`Banana`,`Cherry`]);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(`div`,{className:`grid gap-8`,children:[(0,d.jsx)(o,{title:`Basic Chips`,description:`Simple chips with add and remove functionality`,children:(0,d.jsx)(`div`,{className:`w-full max-w-96`,children:(0,d.jsx)(i,{value:e,placeholder:`Add programming languages...`,onChange:e=>t(e.value)})})}),(0,d.jsx)(o,{title:`Fruit Tags`,description:`Chips with custom placeholder and preset values`,children:(0,d.jsx)(`div`,{className:`w-full max-w-96`,children:(0,d.jsx)(i,{value:n,placeholder:`Add fruits...`,onChange:e=>r(e.value)})})})]}),(0,d.jsx)(`div`,{className:`mt-4`,children:(0,d.jsx)(a,{code:c,language:`typescript`})})]})};export{f as default,l as n,u as t};