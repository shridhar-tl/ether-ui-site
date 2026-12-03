import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{O as t,et as n,it as r}from"../index.DGbpETPI.js";import{t as i}from"./CodeBlock-BGueewEj.js";import{t as a}from"./FeatureCard-BQfUU_hs.js";import{t as o}from"./PageLayout-zDQz0GC-.js";import{t as s}from"./PropsTable-BG4grHOn.js";import c,{i as l,n as u,r as d}from"./BasicUsage-Wl9iHofg.js";import{t as f}from"./ComponentDemo-JrkhTVdS.js";var p=e(r(),1),m={editorProps:{value:{type:`string`,description:`Controlled markdown value.`},defaultValue:{type:`string`,description:`Initial value when uncontrolled.`},onChange:{type:`(value: string) => void`,description:`Called whenever the markdown changes.`},placeholder:{type:`string`,default:`'Write markdown...'`,description:`Placeholder shown when empty.`},readOnly:{type:`boolean`,default:`false`,description:`Disable all editing while keeping the chrome.`},disabled:{type:`boolean`,default:`false`,description:`Fully disable the editor.`},minHeight:{type:`string | number`,default:`'320px'`,description:`Minimum height of the editor body.`},maxHeight:{type:`string | number`,description:`Optional max height (scrolls beyond).`},view:{type:`'edit' | 'split' | 'preview'`,description:`Controlled view mode.`},defaultView:{type:`'edit' | 'split' | 'preview'`,default:`'edit'`,description:`Initial view when uncontrolled.`},onViewChange:{type:`(view: EditorViewMode) => void`,description:`Called when the user toggles views.`},allowedViews:{type:`EditorViewMode[]`,description:`Restrict which view modes appear in the switcher.`},toolbar:{type:`MarkdownToolbarItem[] | false`,default:`DEFAULT_MARKDOWN_TOOLBAR`,description:`Toolbar configuration or false to hide.`},showToolbar:{type:`boolean`,default:`true`,description:`Hide the toolbar entirely.`},showStatusBar:{type:`boolean`,default:`true`,description:`Show word/char count footer.`},showWordCount:{type:`boolean`,default:`true`,description:`Toggle word count in the status bar.`},uploadImage:{type:`(file: File) => Promise<string>`,description:`Async upload callback — must resolve with the final URL.`},uploadStrategy:{type:`'immediate' | 'deferred'`,default:`'immediate'`,description:`Upload immediately on selection or defer to flushUploads().`},maxImageSize:{type:`number`,description:`Maximum file size in bytes.`},acceptedImageTypes:{type:`string[]`,description:`Array of MIME types accepted for upload.`},onUploadError:{type:`(message: string, file?: File) => void`,description:`Called when validation or upload fails.`},openLinksInNewTab:{type:`boolean`,default:`true`,description:`Open preview links with target="_blank".`},renderShortcode:{type:`(shortcode: MarkdownShortcode) => React.ReactNode`,description:`Render inline shortcodes written as {name:value} (for example {image:diagram} or {video:intro}). Return a React node to replace the shortcode, or null/undefined to show it as plain text.`},spellCheck:{type:`boolean`,default:`true`,description:`Enable browser spellcheck on the textarea.`},autoFocus:{type:`boolean`,default:`false`,description:`Focus the editor on mount.`},ariaLabel:{type:`string`,default:`'Markdown editor'`,description:`Accessible label for the textarea.`}},previewProps:{value:{type:`string`,description:`Markdown source to render.`},openLinksInNewTab:{type:`boolean`,default:`true`,description:`Render links with target="_blank" rel="noopener".`},sanitizeUrl:{type:`(url: string) => string | null`,description:`Custom URL sanitizer — return null to block.`},imageResolver:{type:`(src: string) => string`,description:`Rewrite image URLs before rendering.`},renderShortcode:{type:`(shortcode: MarkdownShortcode) => React.ReactNode`,description:`Render inline shortcodes written as {name:value} (for example {image:diagram} or {video:intro}). Return a React node to replace the shortcode, or null/undefined to show it as plain text.`},emptyFallback:{type:`React.ReactNode`,description:`Shown when value is empty.`}}},h=n(),g=[`bold`,`italic`,`divider`,`h2`,`h3`,`divider`,`link`,`quote`],_=`# Custom Toolbars

Configure exactly which formatting buttons appear. Pass \`toolbar\` with any subset of actions, or use the built-in \`MINIMAL_MARKDOWN_TOOLBAR\`.

## Try the available formatting

- **bold**, *italic*, ~~strike~~, \`inline code\`
- [Link to docs](https://fluxo-ui.utilsware.com/)
- ![Small image](https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600)

> Quotes still work even when the toolbar is hidden — all keyboard shortcuts are always available.

1. Select some text
2. Press \`Ctrl+B\` for bold
3. Press \`Ctrl+K\` to insert a link`,v=`import { MarkdownEditor, MINIMAL_MARKDOWN_TOOLBAR } from 'fluxo-ui/editors';

<MarkdownEditor toolbar={MINIMAL_MARKDOWN_TOOLBAR} />

<MarkdownEditor
  toolbar={['bold', 'italic', 'divider', 'h2', 'h3', 'divider', 'link', 'quote']}
/>

<MarkdownEditor toolbar={false} />`,y=()=>{let[e,t]=(0,p.useState)(_),[n,r]=(0,p.useState)(_),[a,o]=(0,p.useState)(_);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(f,{title:`Minimal Toolbar`,description:`Use the built-in minimal preset for simple comment boxes.`,children:(0,h.jsx)(u,{value:e,onChange:t,toolbar:d,maxHeight:320})}),(0,h.jsx)(`div`,{className:`mt-6`,children:(0,h.jsx)(f,{title:`Custom Selection`,description:`Pass an explicit list of toolbar actions in your preferred order.`,children:(0,h.jsx)(u,{value:n,onChange:r,toolbar:g,maxHeight:320})})}),(0,h.jsx)(`div`,{className:`mt-6`,children:(0,h.jsx)(f,{title:`No Toolbar`,description:`Disable the toolbar entirely — keyboard shortcuts still work.`,children:(0,h.jsx)(u,{value:a,onChange:o,toolbar:!1,maxHeight:320})})}),(0,h.jsx)(`div`,{className:`mt-4`,children:(0,h.jsx)(i,{code:v,language:`tsx`})})]})},b=`# Deferred Upload (Flush on Submit)

Drop or paste images — they appear instantly via local \`blob:\` URLs.
When you click **Submit**, the editor flushes all pending uploads via \`flushUploads()\` and replaces the blob URLs with the real ones.

## Workflow

1. Drop or paste any **image** into the editor
2. Keep editing — images show up immediately
3. Click **Submit** to run all uploads and get the final markdown

![Pre-uploaded image](https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800)

> Use this strategy when you don't want to upload until the user actually commits their content.

\`\`\`ts
const final = await editorRef.current.flushUploads();
await api.save(final);
\`\`\`

| Field     | Stored as       |
| --------- | --------------- |
| Drafts    | \`blob:\` URLs  |
| Submitted | \`https://\` URL |
`,x=`const editorRef = useRef<MarkdownEditorHandle>(null);

<MarkdownEditor
  ref={editorRef}
  value={value}
  onChange={setValue}
  uploadStrategy="deferred"
  uploadImage={async (file) => {
    return await myUploader(file);
  }}
/>

<Button
  onClick={async () => {
    const finalMarkdown = await editorRef.current?.flushUploads();
    submitForm(finalMarkdown);
  }}
>
  Submit
</Button>`,S=async e=>(await new Promise(e=>setTimeout(e,800)),`https://cdn.utilsware.com/uploads/`+encodeURIComponent(e.name)),C=()=>{let[e,n]=(0,p.useState)(b),[r,a]=(0,p.useState)(null),[o,s]=(0,p.useState)(!1),c=(0,p.useRef)(null),l=(0,p.useCallback)(async()=>{if(c.current){s(!0);try{let e=await c.current.flushUploads();a(e)}finally{s(!1)}}},[]);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(f,{title:`Deferred Upload Strategy`,description:`Images are inserted as blob URLs immediately for instant preview, then uploaded only when you flush.`,children:(0,h.jsxs)(`div`,{style:{width:`100%`,display:`flex`,flexDirection:`column`,gap:16},children:[(0,h.jsx)(u,{ref:c,value:e,onChange:n,uploadStrategy:`deferred`,uploadImage:S,maxImageSize:5242880,maxHeight:460}),(0,h.jsx)(`div`,{style:{padding:`12px 16px`,background:`var(--eui-bg-subtle)`,border:`1px solid var(--eui-border-subtle)`,borderRadius:6},children:(0,h.jsx)(t,{onClick:l,disabled:o,children:o?`Uploading...`:`Submit`})}),r&&(0,h.jsx)(`pre`,{style:{margin:0,padding:14,background:`var(--eui-bg-subtle)`,border:`1px solid var(--eui-border-subtle)`,borderRadius:6,fontSize:12,color:`var(--eui-text)`,whiteSpace:`pre-wrap`,overflow:`auto`,maxHeight:240},children:r})]})}),(0,h.jsx)(`div`,{className:`mt-4`,children:(0,h.jsx)(i,{code:x,language:`tsx`})})]})},w=`# Immediate Upload

Click the **image** button in the toolbar, or *paste / drop* an image directly into the editor.

The editor calls your \`uploadImage\` callback immediately and inserts the final URL once it resolves.

## Things to try

1. Click the image toolbar button and choose **Upload**
2. Paste an image from your clipboard
3. Drag an image file from your desktop onto the editor

![Existing hosted image](https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800 "A valley at dawn")

> Already-hosted images work too — paste the URL via the **From URL** tab in the image dialog.

| Action      | Works         |
| ----------- | :-----------: |
| Toolbar     | yes           |
| Paste       | yes           |
| Drag & drop | yes           |
`,T=`<MarkdownEditor
  value={value}
  onChange={setValue}
  uploadStrategy="immediate"
  uploadImage={async (file) => {
    const url = await myUploader(file);
    return url;
  }}
  maxImageSize={5 * 1024 * 1024}
  acceptedImageTypes={['image/png', 'image/jpeg', 'image/webp']}
/>`,E=async e=>(await new Promise(e=>setTimeout(e,800)),URL.createObjectURL(e)),D=()=>{let[e,t]=(0,p.useState)(w),[n,r]=(0,p.useState)([]),a=(0,p.useCallback)(async e=>{r(t=>[...t,`Uploading `+e.name+` (`+(e.size/1024).toFixed(0)+` KB)`]);let t=await E(e);return r(t=>[...t,`Uploaded `+e.name]),t},[]);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(f,{title:`Immediate Upload Strategy`,description:`Every selected image uploads right away and the final URL is inserted into the markdown.`,children:(0,h.jsxs)(`div`,{style:{width:`100%`,display:`flex`,flexDirection:`column`,gap:16},children:[(0,h.jsx)(u,{value:e,onChange:t,uploadStrategy:`immediate`,uploadImage:a,maxImageSize:5242880,acceptedImageTypes:[`image/png`,`image/jpeg`,`image/webp`,`image/gif`],onUploadError:e=>r(t=>[...t,`Error: `+e]),maxHeight:480}),n.length>0&&(0,h.jsx)(`div`,{style:{padding:14,background:`var(--eui-bg-subtle)`,border:`1px solid var(--eui-border-subtle)`,borderRadius:6,fontFamily:`ui-monospace, monospace`,fontSize:12,color:`var(--eui-text-muted)`},children:n.slice(-6).map((e,t)=>(0,h.jsx)(`div`,{children:e},t))})]})}),(0,h.jsx)(`div`,{className:`mt-4`,children:(0,h.jsx)(i,{code:T,language:`tsx`})})]})},O=`# Preview-only Renderer

Use **MarkdownPreview** when you only need to *render* markdown — comments, blog posts, or read-only docs.

## What this renderer supports

Inline: **bold**, *italic*, ***bold italic***, ~~strike~~, \`code\`, and [links](https://fluxo-ui.utilsware.com/).

![Ocean sunset](https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800 "Golden hour")

### Lists with nesting

1. First top-level item
2. Second with a nested list
   - Nested bullet
   - Another nested bullet
     1. Deep ordered
     2. Deep ordered two
3. Third top-level item

### Task list

- [x] Safe URL sanitization
- [x] Lazy-loaded images
- [ ] Custom image resolver

### Blockquote

> Blockquotes can span multiple lines and contain **inline formatting**.
>
> They can even contain \`code\` and [links](https://fluxo-ui.utilsware.com/).

### Fenced code block

\`\`\`ts
import { MarkdownPreview } from 'fluxo-ui/editors';

<MarkdownPreview value={markdown} openLinksInNewTab />
\`\`\`

### Table with alignment

| Left-aligned | Centered | Right-aligned |
| :----------- | :------: | ------------: |
| one          |   two    |         three |
| short        |   long   |          text |
| a            |    b     |             c |

---

Unsafe URLs like \`javascript:alert(1)\` are automatically blocked.
`,k=`import { MarkdownPreview } from 'fluxo-ui/editors';

<MarkdownPreview value={markdown} openLinksInNewTab />`,A=()=>(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(f,{title:`Preview Only`,description:`Render markdown without the editor — ideal for displaying user-generated content.`,children:(0,h.jsx)(`div`,{style:{border:`1px solid var(--eui-border-subtle)`,borderRadius:6,background:`var(--eui-bg)`},children:(0,h.jsx)(l,{value:O})})}),(0,h.jsx)(`div`,{className:`mt-4`,children:(0,h.jsx)(i,{code:k,language:`tsx`})})]}),j=`# Read-only Mode

The editor can be rendered in **read-only** mode — the textarea remains selectable, but the toolbar is disabled.

## What you can see

Inline formatting still renders: **bold**, *italic*, ~~strike~~, \`inline code\`, and [links](https://fluxo-ui.utilsware.com/).

![A calm lake](https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800)

- Useful for displaying the editor with its chrome intact
- Prevents any formatting changes
- Still allows copy to clipboard

1. Open this in split view
2. Try clicking a toolbar button — it's disabled
3. Text remains selectable so users can copy it

> Read-only doesn't mean "hidden". It means "visible but immutable."

\`\`\`tsx
<MarkdownEditor value={markdown} readOnly defaultView="split" />
\`\`\`

| Behavior         | Read-only |
| ---------------- | :-------: |
| Toolbar enabled  |    no     |
| Text selectable  |    yes    |
| Shortcuts work   |    no     |
| Preview updates  |    yes    |
`,M=`<MarkdownEditor value={value} readOnly defaultView="split" />`,N=()=>(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(f,{title:`Read-only Editor`,description:`All toolbar actions and keyboard shortcuts are disabled.`,children:(0,h.jsx)(u,{value:j,readOnly:!0,defaultView:`split`,maxHeight:420})}),(0,h.jsx)(`div`,{className:`mt-4`,children:(0,h.jsx)(i,{code:M,language:`tsx`})})]}),P={forest:`https://images.unsplash.com/photo-1448375240586-882707db888b?w=800`,ocean:`https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800`},F=`# Shortcodes

Write \`{name:value}\` anywhere in the text and render it with your own component.

Press {kbd:Ctrl+S} to save, or {kbd:Esc} to cancel.

{image:forest}

Unknown references stay as plain text: {image:missing}
`,I={display:`inline-block`,padding:`0 0.375rem`,border:`1px solid var(--eui-border)`,borderRadius:4,background:`var(--eui-bg-subtle)`,fontFamily:`monospace`,fontSize:`0.8125em`},L=({name:e,value:t})=>e===`kbd`?(0,h.jsx)(`kbd`,{style:I,children:t}):e===`image`&&P[t]?(0,h.jsx)(`img`,{src:P[t],alt:t,loading:`lazy`}):null,R=`const renderShortcode = ({ name, value }: MarkdownShortcode) => {
    if (name === 'kbd') return <kbd>{value}</kbd>;
    if (name === 'image' && media[value]) return <img src={media[value]} alt={value} />;
    return null;
};

<MarkdownEditor value={value} onChange={setValue} defaultView="split" renderShortcode={renderShortcode} />
<MarkdownPreview value={value} renderShortcode={renderShortcode} />`,z=()=>{let[e,t]=(0,p.useState)(F);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(f,{title:`Shortcodes`,description:`Render {name:value} tokens as your own elements in both the editor preview and MarkdownPreview.`,children:(0,h.jsx)(u,{value:e,onChange:t,defaultView:`split`,minHeight:`320px`,renderShortcode:L})}),(0,h.jsx)(`div`,{className:`mt-4`,children:(0,h.jsx)(i,{code:R,language:`tsx`})})]})},B=`# View Modes

Switch between **Edit**, *Split*, and **Preview** from the top-right toolbar.

## Sample content

Inline: **bold**, *italic*, ~~strike~~, \`inline code\`, and a [link](https://fluxo-ui.utilsware.com/).

![Forest](https://images.unsplash.com/photo-1448375240586-882707db888b?w=800)

- Edit-only hides the preview pane
- Split shows both side-by-side (tabs on mobile)
- Preview hides the editor entirely

1. Try the **Edit** button
2. Try **Split**
3. Try **Preview**

> Each view can be controlled externally via the \`view\` prop.

\`\`\`tsx
<MarkdownEditor view={view} onViewChange={setView} />
\`\`\`

| Mode    | Editor | Preview |
| ------- | :----: | :-----: |
| edit    |  yes   |   no    |
| split   |  yes   |   yes   |
| preview |   no   |   yes   |
`,V=`const [view, setView] = useState<EditorViewMode>('split');

<MarkdownEditor
  value={value}
  onChange={setValue}
  view={view}
  onViewChange={setView}
/>`,H=()=>{let[e,t]=(0,p.useState)(B),[n,r]=(0,p.useState)(`split`);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(f,{title:`Edit / Split / Preview`,description:`Fully controlled view mode — wire it to your own UI if you want external toggles.`,children:(0,h.jsxs)(`div`,{style:{width:`100%`,display:`flex`,flexDirection:`column`,gap:16},children:[(0,h.jsx)(u,{value:e,onChange:t,view:n,onViewChange:r,maxHeight:460}),(0,h.jsxs)(`div`,{style:{padding:`12px 16px`,background:`var(--eui-bg-subtle)`,border:`1px solid var(--eui-border-subtle)`,borderRadius:6,fontSize:13,color:`var(--eui-text-muted)`},children:[`Current view: `,(0,h.jsx)(`strong`,{style:{color:`var(--eui-text)`},children:n})]})]})}),(0,h.jsx)(`div`,{className:`mt-4`,children:(0,h.jsx)(i,{code:V,language:`tsx`})})]})},{editorProps:U,previewProps:W}=m,G=[{id:`basic`,title:`Basic Usage`,description:`Editor with split preview`},{id:`views`,title:`View Modes`,description:`Edit, Split, Preview`},{id:`preview-only`,title:`Preview Only`,description:`Render markdown without the editor`},{id:`shortcodes`,title:`Shortcodes`,description:`Render {name:value} tokens`},{id:`toolbar`,title:`Custom Toolbar`,description:`Configure toolbar actions`},{id:`upload-immediate`,title:`Upload (Immediate)`,description:`Upload on selection`},{id:`upload-deferred`,title:`Upload (Deferred)`,description:`Upload on submit via flushUploads`},{id:`readonly`,title:`Read-only`,description:`Display-only mode`},{id:`import`,title:`Import`,description:`Import statement`},{id:`editor-props`,title:`MarkdownEditor Props`,description:`Editor API`},{id:`preview-props`,title:`MarkdownPreview Props`,description:`Preview API`},{id:`features`,title:`Features`,description:`Feature summary`}],K=[{title:`Zero Dependencies`,description:`Custom markdown parser and renderer with no third-party libraries.`,icon:`M13 10V3L4 14h7v7l9-11h-7z`},{title:`Image Uploads`,description:`Plug in any async upload callback. Immediate or deferred (flush on submit) strategies.`,icon:`M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7l-9-4-9 4z`},{title:`Toggle Views`,description:`Edit-only, preview-only, or split — with mobile tabs and keyboard shortcuts.`,icon:`M4 6h16M4 12h16M4 18h16`},{title:`Accessible`,description:`Full keyboard operability, ARIA roles, focus trap in dialogs, high-contrast themes.`,icon:`M9 12l2 2 4-4`},{title:`Configurable Toolbar`,description:`Pick any subset of 20+ toolbar actions, or hide the toolbar entirely.`,icon:`M12 6v6m0 0v6m0-6h6m-6 0H6`},{title:`Theme-aware`,description:`All colors flow from --eui-* variables — auto-supports light, dark, and brand themes.`,icon:`M12 3v2m0 14v2m9-9h-2M5 12H3`}],q={color:`var(--eui-text)`},J={color:`var(--eui-text-muted)`},Y=()=>(0,h.jsxs)(o,{sectionNavItems:G,children:[(0,h.jsxs)(`div`,{children:[(0,h.jsx)(`h1`,{className:`text-2xl md:text-4xl font-bold mb-4`,style:q,children:`Markdown Editor & Preview`}),(0,h.jsx)(`p`,{className:`text-base md:text-xl`,style:J,children:`A zero-dependency markdown editor and renderer with toolbar configuration, image upload callbacks, split view, and full dark-mode and theme support.`})]}),(0,h.jsxs)(`section`,{id:`basic`,className:`scroll-mt-8`,children:[(0,h.jsx)(`h2`,{className:`text-2xl font-semibold mb-4`,style:q,children:`Basic Usage`}),(0,h.jsx)(c,{})]}),(0,h.jsxs)(`section`,{id:`views`,className:`scroll-mt-8`,children:[(0,h.jsx)(`h2`,{className:`text-2xl font-semibold mb-4`,style:q,children:`View Modes`}),(0,h.jsx)(H,{})]}),(0,h.jsxs)(`section`,{id:`preview-only`,className:`scroll-mt-8`,children:[(0,h.jsx)(`h2`,{className:`text-2xl font-semibold mb-4`,style:q,children:`Preview Only`}),(0,h.jsx)(A,{})]}),(0,h.jsxs)(`section`,{id:`shortcodes`,className:`scroll-mt-8`,children:[(0,h.jsx)(`h2`,{className:`text-2xl font-semibold mb-4`,style:q,children:`Shortcodes`}),(0,h.jsx)(z,{})]}),(0,h.jsxs)(`section`,{id:`toolbar`,className:`scroll-mt-8`,children:[(0,h.jsx)(`h2`,{className:`text-2xl font-semibold mb-4`,style:q,children:`Custom Toolbar`}),(0,h.jsx)(y,{})]}),(0,h.jsxs)(`section`,{id:`upload-immediate`,className:`scroll-mt-8`,children:[(0,h.jsx)(`h2`,{className:`text-2xl font-semibold mb-4`,style:q,children:`Image Upload — Immediate`}),(0,h.jsx)(D,{})]}),(0,h.jsxs)(`section`,{id:`upload-deferred`,className:`scroll-mt-8`,children:[(0,h.jsx)(`h2`,{className:`text-2xl font-semibold mb-4`,style:q,children:`Image Upload — Deferred`}),(0,h.jsx)(C,{})]}),(0,h.jsxs)(`section`,{id:`readonly`,className:`scroll-mt-8`,children:[(0,h.jsx)(`h2`,{className:`text-2xl font-semibold mb-4`,style:q,children:`Read-only`}),(0,h.jsx)(N,{})]}),(0,h.jsxs)(`section`,{id:`import`,className:`scroll-mt-8`,children:[(0,h.jsx)(`h2`,{className:`text-2xl font-semibold mb-4`,style:q,children:`Import`}),(0,h.jsx)(i,{code:`import { MarkdownEditor, MarkdownPreview } from 'fluxo-ui/editors';
import type { MarkdownEditorProps, MarkdownEditorHandle, MarkdownPreviewProps, MarkdownShortcode } from 'fluxo-ui/editors';`})]}),(0,h.jsxs)(`section`,{id:`editor-props`,className:`scroll-mt-8`,children:[(0,h.jsx)(`h2`,{className:`text-2xl font-semibold mb-4`,style:q,children:`MarkdownEditor Props`}),(0,h.jsx)(s,{props:U})]}),(0,h.jsxs)(`section`,{id:`preview-props`,className:`scroll-mt-8`,children:[(0,h.jsx)(`h2`,{className:`text-2xl font-semibold mb-4`,style:q,children:`MarkdownPreview Props`}),(0,h.jsx)(s,{props:W})]}),(0,h.jsxs)(`section`,{id:`features`,className:`scroll-mt-8`,children:[(0,h.jsx)(`h2`,{className:`text-2xl font-semibold mb-6`,style:q,children:`Features`}),(0,h.jsx)(a,{features:K})]})]});export{Y as default};