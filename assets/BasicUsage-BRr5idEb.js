import{n as e,r as t}from"./rolldown-runtime-BLXQ4ufn.js";import{et as n,it as r}from"../index.DGbpETPI.js";import{t as i}from"./Multiselect-CfBt-yge.js";import{t as a}from"./field-label-Djawl0iV.js";import{t as o}from"./CodeBlock-BGueewEj.js";import{t as s}from"./ComponentDemo-JrkhTVdS.js";var c=t(r(),1),l=[{label:`React`,value:`react`},{label:`Vue.js`,value:`vue`},{label:`Angular`,value:`angular`},{label:`Svelte`,value:`svelte`},{label:`TypeScript`,value:`typescript`},{label:`JavaScript`,value:`javascript`},{label:`Next.js`,value:`nextjs`},{label:`Nuxt.js`,value:`nuxtjs`}],u=[{label:`Red`,value:`red`},{label:`Blue`,value:`blue`},{label:`Green`,value:`green`},{label:`Yellow`,value:`yellow`},{label:`Purple`,value:`purple`},{label:`Orange`,value:`orange`}],d=[{label:`HTML`,value:`html`},{label:`CSS`,value:`css`},{label:`JavaScript`,value:`javascript`},{label:`React`,value:`react`},{label:`Node.js`,value:`nodejs`},{label:`Python`,value:`python`},{label:`SQL`,value:`sql`},{label:`Git`,value:`git`}],f=[{label:`Frontend`,items:[{label:`React`,value:`react`},{label:`Vue.js`,value:`vue`},{label:`Angular`,value:`angular`},{label:`Svelte`,value:`svelte`}]},{label:`Backend`,items:[{label:`Node.js`,value:`nodejs`},{label:`Django`,value:`django`},{label:`Spring Boot`,value:`spring`},{label:`Laravel`,value:`laravel`}]},{label:`Mobile`,items:[{label:`React Native`,value:`react-native`},{label:`Flutter`,value:`flutter`},{label:`Swift`,value:`swift`,disabled:!0}]}],p=[{name:`United States`,code:`US`},{name:`Canada`,code:`CA`},{name:`United Kingdom`,code:`UK`},{name:`Germany`,code:`DE`},{name:`France`,code:`FR`}],m=e({default:()=>v}),h=n(),g=a(i),_=`import { Multiselect } from 'fluxo-ui';

function MyComponent() {
  const [values, setValues] = useState(['react', 'typescript']);

  const options = [
    { label: 'React', value: 'react' },
    { label: 'Vue.js', value: 'vue' },
    { label: 'Angular', value: 'angular' },
    { label: 'TypeScript', value: 'typescript' },
    // ... more options
  ];

  return (
    <Multiselect
      label="Technologies"
      placeholder="Select technologies..."
      options={options}
      value={values}
      onChange={setValues}
    />
  );
}`,v=()=>{let[e,t]=(0,c.useState)([`react`,`typescript`]);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(s,{title:`Basic Multiselect`,children:(0,h.jsx)(`div`,{className:`w-full max-w-sm`,children:(0,h.jsx)(g,{label:`Technologies`,placeholder:`Select technologies...`,options:l,value:e,onChange:e=>t(e.value)})})}),(0,h.jsx)(`div`,{className:`mt-4`,children:(0,h.jsx)(o,{title:`Basic Example`,code:_})})]})};export{d as a,v as default,f as i,u as n,p as r,m as t};