import{n as e,r as t}from"./rolldown-runtime-BLXQ4ufn.js";import{et as n,it as r}from"../index.DGbpETPI.js";import{t as i}from"./Dropdown-BkWxVaFM.js";import{t as a}from"./field-label-Djawl0iV.js";import{t as o}from"./CodeBlock-BGueewEj.js";import{t as s}from"./ComponentDemo-JrkhTVdS.js";var c=t(r(),1),l=[{label:`Option 1`,value:`option1`},{label:`Option 2`,value:`option2`},{label:`Option 3`,value:`option3`},{label:`Disabled Option`,value:`disabled`,disabled:!0},{label:`Option 4`,value:`option4`},{label:`Option 5`,value:`option5`},{label:`Option 6`,value:`option6`},{label:`Option 7`,value:`option7`},{label:`Option 8`,value:`option8`},{label:`Option 9`,value:`option9`},{label:`Option 10`,value:`option10`},{label:`Option 11`,value:`option11`},{label:`Option 12`,value:`option12`},{label:`Option 13`,value:`option13`},{label:`Option 14`,value:`option14`}],u=[{label:`React`,value:`react`},{label:`Vue.js`,value:`vue`},{label:`Angular`,value:`angular`},{label:`Svelte`,value:`svelte`},{label:`Next.js`,value:`nextjs`},{label:`Nuxt.js`,value:`nuxtjs`},{label:`Gatsby`,value:`gatsby`}],d=[{label:`United States`,value:`us`},{label:`Canada`,value:`ca`},{label:`United Kingdom`,value:`uk`},{label:`Germany`,value:`de`},{label:`France`,value:`fr`},{label:`Japan`,value:`jp`},{label:`Australia`,value:`au`}],f=[{label:`Frontend`,items:[{label:`React`,value:`react`},{label:`Vue.js`,value:`vue`},{label:`Angular`,value:`angular`},{label:`Svelte`,value:`svelte`}]},{label:`Backend`,items:[{label:`Node.js`,value:`nodejs`},{label:`Django`,value:`django`},{label:`Spring Boot`,value:`spring`},{label:`Laravel`,value:`laravel`}]},{label:`Mobile`,items:[{label:`React Native`,value:`react-native`},{label:`Flutter`,value:`flutter`},{label:`Swift`,value:`swift`,disabled:!0}]}],p=[{name:`United States`,code:`US`},{name:`Canada`,code:`CA`},{name:`United Kingdom`,code:`UK`},{name:`Germany`,code:`DE`},{name:`France`,code:`FR`}],m=e({default:()=>v}),h=n(),g=a(i),_=`import { Dropdown } from 'fluxo-ui';

function MyComponent() {
  const [value, setValue] = useState('');

  const options = [
    { label: 'Option 1', value: 'option1' },
    { label: 'Option 2', value: 'option2' },
    { label: 'Option 3', value: 'option3' },
    { label: 'Disabled Option', value: 'disabled', disabled: true }
  ];

  return (
    <Dropdown
      label="Select an option"
      placeholder="Choose one..."
      options={options}
      value={value}
      onChange={setValue}
    />
  );
}`,v=()=>{let[e,t]=(0,c.useState)(``);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(s,{title:`Basic Dropdown`,children:(0,h.jsx)(`div`,{className:`w-full max-w-sm`,children:(0,h.jsx)(g,{label:`Select an option`,placeholder:`Choose one...`,options:l,value:e,onChange:e=>t(e.value)})})}),(0,h.jsx)(`div`,{className:`mt-4`,children:(0,h.jsx)(o,{title:`Basic Example`,code:_})})]})};export{u as a,v as default,p as i,l as n,f as o,d as r,m as t};