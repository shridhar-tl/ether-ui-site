import{n as e,r as t}from"./rolldown-runtime-BLXQ4ufn.js";import{nt as n,ot as r}from"../index.BJB-UfOG.js";import{t as i}from"./RadioButton-CR60BCeo.js";import{t as a}from"./field-label-dXfZS7GL.js";import{t as o}from"./CodeBlock-Bn18Xm9H.js";import{t as s}from"./ComponentDemo-DXN6ZPtK.js";var c=t(r(),1),l=[{label:`Option 1`,value:`option1`},{label:`Option 2`,value:`option2`},{label:`Option 3`,value:`option3`},{label:`Disabled Option`,value:`disabled`,disabled:!0}],u=[{label:`Low`,value:`low`},{label:`Medium`,value:`medium`},{label:`High`,value:`high`}],d=e({default:()=>m}),f=n(),p=a(i),m=()=>{let[e,t]=(0,c.useState)(`option2`);return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(s,{title:`Basic Radio Button Group`,children:(0,f.jsx)(`div`,{className:`max-w-xs`,children:(0,f.jsx)(p,{label:`Choose an option`,items:l,value:e,onChange:e=>t(e.value)})})}),(0,f.jsx)(`div`,{className:`mt-4`,children:(0,f.jsx)(o,{title:`Basic Example`,code:`import { RadioButtonGroup } from 'fluxo-ui';

function MyComponent() {
  const [value, setValue] = useState('option2');

  const options = [
    { label: 'Option 1', value: 'option1' },
    { label: 'Option 2', value: 'option2' },
    { label: 'Option 3', value: 'option3' },
    { label: 'Disabled Option', value: 'disabled', disabled: true }
  ];

  return (
    <RadioButtonGroup
      label="Choose an option"
      items={options}
      value={value}
      onChange={setValue}
    />
  );
}`})})]})};export{m as default,u as n,d as t};