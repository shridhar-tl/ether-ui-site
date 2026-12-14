import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{A as t,it as n,n as r,rt as i,st as a}from"../index.BF4D_GjB.js";import{t as o}from"./CodeBlock-C_lzLmq5.js";import{t as s}from"./FeatureCard-BqYHpdH_.js";import{t as c}from"./PageLayout-w2LXFJTZ.js";import{t as l}from"./ComponentDemo-DrRPdujy.js";import{t as u}from"./TextInput-gdncz0ph.js";import{t as d}from"./state-Du8S_aia.js";import{t as f}from"./react-hooks-D2HrXj3a.js";import{t as p}from"./undo-redo-uXVRdNoa.js";import{t as m}from"./FieldLabel-Ben-jIlI.js";var h=(e=300)=>t=>{let n=null,r=null,i,a,o=t.setState;return t.setState=(s,c,l)=>{let u=typeof s==`function`?s(t.getState()):s,d,f=!1;typeof c==`function`?(d=c,f=l||!1):typeof c==`boolean`&&(f=c),r=f?u:r?{...r,...u}:u,i=d,a=f,n&&clearTimeout(n),n=setTimeout(()=>{r&&(o(r,i,a),r=null,i=void 0,a=void 0),n=null},e)},t},g=e=>t=>(t.on(`init`,t=>{(!e||e(t))&&(console.group(`🚀 Store Initialized`),console.log(`State:`,t),console.groupEnd())}),t.on(`change`,(t,{previous:n})=>{(!e||e(t,n))&&(console.group(`🔄 State Changed`),console.log(`Previous:`,n),console.log(`Current:`,t),console.groupEnd())}),t);function _(e){return t=>{let n=0,r=e.rollbackStrategy??`snapshot`,i=(i,a,o)=>{let s=r===`snapshot`?structuredClone(t.getState()):null,c,l=!1;typeof a==`function`?(c=a,l=o===!0):typeof a==`boolean`&&(l=a),n++,t.setState(i,i=>{c?.(i);let a=s??i;Promise.resolve().then(()=>e.commit(i,a)).then(()=>{e.onCommit?.(i)}).catch(n=>{r===`snapshot`&&s&&t.setState(s,!0),e.onRollback?.(a,i,n)}).finally(()=>{n--})},l)};return{...t,optimistic:i,isPending:()=>n>0,pendingCount:()=>n}}}var v=e=>typeof e==`object`&&!!e&&typeof e.getItem==`function`&&typeof e.length==`number`&&typeof e.key==`function`,y=e=>{try{return e===`local`?globalThis.localStorage:globalThis.sessionStorage}catch{return}},b=e=>typeof e==`string`?{getItem:t=>y(e)?.getItem(t)??null,setItem:(t,n)=>y(e)?.setItem(t,n),removeItem:t=>y(e)?.removeItem(t)}:v(e)?{getItem:t=>e.getItem(t),setItem:(t,n)=>e.setItem(t,n),removeItem:t=>e.removeItem(t)}:e,x=e=>typeof e==`object`&&!!e&&Object.getPrototypeOf(e)===Object.prototype,S=(e,t)=>{if(!x(e)||!x(t))return t;let n={...e};for(let[r,i]of Object.entries(t))n[r]=S(e[r],i);return n},C=(e,t,n)=>{if(!e||typeof e!=`object`)return e;if(n===`include`){let n=Array.isArray(e)?[]:{};for(let r of t){let t=String(r).split(`.`),i=e,a=n;for(let e=0;e<t.length;e++){let n=t[e];if(i==null)break;e===t.length-1?a[n]=i[n]:(a[n]===void 0&&(a[n]={}),a=a[n],i=i[n])}}return n}let r=JSON.parse(JSON.stringify(e));for(let e of t){let t=String(e).split(`.`),n=r;for(let e=0;e<t.length-1&&n!=null;e++)n=n[t[e]];n&&typeof n==`object`&&delete n[t[t.length-1]]}return r};function w(e={}){return t=>{let n=b(e.storage??`local`),r=e.key??`fluxo-store`,i=e.include?.map(String),a=e.exclude?.map(String),o=e.version??0,s=e.debounceMs??0,c=e.serialize??JSON.stringify,l=e.deserialize??JSON.parse,u=e.onError??((e,t)=>console.error(`persistMiddleware [${t}]:`,e)),d=e=>i&&i.length?C(e,i,`include`):a&&a.length?C(e,a,`exclude`):e,f=!1,p=!1,m=new Set,h=null,g=null,_=e=>{try{let t=d(e),i=c({__v:o,state:t});if(i===g)return;g=i;let a=n.setItem(r,i);a instanceof Promise&&a.catch(e=>u(e,`save`))}catch(e){u(e,`save`)}},v=e=>{s>0?(h&&clearTimeout(h),h=setTimeout(()=>{_(e),h=null},s)):_(e)},y=t.setState,x=(e,t)=>{m!==`all`&&(t||!e||typeof e!=`object`||Array.isArray(e)?m=`all`:Object.keys(e).forEach(e=>m.add(e)))};t.setState=((e,t,n)=>{if(f)return y(e,t,n);let r=typeof t==`boolean`?t:n===!0,i=typeof e==`function`?t=>{let n=e(t);return x(n,r),n}:(x(e,r),e);return y(i,t,n)});let w=()=>{f=!0,m=new Set;let n=t.getState();p&&(p=!1,v(n)),e.onHydrate?.(n)},T=async()=>{let t=await n.getItem(r);if(t==null)return;let i=l(t),a=typeof i?.__v==`number`?i.__v:0,s=i?.state??i;if(a===o)return s;if(e.migrate)try{return e.migrate(s,a)}catch(e){u(e,`migrate`);return}},E=(e,t)=>{if(m===`all`)return{};let n=m,r={};for(let[i,a]of Object.entries(t))n.has(i)||(r[i]=S(e[i],a));return r};return t.on(`change`,e=>{f?v(e):p=!0}),(async()=>{let e;try{e=await T()}catch(e){u(e,`load`)}if(e&&typeof e==`object`){let t=e;y(e=>E(e,t),w)}else w()})(),t}}var T=()=>Math.random().toString(36).slice(2,10),E=e=>{try{return JSON.stringify(e)}catch{return}};function ee(e){return t=>{let n=typeof e.transport==`function`?e.transport():e.transport,r=e.instanceId??T(),i=e.resolve??`remote-wins`,a=t=>e.filter?e.filter(t):t,o,s=(e,t)=>i===`remote-wins`||i===`merge`?t:i(e,t);return n.onReceive(n=>{if(!n||typeof n!=`object`||n.senderId===r||e.accept&&!e.accept(n))return;let c=n.state;if(c==null||i===`local-wins`)return;let l=i===`remote-wins`&&!e.filter;t.setState(e=>{let t=s(e,c);return o=E(a(l?t:{...e,...t})),t},l)}),t.on(`change`,e=>{let t=a(e),i=E(t);(i===void 0||i!==o)&&(o=i,n.send({senderId:r,state:t}))}),t}}function te(e){if(typeof BroadcastChannel>`u`)return{send:()=>{},onReceive:()=>()=>{}};let t=new BroadcastChannel(e);return{send:e=>t.postMessage(e),onReceive:e=>{let n=t=>e(t.data);return t.addEventListener(`message`,n),()=>t.removeEventListener(`message`,n)},close:()=>t.close()}}var ne=(e=100)=>t=>{let n=0,r=null,i=null,a,o,s=t.setState,c=()=>{i&&(n=Date.now(),s(i,a,o),i=null,a=void 0,o=void 0)};return t.setState=(s,l,u)=>{let d=typeof s==`function`?s(t.getState()):s,f,p=!1;typeof l==`function`?(f=l,p=u||!1):typeof l==`boolean`&&(p=l),i=p?d:i?{...i,...d}:d,a=f,o=p;let m=Date.now()-n;m>=e?c():(r&&clearTimeout(r),r=setTimeout(()=>{c(),r=null},e-m))},t},re=e=>e&&typeof e.safeParse==`function`,ie=e=>e&&typeof e.parse==`function`,D=e=>{let t={};if(!Array.isArray(e))return t;for(let n of e){let e=Array.isArray(n?.path)?n.path.join(`.`):String(n?.path??`_`),r=String(n?.message??`Invalid`);t[e]||(t[e]=r)}return t},ae=(e,t)=>{if(re(e)){let n=e.safeParse(t);if(n.success)return;let r=n.error.issues??n.error.errors??[];return r.length?D(r):{_:n.error.message??`Validation failed`}}if(ie(e))try{e.parse(t);return}catch(e){let t=e?.issues??e?.errors;return Array.isArray(t)?D(t):{_:e?.message??String(e)}}};function O(e){let t=e.behavior??`reject`;return n=>{let r=n.setState,i=t=>{e.onValidationError&&e.onValidationError(t)},a=(e,t)=>{let r=n.getState();if(typeof e==`function`){let n=e(r);return t?n:{...r,...n}}return t?e:{...r,...e}};return n.setState=(o,s,c)=>{let l,u=!1;typeof s==`function`?(l=s,u=c===!0):typeof s==`boolean`&&(u=s);let d=a(o,u),f;if(e.validator){let t=e.validator(d);t&&Object.keys(t).length>0&&(f=t)}!f&&e.schema&&(f=ae(e.schema,d)),f&&Object.keys(f).length>0&&(i(f),t===`reject`)||(r(o,l,u),e.asyncValidator&&Promise.resolve().then(()=>e.asyncValidator(n.getState())).then(e=>{e&&Object.keys(e).length>0&&i(e)}).catch(e=>{i({_:e?.message??String(e)})}))},n}}var k=e(n(),1),A=e(a(),1),j=i(),oe=`// A middleware is just a function that takes the store and returns a (usually wrapped) store.
import type { Middleware, Store } from 'fluxo-ui/store';

const myMiddleware: Middleware<MyState> = (store: Store<MyState>) => {
  // Inspect, wrap, or augment the store, then return it.
  return store;
};

const store = create<MyState>(() => initial, [myMiddleware]);
`,se=`// Pattern 1: Wrap setState — useful for throttling, validating, transforming writes.
const upperCaseNames: Middleware<{ name: string }> = (store) => {
  const original = store.setState;
  store.setState = (next, ...rest) => {
    if (typeof next !== 'function' && next?.name) next.name = next.name.toUpperCase();
    return original(next as any, ...rest as [any, any?]);
  };
  return store;
};
`,ce=`// Pattern 2: Subscribe via store.on() — useful for logging, persistence, broadcasting.
const auditMiddleware: Middleware<any> = (store) => {
  store.on('change', (state, { previous }) => {
    track('state_changed', { previous, state });
  });
  return store;
};
`,le=`// Pattern 3: Augment the returned store with new methods — useful for undo/redo, optimistic, etc.
interface SnapshotStore<T> extends Store<T> {
  snapshot: () => T;
}

const snapshotMiddleware = <T,>(store: Store<T>): SnapshotStore<T> => {
  return {
    ...store,
    snapshot: () => structuredClone(store.getState()),
  };
};
`,ue=`// Order matters: middlewares wrap left-to-right.
// The leftmost middleware sees user calls first; the rightmost is closest to the underlying store.
const store = create(() => initial, [
  loggerMiddleware(),       // sees the original setState from the user
  throttleMiddleware(100),  // throttles before the change reaches persist
  persistMiddleware({ debounceMs: 200 }),
]);
`,de=()=>{let{isDark:e}=r();return(0,j.jsx)(l,{title:`Build Your Own Middleware`,description:`The middleware contract is one line. Three patterns cover almost every use case.`,centered:!1,children:(0,j.jsxs)(`div`,{className:`p-6 flex flex-col gap-5`,children:[(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`h3`,{className:(0,k.default)(`text-base font-semibold mb-2`,{"text-gray-200":e,"text-gray-800":!e}),children:`The contract`}),(0,j.jsx)(o,{code:oe,language:`ts`})]}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`h3`,{className:(0,k.default)(`text-base font-semibold mb-2`,{"text-gray-200":e,"text-gray-800":!e}),children:`Pattern 1 — wrap setState`}),(0,j.jsx)(o,{code:se,language:`ts`})]}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`h3`,{className:(0,k.default)(`text-base font-semibold mb-2`,{"text-gray-200":e,"text-gray-800":!e}),children:`Pattern 2 — subscribe via store.on()`}),(0,j.jsx)(o,{code:ce,language:`ts`})]}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`h3`,{className:(0,k.default)(`text-base font-semibold mb-2`,{"text-gray-200":e,"text-gray-800":!e}),children:`Pattern 3 — augment the store`}),(0,j.jsx)(o,{code:le,language:`ts`})]}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`h3`,{className:(0,k.default)(`text-base font-semibold mb-2`,{"text-gray-200":e,"text-gray-800":!e}),children:`Composition order`}),(0,j.jsx)(o,{code:ue,language:`ts`})]})]})})},M=d(()=>({query:``,searchCount:0}),[h(500)]),fe=f(M),N=d(()=>({query:``,searchCount:0})),pe=f(N),me=`import { create, createHook } from 'fluxo-ui/store';
import { debounceMiddleware } from 'fluxo-ui/store/middlewares';

const store = create<{ query: string }>(
  () => ({ query: '' }),
  [debounceMiddleware(500)]
);
const useStore = createHook(store);

function SearchInput() {
  const { query } = useStore();
  // State only updates 500ms after the user stops typing
  return (
    <TextInput
      value={query}
      onChange={(e) => store.setState({ query: e.value })}
      placeholder="Type to search..."
    />
  );
}`,P=({title:e,store:t,hook:n})=>{let{isDark:i}=r(),a=n(),o=(0,A.useRef)(0);return o.current++,(0,j.jsxs)(`div`,{className:(0,k.default)(`flex-1 rounded-lg border p-4`,{"border-white/10 bg-white/5":i,"border-gray-200 bg-gray-50":!i}),children:[(0,j.jsx)(`div`,{className:(0,k.default)(`text-xs font-semibold uppercase tracking-wider mb-3`,{"text-gray-400":i,"text-gray-500":!i}),children:e}),(0,j.jsx)(u,{value:a.query,onChange:e=>t.setState({query:e.value,searchCount:t.getState().searchCount+1}),placeholder:`Type rapidly...`}),(0,j.jsxs)(`div`,{className:(0,k.default)(`mt-3 text-sm space-y-1`,{"text-gray-300":i,"text-gray-600":!i}),children:[(0,j.jsxs)(`div`,{children:[`Updates: `,(0,j.jsx)(`span`,{className:`font-bold text-[var(--eui-primary)]`,children:a.searchCount})]}),(0,j.jsxs)(`div`,{children:[`Renders: `,(0,j.jsx)(`span`,{className:`font-bold text-[var(--eui-primary)]`,children:o.current})]})]})]})},he=()=>(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(l,{title:`Debounce`,description:`Delay state updates until input activity stops. Compare debounced vs immediate updates.`,children:(0,j.jsxs)(`div`,{className:`flex gap-4 flex-col sm:flex-row w-full`,children:[(0,j.jsx)(P,{title:`With Debounce (500ms)`,store:M,hook:fe}),(0,j.jsx)(P,{title:`Without Debounce`,store:N,hook:pe})]})}),(0,j.jsx)(`div`,{className:`mt-4`,children:(0,j.jsx)(o,{code:me,language:`tsx`})})]}),F=d(()=>({count:0,label:`Hello`}),[g()]),ge=f(F),I=`import { create, createHook } from 'fluxo-ui/store';
import { loggerMiddleware } from 'fluxo-ui/store/middlewares';

const store = create<{ count: number; label: string }>(
  () => ({ count: 0, label: 'Hello' }),
  [loggerMiddleware()]
);
const useStore = createHook(store);

// With predicate — only log when count changes
const store2 = create<{ count: number }>(
  () => ({ count: 0 }),
  [loggerMiddleware((state, previous) => state.count !== previous?.count)]
);

// Open browser DevTools console to see logs`,L=()=>{let{isDark:e}=r(),{count:n,label:i}=ge(),[a,s]=(0,A.useState)(!0);return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(l,{title:`Logger`,description:`Logs state changes to the browser console with loggerMiddleware`,children:(0,j.jsxs)(`div`,{className:`flex flex-col items-center gap-4`,children:[a&&(0,j.jsxs)(`div`,{className:(0,k.default)(`text-xs px-4 py-2 rounded-lg flex items-center gap-2`,{"bg-blue-500/10 text-blue-400 border border-blue-500/20":e,"bg-blue-50 text-blue-700 border border-blue-200":!e}),children:[`Open browser DevTools console to see the logs`,(0,j.jsx)(t,{label:`×`,size:`xs`,layout:`plain`,onClick:()=>s(!1)})]}),(0,j.jsxs)(`div`,{className:(0,k.default)(`text-sm`,{"text-gray-300":e,"text-gray-700":!e}),children:[`Count: `,(0,j.jsx)(`span`,{className:`font-bold text-[var(--eui-primary)]`,children:n}),` · `,`Label: `,(0,j.jsx)(`span`,{className:`font-bold text-[var(--eui-primary)]`,children:i})]}),(0,j.jsxs)(`div`,{className:`flex gap-2`,children:[(0,j.jsx)(t,{label:`Increment`,size:`sm`,onClick:()=>F.setState(e=>({count:e.count+1}))}),(0,j.jsx)(t,{label:`Change Label`,size:`sm`,onClick:()=>F.setState({label:i===`Hello`?`World`:`Hello`})}),(0,j.jsx)(t,{label:`Reset`,size:`sm`,variant:`secondary`,onClick:()=>F.reset()})]})]})}),(0,j.jsx)(`div`,{className:`mt-4`,children:(0,j.jsx)(o,{code:I,language:`tsx`})})]})},_e=(e,t)=>new Promise((n,r)=>{setTimeout(()=>{Math.random()<e.value?r(Error(`Server rejected the change`)):n()},t)}),R={value:.4},z=d(()=>({likes:0,serverLikes:0}),[_({commit:async e=>{await _e(R,600),z.setState({serverLikes:e.likes})}})]),ve=f(z),ye=`import { create } from 'fluxo-ui/store';
import { optimisticMiddleware } from 'fluxo-ui/store/middlewares';

const store = create<LikeState>(
  () => ({ likes: 0, serverLikes: 0 }),
  [optimisticMiddleware<LikeState>({
    commit: async (next) => {
      // Send to server. If this rejects, the state automatically rolls back.
      await fetch('/api/likes', { method: 'POST', body: JSON.stringify(next) });
      store.setState({ serverLikes: next.likes });
    },
    onRollback: (prev, attempted, error) => {
      showSnackbar({ severity: 'error', message: 'Save failed — reverted' });
    },
  })]
);

// Use store.optimistic() instead of setState() for changes that need server confirmation
store.optimistic((s) => ({ likes: s.likes + 1 }));
`,be=()=>{let{isDark:e}=r(),n=ve(),[i,a]=(0,A.useState)([]),s=(0,A.useRef)(0);return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(l,{title:`Optimistic Updates with Auto-Rollback`,description:`Click +1 — UI updates immediately. A simulated server fails ~40% of the time. On failure the change rolls back automatically.`,children:(0,j.jsxs)(`div`,{className:`flex flex-col items-center gap-4 w-full max-w-md`,children:[(0,j.jsxs)(`div`,{className:`flex gap-8`,children:[(0,j.jsxs)(`div`,{className:`text-center`,children:[(0,j.jsx)(`div`,{className:(0,k.default)(`text-xs uppercase tracking-wide mb-1`,{"text-gray-500":e,"text-gray-400":!e}),children:`Optimistic`}),(0,j.jsx)(`div`,{className:`text-4xl font-bold tabular-nums text-[var(--eui-primary)]`,children:n.likes})]}),(0,j.jsxs)(`div`,{className:`text-center`,children:[(0,j.jsx)(`div`,{className:(0,k.default)(`text-xs uppercase tracking-wide mb-1`,{"text-gray-500":e,"text-gray-400":!e}),children:`Server`}),(0,j.jsx)(`div`,{className:(0,k.default)(`text-4xl font-bold tabular-nums`,{"text-emerald-400":e,"text-emerald-600":!e}),children:n.serverLikes})]})]}),(0,j.jsxs)(`div`,{className:`flex gap-2 flex-wrap justify-center`,children:[(0,j.jsx)(t,{label:`+1 Like (optimistic)`,size:`sm`,onClick:()=>{s.current++;let e=s.current;z.optimistic(e=>({likes:e.likes+1})),a(t=>[...t.slice(-9),`#${e} optimistic +1 (sending...)`]),setTimeout(()=>{let t=z.getState(),n=t.likes===t.serverLikes;a(r=>[...r.slice(-9),`#${e} ${n?`committed`:`rolled back`} → likes=${t.likes}`])},700)}}),(0,j.jsx)(t,{label:`Lower failure rate`,size:`sm`,variant:`secondary`,onClick:()=>{R.value=.05,a(e=>[...e.slice(-9),`failure rate → 5%`])}}),(0,j.jsx)(t,{label:`Reset`,size:`sm`,variant:`secondary`,onClick:()=>z.setState({likes:0,serverLikes:0},!0)})]}),(0,j.jsxs)(`div`,{className:(0,k.default)(`w-full text-xs font-mono p-3 rounded max-h-40 overflow-auto`,{"bg-black/30 text-gray-300":e,"bg-gray-100 text-gray-700":!e}),children:[i.length===0&&(0,j.jsx)(`div`,{className:`italic opacity-60`,children:`Click +1 to see commits and rollbacks`}),i.map((e,t)=>(0,j.jsx)(`div`,{children:e},t))]})]})}),(0,j.jsx)(`div`,{className:`mt-4`,children:(0,j.jsx)(o,{code:ye,language:`tsx`})})]})},B=`fluxo-store-demo-persist`,V=d(()=>({count:0}),[w({storage:`local`,key:B})]),xe=f(V);function H(){try{let e=localStorage.getItem(B);if(e){let t=JSON.parse(e).state?.count;return typeof t==`number`?t:null}}catch{}return null}var Se=`import { create, createHook } from 'fluxo-ui/store';
import { persistMiddleware } from 'fluxo-ui/store/middlewares';

const store = create<{ count: number }>(
  () => ({ count: 0 }),
  [persistMiddleware({ storage: 'local', key: 'my-app-counter' })]
);
const useStore = createHook(store);

function PersistDemo() {
  const { count } = useStore();

  return (
    <div>
      <span>Persisted count: {count}</span>
      <Button label="Increment"
        onClick={() => store.setState(s => ({ count: s.count + 1 }))} />
      <Button label="Refresh Page"
        onClick={() => window.location.reload()} />
    </div>
  );
}`,Ce=()=>{let{isDark:e}=r(),{count:n}=xe(),[i,a]=(0,A.useState)(!0),[s]=(0,A.useState)(()=>H()!==null&&H()!==0),[c,u]=(0,A.useState)(!1);(0,A.useEffect)(()=>{if(n===0)return;u(!0);let e=setTimeout(()=>u(!1),1200);return()=>clearTimeout(e)},[n]);let d=(0,A.useMemo)(()=>{try{return localStorage.getItem(B)}catch{return null}},[n]);return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(l,{title:`Persistence`,description:`Automatically save and restore state from localStorage with persistMiddleware`,children:(0,j.jsxs)(`div`,{className:`flex flex-col items-center gap-4`,children:[i?(0,j.jsxs)(j.Fragment,{children:[s&&(0,j.jsxs)(`div`,{className:(0,k.default)(`flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full`,{"bg-blue-500/15 text-blue-400 border border-blue-500/25":e,"bg-blue-50 text-blue-700 border border-blue-200":!e}),children:[(0,j.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 20 20`,fill:`currentColor`,className:`w-3.5 h-3.5`,children:(0,j.jsx)(`path`,{fillRule:`evenodd`,d:`M15.312 11.424a5.5 5.5 0 0 1-9.201 2.466l-.312-.311h2.433a.75.75 0 0 0 0-1.5H4.598a.75.75 0 0 0-.75.75v3.634a.75.75 0 0 0 1.5 0v-2.033l.312.311a7 7 0 0 0 11.712-3.138.75.75 0 0 0-1.449-.389Zm-1.873-5.848a7 7 0 0 0-11.712 3.138.75.75 0 0 0 1.449.389 5.5 5.5 0 0 1 9.201-2.466l.312.311H10.256a.75.75 0 0 0 0 1.5h3.634a.75.75 0 0 0 .75-.75V4.064a.75.75 0 0 0-1.5 0v2.033l-.312-.311Z`,clipRule:`evenodd`})}),`Restored from localStorage`]}),(0,j.jsxs)(`div`,{className:`relative flex items-center gap-3`,children:[(0,j.jsx)(`div`,{className:`text-4xl font-bold tabular-nums text-[var(--eui-primary)]`,children:n}),(0,j.jsx)(`div`,{className:(0,k.default)(`absolute -right-16 top-1/2 -translate-y-1/2 text-xs font-medium px-2 py-0.5 rounded transition-opacity duration-300`,c?`opacity-100`:`opacity-0`,{"bg-green-500/15 text-green-400":e,"bg-green-50 text-green-600":!e}),children:`Saved`})]}),(0,j.jsx)(`div`,{className:(0,k.default)(`text-xs text-center px-4 py-2 rounded-lg max-w-sm`,{"bg-green-500/10 text-green-400 border border-green-500/20":e,"bg-green-50 text-green-700 border border-green-200":!e}),children:`This value is persisted to localStorage. Try refreshing the page — the count will be restored!`}),(0,j.jsxs)(`div`,{className:`flex gap-2 flex-wrap justify-center`,children:[(0,j.jsx)(t,{label:`Increment`,size:`sm`,onClick:()=>V.setState(e=>({count:e.count+1}))}),(0,j.jsx)(t,{label:`Decrement`,size:`sm`,variant:`secondary`,onClick:()=>V.setState(e=>({count:e.count-1}))}),(0,j.jsx)(t,{label:`Refresh Page`,size:`sm`,variant:`info`,onClick:()=>window.location.reload()}),(0,j.jsx)(t,{label:`Unmount`,size:`sm`,variant:`warning`,onClick:()=>a(!1)})]}),(0,j.jsxs)(`div`,{className:(0,k.default)(`w-full max-w-md rounded-lg px-4 py-3 text-xs font-mono`,{"bg-white/5 text-gray-400 border border-white/10":e,"bg-gray-50 text-gray-500 border border-gray-200":!e}),children:[(0,j.jsxs)(`div`,{className:(0,k.default)(`text-[10px] uppercase tracking-wider font-semibold mb-1`,{"text-gray-500":e,"text-gray-400":!e}),children:[`localStorage["`,B,`"]`]}),(0,j.jsx)(`div`,{className:`truncate`,children:d||`null`})]})]}):(0,j.jsxs)(`div`,{className:`flex flex-col items-center gap-3`,children:[(0,j.jsx)(`div`,{className:(0,k.default)(`text-sm`,{"text-gray-400":e,"text-gray-500":!e}),children:`Component unmounted. Value is persisted in localStorage.`}),(0,j.jsx)(t,{label:`Remount`,size:`sm`,variant:`success`,onClick:()=>a(!0)})]}),(0,j.jsx)(t,{label:`Clear Storage & Reset`,size:`xs`,variant:`secondary`,layout:`plain`,onClick:()=>{localStorage.removeItem(B),V.reset()}})]})}),(0,j.jsx)(`div`,{className:`mt-4`,children:(0,j.jsx)(o,{code:Se,language:`tsx`})})]})},U=Math.random().toString(36).slice(2,6).toUpperCase(),W=d(()=>({count:0,lastUpdatedBy:`none`}),[ee({transport:te(`fluxo-ui-demo-sync`),resolve:`merge`})]),we=f(W),Te=`import { create } from 'fluxo-ui/store';
import {
  syncMiddleware,
  broadcastChannelTransport,
  webSocketTransport,
  storageEventTransport,
} from 'fluxo-ui/store/middlewares';

const store = create<SyncState>(() => ({ count: 0 }), [
  syncMiddleware<SyncState>({
    transport: broadcastChannelTransport('my-app'),       // or webSocketTransport('wss://...')
    resolve: 'merge',                                      // 'remote-wins' | 'local-wins' | 'merge' | (local, remote) => Partial<T>
  }),
]);

// Implement your own SyncTransport to use any other channel:
// { send(msg), onReceive(handler): unsubscribe, close?() }
`,Ee=()=>{let{isDark:e}=r(),n=we();return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(l,{title:`Sync Middleware (Pluggable Transport)`,description:`syncMiddleware abstracts the transport. Below uses BroadcastChannel; the same store can swap to WebSocket or a custom transport without changing call sites. Open the page in two tabs to see updates flow through.`,children:(0,j.jsxs)(`div`,{className:`flex flex-col items-center gap-4 w-full max-w-sm mx-auto`,children:[(0,j.jsxs)(`div`,{className:(0,k.default)(`text-xs font-mono px-2 py-1 rounded`,{"bg-white/10 text-gray-400":e,"bg-gray-100 text-gray-500":!e}),children:[`Tab ID: `,U]}),(0,j.jsx)(`div`,{className:`text-4xl font-bold tabular-nums text-[var(--eui-primary)]`,children:n.count}),n.lastUpdatedBy!==`none`&&(0,j.jsxs)(`div`,{className:(0,k.default)(`text-xs`,{"text-gray-400":e,"text-gray-500":!e}),children:[`Last updated by: `,n.lastUpdatedBy===U?`this tab`:`tab ${n.lastUpdatedBy}`]}),(0,j.jsxs)(`div`,{className:`flex gap-2`,children:[(0,j.jsx)(t,{label:`+1`,size:`sm`,onClick:()=>W.setState(e=>({count:e.count+1,lastUpdatedBy:U}))}),(0,j.jsx)(t,{label:`+5`,size:`sm`,onClick:()=>W.setState(e=>({count:e.count+5,lastUpdatedBy:U}))}),(0,j.jsx)(t,{label:`Reset`,size:`sm`,variant:`secondary`,onClick:()=>W.setState({count:0,lastUpdatedBy:U})})]})]})}),(0,j.jsx)(`div`,{className:`mt-4`,children:(0,j.jsx)(o,{code:Te,language:`tsx`})})]})},G=d(()=>({value:0}),[ne(500)]),De=f(G),K=d(()=>({value:0})),Oe=f(K),ke=`import { create, createHook } from 'fluxo-ui/store';
import { throttleMiddleware } from 'fluxo-ui/store/middlewares';

// Updates are batched within a 500ms window
const store = create<{ value: number }>(
  () => ({ value: 0 }),
  [throttleMiddleware(500)]
);
const useStore = createHook(store);

function ThrottleDemo() {
  const { value } = useStore();

  const handleRapidClicks = () => {
    // These rapid calls are merged and applied once after 500ms
    for (let i = 0; i < 10; i++) {
      store.setState((s) => ({ value: s.value + 1 }));
    }
  };

  return (
    <div>
      <span>Value: {value}</span>
      <Button label="Rapid +10" onClick={handleRapidClicks} />
    </div>
  );
}`,Ae=()=>{let{isDark:e}=r(),n=(0,A.useRef)(0),i=(0,A.useRef)(0);n.current++;let{value:a}=De();i.current++;let{value:s}=Oe();return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(l,{title:`Throttle`,description:`Batch rapid state updates within a time window using throttleMiddleware`,centered:!1,children:(0,j.jsx)(`div`,{className:`p-6`,children:(0,j.jsxs)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 gap-4`,children:[(0,j.jsxs)(`div`,{className:(0,k.default)(`rounded-lg p-4 border text-center`,{"border-white/10 bg-white/5":e,"border-gray-200 bg-gray-50":!e}),children:[(0,j.jsx)(`div`,{className:(0,k.default)(`text-xs uppercase tracking-wide mb-2 font-semibold`,{"text-gray-500":e,"text-gray-400":!e}),children:`With Throttle (500ms)`}),(0,j.jsx)(`div`,{className:`text-3xl font-bold tabular-nums text-[var(--eui-primary)] mb-1`,children:a}),(0,j.jsxs)(`div`,{className:(0,k.default)(`text-xs mb-3`,{"text-gray-500":e,"text-gray-400":!e}),children:[`Renders: `,n.current]}),(0,j.jsx)(t,{label:`Rapid +10`,size:`sm`,onClick:()=>{for(let e=0;e<10;e++)G.setState(e=>({value:e.value+1}))}})]}),(0,j.jsxs)(`div`,{className:(0,k.default)(`rounded-lg p-4 border text-center`,{"border-white/10 bg-white/5":e,"border-gray-200 bg-gray-50":!e}),children:[(0,j.jsx)(`div`,{className:(0,k.default)(`text-xs uppercase tracking-wide mb-2 font-semibold`,{"text-gray-500":e,"text-gray-400":!e}),children:`Without Throttle`}),(0,j.jsx)(`div`,{className:`text-3xl font-bold tabular-nums text-[var(--eui-primary)] mb-1`,children:s}),(0,j.jsxs)(`div`,{className:(0,k.default)(`text-xs mb-3`,{"text-gray-500":e,"text-gray-400":!e}),children:[`Renders: `,i.current]}),(0,j.jsx)(t,{label:`Rapid +10`,size:`sm`,onClick:()=>{for(let e=0;e<10;e++)K.setState(e=>({value:e.value+1}))}})]})]})})}),(0,j.jsx)(`div`,{className:`mt-4`,children:(0,j.jsx)(o,{code:ke,language:`tsx`})})]})},q=d(()=>({value:0}),[p({maxHistorySize:20})]),je=f(q),J=q,Me=`import { create, createHook } from 'fluxo-ui/store';
import { undoRedoMiddleware } from 'fluxo-ui/store/middlewares';
import type { UndoRedoStateProps, UndoRedoStore } from 'fluxo-ui/store/middlewares';

interface CounterState { value: number; }

const store = create<CounterState>(
  () => ({ value: 0 }),
  [undoRedoMiddleware({ maxHistorySize: 20 })]
);
const useStore = createHook<CounterState, CounterState & UndoRedoStateProps>(store);
const typedStore = store as UndoRedoStore<CounterState>;

function UndoDemo() {
  const { value, canUndo, canRedo } = useStore();

  return (
    <div>
      <span>{value}</span>
      <Button label="+1"
        onClick={() => store.setState(s => ({ value: s.value + 1 }))} />
      <Button label="+5"
        onClick={() => store.setState(s => ({ value: s.value + 5 }))} />
      <Button label="Undo" disabled={!canUndo}
        onClick={() => typedStore.undo()} />
      <Button label="Redo" disabled={!canRedo}
        onClick={() => typedStore.redo()} />
    </div>
  );
}`,Ne=()=>{let{value:e,canUndo:n,canRedo:r}=je();return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(l,{title:`Undo / Redo`,description:`Track state history and navigate back and forth with undoRedoMiddleware`,children:(0,j.jsxs)(`div`,{className:`flex flex-col items-center gap-4`,children:[(0,j.jsx)(`div`,{className:`text-4xl font-bold tabular-nums text-[var(--eui-primary)]`,children:e}),(0,j.jsxs)(`div`,{className:`flex gap-2 flex-wrap justify-center`,children:[(0,j.jsx)(t,{label:`+1`,size:`sm`,onClick:()=>q.setState(e=>({value:e.value+1}))}),(0,j.jsx)(t,{label:`+5`,size:`sm`,onClick:()=>q.setState(e=>({value:e.value+5}))}),(0,j.jsx)(t,{label:`Undo`,size:`sm`,variant:`secondary`,disabled:!n,onClick:()=>J.undo()}),(0,j.jsx)(t,{label:`Redo`,size:`sm`,variant:`secondary`,disabled:!r,onClick:()=>J.redo()})]})]})}),(0,j.jsx)(`div`,{className:`mt-4`,children:(0,j.jsx)(o,{code:Me,language:`tsx`})})]})},Y={current:{}},X=d(()=>({name:``,email:``,age:0}),[O({validator:e=>{let t={};return e.name.length>0&&e.name.length<2&&(t.name=`Name must be at least 2 characters`),e.name.length>50&&(t.name=`Name cannot exceed 50 characters`),e.email.length>0&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email)&&(t.email=`Please enter a valid email address`),e.age<0&&(t.age=`Age cannot be negative`),e.age>150&&(t.age=`Age cannot exceed 150`),Object.keys(t).length>0?t:void 0},onValidationError:e=>{Y.current=e}})]),Pe=f(X),Z={current:``},Q=d(()=>({amount:10}),[O({validator:e=>{let t={};return e.amount<0&&(t.amount=`Amount cannot be negative`),e.amount>100&&(t.amount=`Amount cannot exceed 100`),Object.keys(t).length>0?t:void 0},onValidationError:e=>{Z.current=e.amount||`Validation failed`}})]),Fe=f(Q),Ie=`import { create, createHook } from 'fluxo-ui/store';
import { validationMiddleware } from 'fluxo-ui/store/middlewares';

interface FormState {
  name: string;
  email: string;
  age: number;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const validationErrors: { current: FormErrors } = { current: {} };

const formStore = create<FormState>(
  () => ({ name: '', email: '', age: 0 }),
  [validationMiddleware<FormState>({
    validator: (state) => {
      const errors: FormErrors = {};
      if (state.name.length > 0 && state.name.length < 2) {
        errors.name = 'Name must be at least 2 characters';
      }
      if (state.email.length > 0 &&
          !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(state.email)) {
        errors.email = 'Please enter a valid email address';
      }
      if (state.age < 0) errors.age = 'Age cannot be negative';
      if (state.age > 150) errors.age = 'Age cannot exceed 150';
      return Object.keys(errors).length > 0 ? errors : undefined;
    },
    onValidationError: (errors) => {
      validationErrors.current = errors as FormErrors;
    }
  })]
);

const useFormStore = createHook(formStore);

function FormDemo() {
  const { name, email, age } = useFormStore();
  const [errors, setErrors] = useState<FormErrors>({});

  const updateField = (update: Partial<FormState>) => {
    validationErrors.current = {};
    formStore.setState(update);
    requestAnimationFrame(() => {
      setErrors({ ...validationErrors.current });
    });
  };

  return (
    <form>
      <TextInput label="Name" value={name}
        onChange={v => updateField({ name: v })} />
      {errors.name && <span className="error">{errors.name}</span>}

      <TextInput label="Email" value={email}
        onChange={v => updateField({ email: v })} />
      {errors.email && <span className="error">{errors.email}</span>}

      <TextInput label="Age" type="number" value={String(age)}
        onChange={v => updateField({ age: Number(v) })} />
      {errors.age && <span className="error">{errors.age}</span>}
    </form>
  );
}`,Le=()=>{let{isDark:e}=r(),{amount:n}=Fe(),[i,a]=(0,A.useState)(null),o=(0,A.useCallback)(e=>{Z.current=``,Q.setState({amount:e}),requestAnimationFrame(()=>{Z.current?a(Z.current):a(null)})},[]);return(0,j.jsx)(l,{title:`Basic Validation`,description:`Reject invalid state updates with validationMiddleware. Invalid setState calls are blocked entirely.`,children:(0,j.jsxs)(`div`,{className:`flex flex-col items-center gap-4`,children:[(0,j.jsx)(`div`,{className:`text-4xl font-bold tabular-nums text-[var(--eui-primary)]`,children:n}),(0,j.jsx)(`div`,{className:(0,k.default)(`text-xs`,{"text-gray-500":e,"text-gray-400":!e}),children:`Valid range: 0 to 100`}),i&&(0,j.jsxs)(`div`,{className:(0,k.default)(`flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg`,{"bg-red-500/10 text-red-400 border border-red-500/20":e,"bg-red-50 text-red-600 border border-red-200":!e}),children:[(0,j.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 20 20`,fill:`currentColor`,className:`w-4 h-4 shrink-0`,children:(0,j.jsx)(`path`,{fillRule:`evenodd`,d:`M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z`,clipRule:`evenodd`})}),i]}),(0,j.jsxs)(`div`,{className:`flex gap-2 flex-wrap justify-center`,children:[(0,j.jsx)(t,{label:`+10`,size:`sm`,onClick:()=>o(n+10)}),(0,j.jsx)(t,{label:`-10`,size:`sm`,onClick:()=>o(n-10)}),(0,j.jsx)(t,{label:`Set -5 (blocked)`,size:`sm`,variant:`danger`,onClick:()=>o(-5)}),(0,j.jsx)(t,{label:`Set 150 (blocked)`,size:`sm`,variant:`danger`,onClick:()=>o(150)})]})]})})},$=()=>{let{isDark:e}=r(),{name:n,email:i,age:a}=Pe(),[o,s]=(0,A.useState)({}),[c,d]=(0,A.useState)(new Set),[f,p]=(0,A.useState)(!1),[h,g]=(0,A.useState)(!1),_=(0,A.useCallback)((e,t)=>{Y.current={},X.setState({[e]:t}),d(t=>new Set(t).add(e)),requestAnimationFrame(()=>{s(t=>{let n={...t};return Y.current[e]?n[e]=Y.current[e]:delete n[e],n}),g(!1)})},[]),v=(0,A.useCallback)(()=>{p(!0),d(new Set([`name`,`email`,`age`]));let e=X.getState(),t={};e.name||(t.name=`Name is required`),e.email||(t.email=`Email is required`),e.age||(t.age=`Age is required`);let n={...t,...o};Object.keys(n).length>0?(s(n),g(!1)):(s({}),g(!0))},[o]),y=(0,A.useCallback)(()=>{X.setState({name:``,email:``,age:0}),s({}),d(new Set),p(!1),g(!1)},[]),b=e=>(c.has(e)||f)&&!!o[e];return(0,j.jsx)(l,{title:`Form Validation`,description:`Field-level validation with per-field error messages. Invalid updates are rejected by the middleware.`,children:(0,j.jsxs)(`div`,{className:`w-full max-w-md mx-auto flex flex-col gap-4`,children:[(0,j.jsx)(m,{label:`Name`,error:b(`name`)?o.name:void 0,children:(0,j.jsx)(u,{value:n,placeholder:`Enter your name`,onChange:e=>_(`name`,e.value)})}),(0,j.jsx)(m,{label:`Email`,error:b(`email`)?o.email:void 0,children:(0,j.jsx)(u,{value:i,placeholder:`user@example.com`,onChange:e=>_(`email`,e.value)})}),(0,j.jsx)(m,{label:`Age`,error:b(`age`)?o.age:void 0,children:(0,j.jsx)(u,{value:a===0&&!c.has(`age`)?``:String(a),placeholder:`Enter your age`,onChange:e=>_(`age`,Number(e.value)||0)})}),h&&(0,j.jsxs)(`div`,{className:(0,k.default)(`flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-lg`,{"bg-green-500/10 text-green-400 border border-green-500/20":e,"bg-green-50 text-green-700 border border-green-200":!e}),children:[(0,j.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 20 20`,fill:`currentColor`,className:`w-4 h-4 shrink-0`,children:(0,j.jsx)(`path`,{fillRule:`evenodd`,d:`M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z`,clipRule:`evenodd`})}),`All fields are valid! Form submitted successfully.`]}),(0,j.jsxs)(`div`,{className:`flex gap-2 justify-end pt-2`,children:[(0,j.jsx)(t,{label:`Reset`,size:`sm`,variant:`secondary`,onClick:y}),(0,j.jsx)(t,{label:`Submit`,size:`sm`,onClick:v})]}),(0,j.jsxs)(`div`,{className:(0,k.default)(`rounded-lg px-4 py-3 text-xs font-mono`,{"bg-white/5 text-gray-400 border border-white/10":e,"bg-gray-50 text-gray-500 border border-gray-200":!e}),children:[(0,j.jsx)(`div`,{className:(0,k.default)(`text-[10px] uppercase tracking-wider font-semibold mb-2`,{"text-gray-500":e,"text-gray-400":!e}),children:`Current Store State`}),(0,j.jsx)(`pre`,{className:`whitespace-pre-wrap`,children:JSON.stringify({name:n,email:i,age:a},null,2)})]})]})})},Re=()=>(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(`div`,{className:`space-y-8`,children:[(0,j.jsx)(Le,{}),(0,j.jsx)($,{})]}),(0,j.jsx)(`div`,{className:`mt-4`,children:(0,j.jsx)(o,{code:Ie,language:`tsx`})})]}),ze=[{id:`undo-redo`,title:`Undo / Redo`,description:`Scoped, grouped, capped history`},{id:`persist`,title:`Persistence`,description:`Scoped, versioned, debounced`},{id:`optimistic`,title:`Optimistic`,description:`Apply locally, rollback on error`},{id:`validation`,title:`Validation`,description:`Function, schema, or async`},{id:`sync`,title:`Sync`,description:`Cross-tab + WS + custom transport`},{id:`logging`,title:`Logger`,description:`Console logging`},{id:`throttle`,title:`Throttle`,description:`Rate-limit updates`},{id:`debounce`,title:`Debounce`,description:`Delay until idle`},{id:`authoring`,title:`Build Your Own`,description:`Middleware contract`},{id:`import`,title:`Import`,description:`Import statement`},{id:`features`,title:`Features`,description:`Feature summary`}],Be=[{title:`Undo / Redo`,description:`Navigate state history with configurable max history size and one-call undo/redo`,icon:`M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3`},{title:`Persistence`,description:`Auto-save state to localStorage or sessionStorage with a configurable key`,icon:`M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375`},{title:`Validation`,description:`Intercept setState calls and reject updates that fail validation rules`,icon:`M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z`},{title:`Logger`,description:`Log state changes to the console with optional predicate filtering`,icon:`M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h13.5M6 7.5h3v3H6V7.5Z`},{title:`Throttle`,description:`Batch rapid setState calls within a configurable delay window to reduce noise`,icon:`M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z`},{title:`Debounce`,description:`Delay state updates until activity stops — ideal for search inputs and auto-save`,icon:`M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z`},{title:`Optimistic Updates`,description:`Apply changes locally, await an async commit, and roll back automatically when the commit rejects`,icon:`M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z`},{title:`Pluggable Sync`,description:`syncMiddleware accepts any transport — BroadcastChannel, storage event, WebSocket, or your own`,icon:`M3 8l4-4m0 0 4 4M7 4v16m10-4 4 4m0 0-4 4m4-4H7`},{title:`Composable`,description:`Middlewares are composable — stack multiple middlewares to combine behaviors`,icon:`M6.429 9.75 2.25 12l4.179 2.25m0-4.5 5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L21.75 12l-4.179 2.25m0 0L21.75 16.5 12 21.75 2.25 16.5l4.179-2.25m0 0 5.571 3 5.571-3`}],Ve=()=>{let{isDark:e}=r();return(0,j.jsxs)(c,{sectionNavItems:ze,children:[(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`h1`,{className:(0,k.default)(`text-2xl md:text-4xl font-bold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Store Middleware`}),(0,j.jsx)(`p`,{className:(0,k.default)(`text-xl leading-relaxed`,{"text-gray-400":e,"text-gray-600":!e}),children:`Composable middleware functions that extend store behavior. Add undo/redo, persistence, validation, logging, and throttling with a single line.`})]}),(0,j.jsxs)(`section`,{id:`undo-redo`,className:`scroll-mt-8`,children:[(0,j.jsx)(`h2`,{className:(0,k.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Undo / Redo`}),(0,j.jsx)(Ne,{})]}),(0,j.jsxs)(`section`,{id:`persist`,className:`scroll-mt-8`,children:[(0,j.jsx)(`h2`,{className:(0,k.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Persistence`}),(0,j.jsx)(Ce,{})]}),(0,j.jsxs)(`section`,{id:`optimistic`,className:`scroll-mt-8`,children:[(0,j.jsx)(`h2`,{className:(0,k.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Optimistic Updates`}),(0,j.jsx)(be,{})]}),(0,j.jsxs)(`section`,{id:`validation`,className:`scroll-mt-8`,children:[(0,j.jsx)(`h2`,{className:(0,k.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Validation`}),(0,j.jsx)(Re,{})]}),(0,j.jsxs)(`section`,{id:`sync`,className:`scroll-mt-8`,children:[(0,j.jsx)(`h2`,{className:(0,k.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Sync`}),(0,j.jsx)(Ee,{})]}),(0,j.jsxs)(`section`,{id:`logging`,className:`scroll-mt-8`,children:[(0,j.jsx)(`h2`,{className:(0,k.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Logger`}),(0,j.jsx)(L,{})]}),(0,j.jsxs)(`section`,{id:`throttle`,className:`scroll-mt-8`,children:[(0,j.jsx)(`h2`,{className:(0,k.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Throttle`}),(0,j.jsx)(Ae,{})]}),(0,j.jsxs)(`section`,{id:`debounce`,className:`scroll-mt-8`,children:[(0,j.jsx)(`h2`,{className:(0,k.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Debounce`}),(0,j.jsx)(he,{})]}),(0,j.jsxs)(`section`,{id:`authoring`,className:`scroll-mt-8`,children:[(0,j.jsx)(`h2`,{className:(0,k.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Build Your Own Middleware`}),(0,j.jsx)(de,{})]}),(0,j.jsxs)(`section`,{id:`import`,className:`scroll-mt-8`,children:[(0,j.jsx)(`h2`,{className:(0,k.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Import`}),(0,j.jsx)(o,{code:`import {
  persistMiddleware,
  undoRedoMiddleware,
  optimisticMiddleware,
  validationMiddleware,
  syncMiddleware,
  broadcastChannelTransport,
  webSocketTransport,
  storageEventTransport,
  loggerMiddleware,
  throttleMiddleware,
  debounceMiddleware,
  devToolsMiddleware,
  immerMiddleware,
} from 'fluxo-ui/store/middlewares';`})]}),(0,j.jsxs)(`section`,{id:`features`,className:`scroll-mt-8`,children:[(0,j.jsx)(`h2`,{className:(0,k.default)(`text-2xl font-semibold mb-6`,{"text-gray-100":e,"text-gray-900":!e}),children:`Features`}),(0,j.jsx)(s,{features:Be})]})]})};export{Ve as default};