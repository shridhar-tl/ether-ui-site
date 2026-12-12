import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{A as t,nt as n,ot as r}from"../index.BJB-UfOG.js";import{t as i}from"./OverlayPanel-CRFY-r5d.js";import{t as a}from"./CodeBlock-Bn18Xm9H.js";import{t as o}from"./ComponentDemo-DXN6ZPtK.js";var s=e(r(),1),c=n(),l=`const [isOpen, setIsOpen] = useState(false);
const targetRef = useRef<HTMLSpanElement>(null);

<span ref={targetRef}>
  <Button onClick={() => setIsOpen((value) => !value)}>Show details</Button>
</span>
<OverlayPanel
  isOpen={isOpen}
  target={targetRef.current}
  onClose={() => setIsOpen(false)}
  title="Release 4.2"
>
  <p>Planned for 20 Nov. 12 of 15 issues are done.</p>
</OverlayPanel>`,u=()=>{let[e,n]=(0,s.useState)(!1),r=(0,s.useRef)(null);return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)(o,{title:`Click to open`,description:`Anchored to the button. Closes with the close button, Escape or a click outside.`,children:[(0,c.jsx)(`span`,{ref:r,children:(0,c.jsx)(t,{onClick:()=>n(e=>!e),"aria-expanded":e,children:`Show details`})}),(0,c.jsx)(i,{isOpen:e,target:r.current,onClose:()=>n(!1),title:`Release 4.2`,children:(0,c.jsx)(`p`,{style:{margin:0,color:`var(--eui-text-muted)`},children:`Planned for 20 Nov. 12 of 15 issues are done.`})})]}),(0,c.jsx)(`div`,{className:`mt-4`,children:(0,c.jsx)(a,{code:l})})]})};export{u as default};