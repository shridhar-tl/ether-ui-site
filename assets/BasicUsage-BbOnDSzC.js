import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{A as t,nt as n,ot as r}from"../index.BJB-UfOG.js";import{t as i}from"./Drawer-BfoaHalI.js";import{t as a}from"./CodeBlock-Bn18Xm9H.js";import{t as o}from"./ComponentDemo-DXN6ZPtK.js";var s=e(r(),1),c=n(),l=`import { Drawer, Button } from 'fluxo-ui';

const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>Open Drawer</Button>

<Drawer
  open={open}
  onClose={() => setOpen(false)}
  header="Drawer Title"
>
  <p>Drawer body content goes here.</p>
</Drawer>`,u=()=>{let[e,n]=(0,s.useState)(!1);return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(o,{title:`Default Drawer`,description:`A right-side drawer with header and close button.`,children:(0,c.jsx)(t,{onClick:()=>n(!0),children:`Open Drawer`})}),(0,c.jsx)(i,{open:e,onClose:()=>n(!1),header:`Drawer Title`,children:(0,c.jsxs)(`div`,{className:`space-y-4`,children:[(0,c.jsx)(`p`,{children:`This is the drawer body content. You can place any content here including forms, lists, or details panels.`}),(0,c.jsx)(`p`,{children:`Click the X button, press Escape, or click the backdrop to close.`})]})}),(0,c.jsx)(`div`,{className:`mt-4`,children:(0,c.jsx)(a,{code:l,language:`tsx`})})]})};export{u as default};