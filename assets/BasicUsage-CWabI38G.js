import{n as e,r as t}from"./rolldown-runtime-BLXQ4ufn.js";import{O as n,et as r,it as i}from"../index.DGbpETPI.js";import{t as a}from"./Popover-BXgSMNBA.js";import{t as o}from"./CodeBlock-BGueewEj.js";import{t as s}from"./ComponentDemo-JrkhTVdS.js";var c=t(i(),1),l=[{label:`Apple`,value:`apple`},{label:`Banana`,value:`banana`},{label:`Cherry`,value:`cherry`},{label:`Dragonfruit`,value:`dragonfruit`},{label:`Elderberry`,value:`elderberry`},{label:`Fig`,value:`fig`},{label:`Grape`,value:`grape`},{label:`Honeydew`,value:`honeydew`}],u=[{label:`Red`,value:`red`},{label:`Blue`,value:`blue`},{label:`Green`,value:`green`},{label:`Yellow`,value:`yellow`},{label:`Purple`,value:`purple`},{label:`Orange`,value:`orange`}],d=[{label:`Fruits`,items:[{label:`Apple`,value:`apple`},{label:`Banana`,value:`banana`},{label:`Cherry`,value:`cherry`}]},{label:`Vegetables`,items:[{label:`Carrot`,value:`carrot`},{label:`Broccoli`,value:`broccoli`},{label:`Spinach`,value:`spinach`}]}],f=[{label:`Apple`,value:`apple`},{label:`Banana`,value:`banana`},{label:`Cherry`,value:`cherry`},{label:`Carrot`,value:`carrot`},{label:`Broccoli`,value:`broccoli`},{label:`Spinach`,value:`spinach`}],p=e({default:()=>g}),m=r(),h=`const [isOpen, setIsOpen] = useState(false);
const [selected, setSelected] = useState<ListItem | null>(null);
const triggerRef = useRef<HTMLButtonElement>(null);

<Button ref={triggerRef} onClick={() => setIsOpen(!isOpen)}>
  {selected ? selected.label : 'Pick a fruit'}
</Button>

<Popover
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  triggerElement={triggerRef.current}
  items={fruitItems}
  onSelect={(item) => {
    setSelected(item);
    setIsOpen(false);
  }}
  selectedIndex={fruitItems.findIndex(
    (i) => i.value === selected?.value
  )}
/>`,g=()=>{let[e,t]=(0,c.useState)(!1),[r,i]=(0,c.useState)(null),u=(0,c.useRef)(null);return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(s,{title:`Simple popover with selectable items`,description:`Click the button to open a popover list and select an item.`,children:(0,m.jsxs)(`div`,{className:`flex flex-col items-center gap-3`,children:[(0,m.jsx)(`span`,{ref:u,children:(0,m.jsx)(n,{onClick:()=>t(!e),children:r?r.label:`Pick a fruit`})}),(0,m.jsx)(a,{isOpen:e,onClose:()=>t(!1),triggerElement:u.current,items:l,onSelect:e=>{i(e),t(!1)},selectedIndex:l.findIndex(e=>e.value===r?.value)}),r&&(0,m.jsxs)(`span`,{className:`text-sm opacity-70`,children:[`Selected: `,r.label]})]})}),(0,m.jsx)(`div`,{className:`mt-4`,children:(0,m.jsx)(o,{code:h})})]})};export{d as a,g as default,l as i,f as n,u as r,p as t};