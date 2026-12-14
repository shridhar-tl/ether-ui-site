import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{it as t,n,rt as r,st as i}from"../index.BF4D_GjB.js";import{t as a}from"./ToggleButton-DKsKb9tf.js";import{t as o}from"./CodeBlock-C_lzLmq5.js";import{t as s}from"./ComponentDemo-DrRPdujy.js";var c=e(t(),1),l=e(i(),1),u=r(),d=`import { ToggleButton } from 'fluxo-ui';

function MyComponent() {
  const [checked, setChecked] = useState(false);

  return (
    <ToggleButton
      checked={checked}
      onChange={(e) => setChecked(e.value)}
    />
  );
}`,f=()=>{let{isDark:e}=n(),[t,r]=(0,l.useState)(!1);return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(s,{title:`Default Toggle Button`,children:(0,u.jsxs)(`div`,{className:`flex flex-col items-center gap-4`,children:[(0,u.jsx)(a,{checked:t,onChange:e=>r(e.value)}),(0,u.jsxs)(`p`,{className:(0,c.default)(`text-sm`,{"text-gray-400":e,"text-gray-600":!e}),children:[`Current state: `,t?`On`:`Off`]})]})}),(0,u.jsx)(`div`,{className:`mt-4`,children:(0,u.jsx)(o,{title:`Basic Example`,code:d})})]})};export{f as default};