import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{O as t,et as n,it as r}from"../index.DGbpETPI.js";import{t as i}from"./CodeBlock-BGueewEj.js";import{t as a}from"./FeatureCard-BQfUU_hs.js";import{t as o}from"./PageLayout-zDQz0GC-.js";import{t as s}from"./PropsTable-BG4grHOn.js";import c,{i as l,n as u,r as d}from"./BasicUsage-DFI8Dbq4.js";import{t as f}from"./ComponentDemo-JrkhTVdS.js";var p=e(r(),1),m={editorProps:{value:{type:`string`,description:`Controlled HTML value.`},defaultValue:{type:`string`,description:`Initial value when uncontrolled.`},onChange:{type:`(value: string) => void`,description:`Called whenever the HTML changes.`},placeholder:{type:`string`,default:`'Start writing...'`,description:`Placeholder shown when empty.`},readOnly:{type:`boolean`,default:`false`,description:`Disable all editing while keeping the chrome.`},disabled:{type:`boolean`,default:`false`,description:`Fully disable the editor.`},minHeight:{type:`string | number`,default:`'320px'`,description:`Minimum height of the editor body.`},maxHeight:{type:`string | number`,description:`Optional max height (scrolls beyond).`},view:{type:`'edit' | 'split' | 'preview'`,description:`Controlled view mode.`},defaultView:{type:`'edit' | 'split' | 'preview'`,default:`'edit'`,description:`Initial view when uncontrolled.`},onViewChange:{type:`(view: EditorViewMode) => void`,description:`Called when the user toggles views.`},allowedViews:{type:`EditorViewMode[]`,description:`Restrict which view modes appear in the switcher.`},toolbar:{type:`HtmlToolbarItem[] | false`,default:`DEFAULT_HTML_TOOLBAR`,description:`Toolbar configuration or false to hide.`},showToolbar:{type:`boolean`,default:`true`,description:`Hide the toolbar entirely.`},showStatusBar:{type:`boolean`,default:`true`,description:`Show word/char count footer.`},showWordCount:{type:`boolean`,default:`true`,description:`Toggle word count in the status bar.`},uploadImage:{type:`(file: File) => Promise<string>`,description:`Async upload callback — must resolve with the final URL.`},uploadStrategy:{type:`'immediate' | 'deferred'`,default:`'immediate'`,description:`Upload immediately or defer to flushUploads().`},maxImageSize:{type:`number`,description:`Maximum file size in bytes.`},acceptedImageTypes:{type:`string[]`,description:`Array of MIME types accepted for upload.`},onUploadError:{type:`(message: string, file?: File) => void`,description:`Called when validation or upload fails.`},sanitize:{type:`(html: string) => string`,description:`Custom sanitizer for paste and preview (defaults to built-in allow-list).`},sanitizerConfig:{type:`HtmlSanitizerConfig`,description:`Override the allow-list used by the built-in sanitizer.`},openLinksInNewTab:{type:`boolean`,default:`true`,description:`Open preview links with target="_blank".`},spellCheck:{type:`boolean`,default:`true`,description:`Enable browser spellcheck on the editable surface.`},autoFocus:{type:`boolean`,default:`false`,description:`Focus the editor on mount.`},ariaLabel:{type:`string`,default:`'Rich text editor'`,description:`Accessible label for the editor.`}},previewProps:{value:{type:`string`,description:`HTML source to render.`},sanitize:{type:`(html: string) => string`,description:`Custom sanitizer — defaults to the built-in allow-list.`},sanitizerConfig:{type:`HtmlSanitizerConfig`,description:`Override the allow-list used by the built-in sanitizer.`},openLinksInNewTab:{type:`boolean`,default:`true`,description:`Add target="_blank" rel="noopener" to links.`},emptyFallback:{type:`React.ReactNode`,description:`Shown when value is empty.`}}},h=n(),g=[`bold`,`italic`,`underline`,`divider`,`h2`,`h3`,`divider`,`textColor`,`bgColor`,`divider`,`link`,`quote`],_=`<h1>Custom Toolbars</h1>
<p>Configure exactly which formatting buttons appear. Pass <code>toolbar</code> with any subset of actions, or use the built-in <code>MINIMAL_HTML_TOOLBAR</code>.</p>
<ul>
    <li><strong>bold</strong>, <em>italic</em>, <u>underline</u>, <s>strike</s></li>
    <li><a href="https://fluxo-ui.utilsware.com/">Link to docs</a></li>
</ul>
<blockquote><p>Quotes still work even when the toolbar is hidden — all keyboard shortcuts are always available.</p></blockquote>`,v=`import { HtmlEditor, MINIMAL_HTML_TOOLBAR } from 'fluxo-ui/editors';

<HtmlEditor toolbar={MINIMAL_HTML_TOOLBAR} />

<HtmlEditor
  toolbar={['bold', 'italic', 'underline', 'divider', 'h2', 'h3', 'divider', 'textColor', 'link', 'quote']}
/>

<HtmlEditor toolbar={false} />`,y=()=>{let[e,t]=(0,p.useState)(_),[n,r]=(0,p.useState)(_),[a,o]=(0,p.useState)(_);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(f,{title:`Minimal Toolbar`,description:`Use the built-in minimal preset for simple comment boxes.`,children:(0,h.jsx)(u,{value:e,onChange:t,toolbar:d,maxHeight:320})}),(0,h.jsx)(`div`,{className:`mt-6`,children:(0,h.jsx)(f,{title:`Custom Selection`,description:`Pass an explicit list of toolbar actions in your preferred order.`,children:(0,h.jsx)(u,{value:n,onChange:r,toolbar:g,maxHeight:320})})}),(0,h.jsx)(`div`,{className:`mt-6`,children:(0,h.jsx)(f,{title:`No Toolbar`,description:`Disable the toolbar entirely — keyboard shortcuts still work.`,children:(0,h.jsx)(u,{value:a,onChange:o,toolbar:!1,maxHeight:320})})}),(0,h.jsx)(`div`,{className:`mt-4`,children:(0,h.jsx)(i,{code:v,language:`tsx`})})]})},b=`<h1>Deferred Upload (Flush on Submit)</h1>
<p>Drop or paste images — they appear instantly via local <code>blob:</code> URLs. When you click <strong>Submit</strong>, the editor flushes all pending uploads via <code>flushUploads()</code> and replaces the blob URLs with the real ones.</p>
<h2>Workflow</h2>
<ol>
    <li>Drop or paste any <strong>image</strong> into the editor</li>
    <li>Keep editing — images show up immediately</li>
    <li>Click <strong>Submit</strong> to run all uploads and get the final HTML</li>
</ol>
<p><img src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800" alt="Pre-uploaded image" /></p>
<blockquote><p>Use this strategy when you don't want to upload until the user actually commits their content.</p></blockquote>`,x=`const editorRef = useRef<HtmlEditorHandle>(null);

<HtmlEditor
  ref={editorRef}
  value={value}
  onChange={setValue}
  uploadStrategy="deferred"
  uploadImage={async (file) => await myUploader(file)}
/>

<Button
  onClick={async () => {
    const finalHtml = await editorRef.current?.flushUploads();
    submitForm(finalHtml);
  }}
>
  Submit
</Button>`,S=async e=>(await new Promise(e=>setTimeout(e,800)),`https://cdn.utilsware.com/uploads/`+encodeURIComponent(e.name)),C=()=>{let[e,n]=(0,p.useState)(b),[r,a]=(0,p.useState)(null),[o,s]=(0,p.useState)(!1),c=(0,p.useRef)(null),l=(0,p.useCallback)(async()=>{if(c.current){s(!0);try{let e=await c.current.flushUploads();a(e)}finally{s(!1)}}},[]);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(f,{title:`Deferred Upload Strategy`,description:`Images are inserted as blob URLs immediately for instant preview, then uploaded only when you flush.`,children:(0,h.jsxs)(`div`,{style:{width:`100%`,display:`flex`,flexDirection:`column`,gap:16},children:[(0,h.jsx)(u,{ref:c,value:e,onChange:n,uploadStrategy:`deferred`,uploadImage:S,maxImageSize:5242880,maxHeight:460}),(0,h.jsx)(`div`,{style:{padding:`12px 16px`,background:`var(--eui-bg-subtle)`,border:`1px solid var(--eui-border-subtle)`,borderRadius:6},children:(0,h.jsx)(t,{onClick:l,disabled:o,children:o?`Uploading...`:`Submit`})}),r&&(0,h.jsx)(`pre`,{style:{margin:0,padding:14,background:`var(--eui-bg-subtle)`,border:`1px solid var(--eui-border-subtle)`,borderRadius:6,fontSize:12,color:`var(--eui-text)`,whiteSpace:`pre-wrap`,overflow:`auto`,maxHeight:240},children:r})]})}),(0,h.jsx)(`div`,{className:`mt-4`,children:(0,h.jsx)(i,{code:x,language:`tsx`})})]})},w=`<h1>Immediate Upload</h1>
<p>Click the <strong>image</strong> button in the toolbar, or <em>paste / drop</em> an image directly into the editor.</p>
<p>The editor calls your <code>uploadImage</code> callback immediately and inserts the final URL once it resolves.</p>
<h2>Things to try</h2>
<ol>
    <li>Click the image toolbar button and choose <strong>Upload</strong></li>
    <li>Paste an image from your clipboard</li>
    <li>Drag an image file from your desktop onto the editor</li>
</ol>
<p><img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800" alt="A valley at dawn" /></p>
<blockquote><p>Already-hosted images work too — paste the URL via the <strong>From URL</strong> tab in the image dialog.</p></blockquote>`,T=`<HtmlEditor
  value={value}
  onChange={setValue}
  uploadStrategy="immediate"
  uploadImage={async (file) => {
    const url = await myUploader(file);
    return url;
  }}
  maxImageSize={5 * 1024 * 1024}
  acceptedImageTypes={['image/png', 'image/jpeg', 'image/webp']}
/>`,E=async e=>(await new Promise(e=>setTimeout(e,800)),URL.createObjectURL(e)),D=()=>{let[e,t]=(0,p.useState)(w),[n,r]=(0,p.useState)([]),a=(0,p.useCallback)(async e=>{r(t=>[...t,`Uploading `+e.name+` (`+(e.size/1024).toFixed(0)+` KB)`]);let t=await E(e);return r(t=>[...t,`Uploaded `+e.name]),t},[]);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(f,{title:`Immediate Upload Strategy`,description:`Every selected image uploads right away and the final URL is inserted into the HTML.`,children:(0,h.jsxs)(`div`,{style:{width:`100%`,display:`flex`,flexDirection:`column`,gap:16},children:[(0,h.jsx)(u,{value:e,onChange:t,uploadStrategy:`immediate`,uploadImage:a,maxImageSize:5242880,acceptedImageTypes:[`image/png`,`image/jpeg`,`image/webp`,`image/gif`],onUploadError:e=>r(t=>[...t,`Error: `+e]),maxHeight:480}),n.length>0&&(0,h.jsx)(`div`,{style:{padding:14,background:`var(--eui-bg-subtle)`,border:`1px solid var(--eui-border-subtle)`,borderRadius:6,fontFamily:`ui-monospace, monospace`,fontSize:12,color:`var(--eui-text-muted)`},children:n.slice(-6).map((e,t)=>(0,h.jsx)(`div`,{children:e},t))})]})}),(0,h.jsx)(`div`,{className:`mt-4`,children:(0,h.jsx)(i,{code:T,language:`tsx`})})]})},O=`<h1>Preview-only Renderer</h1>
<p>Use <strong>HtmlPreview</strong> when you only need to <em>render</em> sanitized HTML — comments, blog posts, or read-only docs.</p>
<h2>What this renderer supports</h2>
<p>Inline: <strong>bold</strong>, <em>italic</em>, <u>underline</u>, <s>strike</s>, <code>code</code>, <mark>highlight</mark>, <sup>sup</sup>, <sub>sub</sub>, and <a href="https://fluxo-ui.utilsware.com/">links</a>.</p>
<p>Colors: <span style="color: #3b82f6;">blue</span>, <span style="color: #ef4444;">red</span>, <span style="background-color: #fef3c7;">highlighted</span>.</p>
<h3>Lists</h3>
<ol>
    <li>First top-level item</li>
    <li>Second with nested list
        <ul>
            <li>Nested bullet</li>
            <li>Another nested bullet</li>
        </ul>
    </li>
</ol>
<h3>Blockquote</h3>
<blockquote><p>Blockquotes can span multiple lines and contain <strong>inline formatting</strong>.</p></blockquote>
<h3>Code block</h3>
<pre><code>import { HtmlPreview } from 'fluxo-ui/editors';
&lt;HtmlPreview value={html} /&gt;</code></pre>
<h3>Table</h3>
<table>
    <thead><tr><th>Left</th><th>Center</th><th>Right</th></tr></thead>
    <tbody>
        <tr><td>one</td><td>two</td><td>three</td></tr>
        <tr><td>short</td><td>long</td><td>text</td></tr>
    </tbody>
</table>
<hr/>
<p>Dangerous scripts and <code>javascript:</code> URLs are automatically stripped.</p>`,k=`<p>Safe paragraph</p><script>alert('xss')<\/script><p><a href="javascript:alert(1)">click</a></p><p onclick="alert(1)">event handler attempt</p>`,A=`import { HtmlPreview } from 'fluxo-ui/editors';

<HtmlPreview value={html} openLinksInNewTab />`,j=()=>(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(f,{title:`Preview Only`,description:`Render sanitized HTML without the editor — ideal for displaying user-generated content.`,children:(0,h.jsxs)(`div`,{style:{width:`100%`,display:`flex`,flexDirection:`column`,gap:16},children:[(0,h.jsx)(`div`,{style:{border:`1px solid var(--eui-border-subtle)`,borderRadius:6,background:`var(--eui-bg)`},children:(0,h.jsx)(l,{value:O})}),(0,h.jsxs)(`div`,{style:{padding:`12px 16px`,background:`var(--eui-bg-subtle)`,border:`1px solid var(--eui-border-subtle)`,borderRadius:6,fontSize:12,color:`var(--eui-text-muted)`},children:[`Input: `,(0,h.jsx)(`code`,{children:k.replace(/</g,`&lt;`)}),(0,h.jsx)(`div`,{style:{marginTop:8,padding:10,background:`var(--eui-bg)`,borderRadius:4,border:`1px solid var(--eui-border-subtle)`},children:(0,h.jsx)(l,{value:k})}),(0,h.jsx)(`div`,{style:{marginTop:6},children:`Scripts and unsafe URLs were removed automatically.`})]})]})}),(0,h.jsx)(`div`,{className:`mt-4`,children:(0,h.jsx)(i,{code:A,language:`tsx`})})]}),M=`<h1>Read-only Mode</h1>
<p>The editor can be rendered in <strong>read-only</strong> mode — content remains selectable, but the toolbar is disabled.</p>
<h2>What you can see</h2>
<p>Inline formatting still renders: <strong>bold</strong>, <em>italic</em>, <u>underline</u>, <s>strike</s>, <code>inline code</code>, and <a href="https://fluxo-ui.utilsware.com/">links</a>.</p>
<ul>
    <li>Useful for displaying the editor with its chrome intact</li>
    <li>Prevents any formatting changes</li>
    <li>Still allows copy to clipboard</li>
</ul>
<blockquote><p>Read-only doesn't mean "hidden". It means "visible but immutable."</p></blockquote>`,N=`<HtmlEditor value={value} readOnly defaultView="split" />`,P=()=>(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(f,{title:`Read-only Editor`,description:`All toolbar actions and keyboard shortcuts are disabled.`,children:(0,h.jsx)(u,{value:M,readOnly:!0,defaultView:`split`,maxHeight:420})}),(0,h.jsx)(`div`,{className:`mt-4`,children:(0,h.jsx)(i,{code:N,language:`tsx`})})]}),F=`<h1>View Modes</h1>
<p>Switch between <strong>Edit</strong>, <em>Split</em>, and <strong>Preview</strong> from the top-right toolbar.</p>
<h2>Sample content</h2>
<p>Inline: <strong>bold</strong>, <em>italic</em>, <s>strike</s>, <code>inline code</code>, and a <a href="https://fluxo-ui.utilsware.com/">link</a>.</p>
<ul>
    <li>Edit-only hides the preview pane</li>
    <li>Split shows both side-by-side (tabs on mobile)</li>
    <li>Preview hides the editor entirely</li>
</ul>
<blockquote><p>Each view can be controlled externally via the <code>view</code> prop.</p></blockquote>`,I=`const [view, setView] = useState<EditorViewMode>('split');

<HtmlEditor
  value={value}
  onChange={setValue}
  view={view}
  onViewChange={setView}
/>`,L=()=>{let[e,t]=(0,p.useState)(F),[n,r]=(0,p.useState)(`split`);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(f,{title:`Edit / Split / Preview`,description:`Fully controlled view mode — wire it to your own UI if you want external toggles.`,children:(0,h.jsxs)(`div`,{style:{width:`100%`,display:`flex`,flexDirection:`column`,gap:16},children:[(0,h.jsx)(u,{value:e,onChange:t,view:n,onViewChange:r,maxHeight:460}),(0,h.jsxs)(`div`,{style:{padding:`12px 16px`,background:`var(--eui-bg-subtle)`,border:`1px solid var(--eui-border-subtle)`,borderRadius:6,fontSize:13,color:`var(--eui-text-muted)`},children:[`Current view: `,(0,h.jsx)(`strong`,{style:{color:`var(--eui-text)`},children:n})]})]})}),(0,h.jsx)(`div`,{className:`mt-4`,children:(0,h.jsx)(i,{code:I,language:`tsx`})})]})},{editorProps:R,previewProps:z}=m,B=[{id:`basic`,title:`Basic Usage`,description:`WYSIWYG editor with split preview`},{id:`views`,title:`View Modes`,description:`Edit, Split, Preview`},{id:`preview-only`,title:`Preview Only`,description:`Render sanitized HTML`},{id:`toolbar`,title:`Custom Toolbar`,description:`Configure toolbar actions`},{id:`upload-immediate`,title:`Upload (Immediate)`,description:`Upload on selection`},{id:`upload-deferred`,title:`Upload (Deferred)`,description:`Upload on submit via flushUploads`},{id:`readonly`,title:`Read-only`,description:`Display-only mode`},{id:`import`,title:`Import`,description:`Import statement`},{id:`editor-props`,title:`HtmlEditor Props`,description:`Editor API`},{id:`preview-props`,title:`HtmlPreview Props`,description:`Preview API`},{id:`features`,title:`Features`,description:`Feature summary`}],V=[{title:`True WYSIWYG`,description:`contentEditable-based rich text surface — you see formatting as you type.`,icon:`M4 6h16M4 12h16M4 18h16`},{title:`Complete formatting`,description:`Bold, italic, underline, strike, code, sup/sub, highlight, colors, fonts, alignment, tables, lists.`,icon:`M12 6v6m0 0v6m0-6h6m-6 0H6`},{title:`Safe by default`,description:`Built-in HTML sanitizer strips scripts, event handlers, and dangerous URL schemes.`,icon:`M9 12l2 2 4-4`},{title:`Image uploads`,description:`Immediate or deferred uploads with paste, drop, and URL input flows.`,icon:`M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7l-9-4-9 4z`},{title:`Configurable toolbar`,description:`Pick any subset of 30+ toolbar actions, or hide the toolbar entirely.`,icon:`M13 10V3L4 14h7v7l9-11h-7z`},{title:`Theme-aware`,description:`All colors flow from --eui-* variables — auto-supports light, dark, and brand themes.`,icon:`M12 3v2m0 14v2m9-9h-2M5 12H3`}],H={color:`var(--eui-text)`},U={color:`var(--eui-text-muted)`},W=()=>(0,h.jsxs)(o,{sectionNavItems:B,children:[(0,h.jsxs)(`div`,{children:[(0,h.jsx)(`h1`,{className:`text-2xl md:text-4xl font-bold mb-4`,style:H,children:`HTML Editor & Preview`}),(0,h.jsx)(`p`,{className:`text-base md:text-xl`,style:U,children:`A WYSIWYG rich text editor with full formatting — inline marks, colors, fonts, alignment, lists, tables, images, and a safe HTML preview renderer. Theme-aware and accessible by default.`})]}),(0,h.jsxs)(`section`,{id:`basic`,className:`scroll-mt-8`,children:[(0,h.jsx)(`h2`,{className:`text-2xl font-semibold mb-4`,style:H,children:`Basic Usage`}),(0,h.jsx)(c,{})]}),(0,h.jsxs)(`section`,{id:`views`,className:`scroll-mt-8`,children:[(0,h.jsx)(`h2`,{className:`text-2xl font-semibold mb-4`,style:H,children:`View Modes`}),(0,h.jsx)(L,{})]}),(0,h.jsxs)(`section`,{id:`preview-only`,className:`scroll-mt-8`,children:[(0,h.jsx)(`h2`,{className:`text-2xl font-semibold mb-4`,style:H,children:`Preview Only`}),(0,h.jsx)(j,{})]}),(0,h.jsxs)(`section`,{id:`toolbar`,className:`scroll-mt-8`,children:[(0,h.jsx)(`h2`,{className:`text-2xl font-semibold mb-4`,style:H,children:`Custom Toolbar`}),(0,h.jsx)(y,{})]}),(0,h.jsxs)(`section`,{id:`upload-immediate`,className:`scroll-mt-8`,children:[(0,h.jsx)(`h2`,{className:`text-2xl font-semibold mb-4`,style:H,children:`Image Upload — Immediate`}),(0,h.jsx)(D,{})]}),(0,h.jsxs)(`section`,{id:`upload-deferred`,className:`scroll-mt-8`,children:[(0,h.jsx)(`h2`,{className:`text-2xl font-semibold mb-4`,style:H,children:`Image Upload — Deferred`}),(0,h.jsx)(C,{})]}),(0,h.jsxs)(`section`,{id:`readonly`,className:`scroll-mt-8`,children:[(0,h.jsx)(`h2`,{className:`text-2xl font-semibold mb-4`,style:H,children:`Read-only`}),(0,h.jsx)(P,{})]}),(0,h.jsxs)(`section`,{id:`import`,className:`scroll-mt-8`,children:[(0,h.jsx)(`h2`,{className:`text-2xl font-semibold mb-4`,style:H,children:`Import`}),(0,h.jsx)(i,{code:`import { HtmlEditor, HtmlPreview } from 'fluxo-ui/editors';
import type { HtmlEditorProps, HtmlEditorHandle, HtmlPreviewProps } from 'fluxo-ui/editors';`})]}),(0,h.jsxs)(`section`,{id:`editor-props`,className:`scroll-mt-8`,children:[(0,h.jsx)(`h2`,{className:`text-2xl font-semibold mb-4`,style:H,children:`HtmlEditor Props`}),(0,h.jsx)(s,{props:R})]}),(0,h.jsxs)(`section`,{id:`preview-props`,className:`scroll-mt-8`,children:[(0,h.jsx)(`h2`,{className:`text-2xl font-semibold mb-4`,style:H,children:`HtmlPreview Props`}),(0,h.jsx)(s,{props:z})]}),(0,h.jsxs)(`section`,{id:`features`,className:`scroll-mt-8`,children:[(0,h.jsx)(`h2`,{className:`text-2xl font-semibold mb-6`,style:H,children:`Features`}),(0,h.jsx)(a,{features:V})]})]});export{W as default};