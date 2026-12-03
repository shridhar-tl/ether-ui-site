import{n as e,r as t}from"./rolldown-runtime-BLXQ4ufn.js";import{F as n,P as r,et as i,it as a,tt as o,z as s}from"../index.DGbpETPI.js";import{t as c}from"./useStableId-BlAjsJ8d.js";import{a as l,n as u}from"./utils-BuSkC3QM.js";import{t as d}from"./CodeBlock-BGueewEj.js";import{t as f}from"./ComponentDemo-JrkhTVdS.js";import{t as p}from"./check-BeRKzo9B.js";import{t as m}from"./minus-BxvetHsL.js";import{t as h}from"./red-flag-tX7F9V2h.js";var g=t(a(),1),_=t(o(),1),v=i(),y=()=>{try{if(typeof process<`u`)return!1}catch{}return!0},b=(0,g.forwardRef)(({items:e,value:t,onChange:n,required:i=!1,id:a,disabled:o=!1,className:s,name:d,args:f,ariaLabel:p,...m},h)=>{let{styleProps:b,nativeProps:x}=l(m),S=c(`ui`),C=a||S,w=e.findIndex(e=>e.value===t),T=w>=0,E=T?e[w]:e[0];(0,g.useEffect)(()=>{y()&&t!==void 0&&!T&&console.warn(`[FluxoUI MultiStateCheckbox] value "${String(t)}" does not match any item in items[]. Falling back to first option.`)},[t,T]);let D=(t,r)=>{if(o)return;let i=e.length;if(i===0)return;let a=e[(w+t+i)%i];n&&n({event:r,value:a.value,name:d,args:f})},O=e=>{o||D(e.shiftKey?-1:1,e)},k=e=>{e.key===`ArrowRight`||e.key===`ArrowDown`?(e.preventDefault(),D(1,e)):(e.key===`ArrowLeft`||e.key===`ArrowUp`)&&(e.preventDefault(),D(-1,e))},A=u({...b,disabled:o},(0,_.default)(`eui-multistate-checkbox`,{"eui-multistate-checkbox-disabled":o},s)),j=(0,_.default)(`eui-multistate-checkbox-icon-box`,{"eui-multistate-checkbox-icon-box-empty":!E?.icon&&!E?.value}),M=E?.icon,N=e.length>=3,P=E?.label||`None selected`;return(0,v.jsxs)(`button`,{...x,ref:h,id:C,type:`button`,onClick:e=>{x.onClick?.(e),O(e)},onKeyDown:e=>{x.onKeyDown?.(e),k(e)},disabled:o,className:A,...N?{}:{"aria-checked":T&&w>0?`true`:w===0?`false`:`mixed`,role:`checkbox`},"aria-label":p||P,children:[(0,v.jsx)(`div`,{className:j,children:!!M&&(0,v.jsx)(r,{icon:M,className:`w-3 h-3`})}),(0,v.jsx)(`span`,{className:`eui-multistate-checkbox-label`,children:E?.label||`Select option`}),(0,v.jsx)(`input`,{type:`hidden`,name:d,value:E?.value?.toString()||``,required:i})]})}),x=[{value:null,label:`No Selection`,icon:void 0},{value:`yes`,label:`Yes`,icon:p},{value:`no`,label:`No`,icon:m}],S=[{value:null,label:`No Priority`,icon:void 0},{value:`low`,label:`Low`,icon:s},{value:`medium`,label:`Medium`,icon:n},{value:`high`,label:`High`,icon:h}],C=[{value:`pending`,label:`Pending`,icon:s},{value:`approved`,label:`Approved`,icon:p},{value:`rejected`,label:`Rejected`,icon:m},{value:`flagged`,label:`Flagged`,icon:h}],w=e({default:()=>E}),T=`import { MultiStateCheckbox } from 'fluxo-ui';

const states = [
  { value: null, label: 'No Selection', icon: undefined },
  { value: 'yes', label: 'Yes', icon: CheckIcon },
  { value: 'no', label: 'No', icon: MinusIcon },
];

function MyComponent() {
  const [value, setValue] = useState(null);

  return (
    <MultiStateCheckbox
      items={states}
      value={value}
      onChange={(e) => setValue(e.value)}
    />
  );
}`,E=()=>{let[e,t]=(0,g.useState)(null);return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(f,{title:`Basic MultiStateCheckbox`,children:(0,v.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,v.jsx)(b,{items:x,value:e,onChange:e=>t(e.value)}),(0,v.jsxs)(`p`,{className:`text-sm text-gray-500`,children:[`Current value: `,(0,v.jsx)(`strong`,{children:e===null?`null`:String(e)})]})]})}),(0,v.jsx)(`div`,{className:`mt-4`,children:(0,v.jsx)(d,{title:`Basic Example`,code:T})})]})};export{b as a,E as default,S as i,C as n,x as r,w as t};