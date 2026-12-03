import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{O as t,et as n,it as r}from"../index.DGbpETPI.js";import{t as i}from"./Modal-Cf5SCCu9.js";import{t as a}from"./CodeBlock-BGueewEj.js";import{t as o}from"./ComponentDemo-JrkhTVdS.js";var s=e(r(),1),c=n(),l=`import { Modal, Button } from 'fluxo-ui';
import { useState } from 'react';

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Modal Title"
      >
        <p>Modal content goes here...</p>

        <div className="flex justify-end gap-2 mt-4">
          <Button onClick={() => setIsOpen(false)} layout="outlined">
            Cancel
          </Button>
          <Button onClick={() => setIsOpen(false)} variant="primary">
            Confirm
          </Button>
        </div>
      </Modal>
    </>
  );
}`,u=()=>{let[e,n]=(0,s.useState)(!1);return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)(o,{title:`Basic Modal`,children:[(0,c.jsx)(t,{onClick:()=>n(!0),variant:`primary`,children:`Open Modal`}),(0,c.jsx)(i,{isOpen:e,onClose:()=>n(!1),title:`Modal Title`,children:(0,c.jsxs)(`div`,{className:`space-y-4`,children:[(0,c.jsx)(`p`,{className:`text-theme-default`,children:`This is a basic modal dialog. It contains a title, content area, and a close button.`}),(0,c.jsx)(`p`,{className:`text-theme-default`,children:`You can close this modal by clicking the X button, pressing Escape, or clicking outside the modal.`}),(0,c.jsxs)(`div`,{className:`flex justify-end gap-2 mt-6`,children:[(0,c.jsx)(t,{onClick:()=>n(!1),layout:`outlined`,children:`Cancel`}),(0,c.jsx)(t,{onClick:()=>n(!1),variant:`primary`,children:`Confirm`})]})]})})]}),(0,c.jsx)(`div`,{className:`mt-4`,children:(0,c.jsx)(a,{title:`Basic Example`,code:l})})]})};export{u as default};