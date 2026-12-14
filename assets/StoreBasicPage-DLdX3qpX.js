import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{A as t,it as n,n as r,rt as i,st as a}from"../index.BF4D_GjB.js";import{t as o}from"./CodeBlock-C_lzLmq5.js";import{t as s}from"./FeatureCard-BqYHpdH_.js";import{t as c}from"./PageLayout-w2LXFJTZ.js";import{t as l}from"./PropsTable-Bc-P9Slv.js";import{t as u}from"./state-Du8S_aia.js";import{r as d,t as f}from"./react-hooks-D2HrXj3a.js";import{t as p}from"./ComponentDemo-DrRPdujy.js";import{t as m}from"./TextInput-gdncz0ph.js";import{t as h}from"./InputSwitch-WBlFTnML.js";import{t as ee}from"./ProgressBar-C0h116lJ.js";import{t as g}from"./store.props-DnhdqC5N.js";var _=e(a(),1);function v(e,t=`Store`){let n=(0,_.createContext)(null);n.displayName=t;function r({init:t,children:r}){let[i]=(0,_.useState)(()=>e(t));return(0,_.createElement)(n.Provider,{value:i},r)}function i(){let e=(0,_.useContext)(n);if(!e)throw Error(`${t} is used outside of its Provider.`);return e}function a(e,t){return d(i(),e,t)}return{Provider:r,useStore:a,useStoreApi:i}}var y=e(n(),1),b=i(),x=u(()=>({count:0})),S=f(x),C=`import { create, createHook } from 'fluxo-ui/store';

interface CounterState {
  count: number;
}

const counterStore = create<CounterState>(() => ({ count: 0 }));
const useCounter = createHook(counterStore);

function Counter() {
  const { count } = useCounter();

  return (
    <div>
      <span>Count: {count}</span>
      <Button label="Increment"
        onClick={() => counterStore.setState(s => ({ count: s.count + 1 }))} />
      <Button label="Decrement"
        onClick={() => counterStore.setState(s => ({ count: s.count - 1 }))} />
      <Button label="Reset" variant="secondary"
        onClick={() => counterStore.reset()} />
    </div>
  );
}`,w=()=>{let{count:e}=S();return(0,b.jsxs)(`div`,{className:`flex flex-col items-center gap-4`,children:[(0,b.jsx)(`div`,{className:`text-5xl font-bold tabular-nums text-[var(--eui-primary)]`,children:e}),(0,b.jsxs)(`div`,{className:`flex gap-3`,children:[(0,b.jsx)(t,{label:`Decrement`,size:`sm`,onClick:()=>x.setState(e=>({count:e.count-1}))}),(0,b.jsx)(t,{label:`Increment`,size:`sm`,onClick:()=>x.setState(e=>({count:e.count+1}))}),(0,b.jsx)(t,{label:`Reset`,size:`sm`,variant:`secondary`,onClick:()=>x.reset()})]})]})},T=()=>(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(p,{title:`Counter Store`,description:`A simple counter using create() and createHook() for React integration`,children:(0,b.jsx)(w,{})}),(0,b.jsx)(`div`,{className:`mt-4`,children:(0,b.jsx)(o,{code:C,language:`tsx`})})]}),E=u(()=>({count:0})),te=f(E),ne=`import { create, createHook } from 'fluxo-ui/store';

const store = create<{ count: number }>(() => ({ count: 0 }));
const useStore = createHook(store);

function BatchDemo() {
  const renderCount = useRef(0);
  renderCount.current++;

  const { count } = useStore();

  const handleBatchIncrement = () => {
    // All three calls are batched into a single re-render
    store.setState((s) => ({ count: s.count + 1 }));
    store.setState((s) => ({ count: s.count + 1 }));
    store.setState((s) => ({ count: s.count + 1 }));
  };

  return (
    <div>
      <p>Count: {count}</p>
      <p>Render count: {renderCount.current}</p>
      <Button label="+3 (Batched)" onClick={handleBatchIncrement} />
    </div>
  );
}`,re=()=>{let{isDark:e}=r(),n=(0,_.useRef)(0);n.current++;let{count:i}=te();return(0,b.jsxs)(`div`,{className:`flex flex-col items-center gap-5 w-full max-w-sm mx-auto`,children:[(0,b.jsxs)(`div`,{className:`flex gap-8`,children:[(0,b.jsxs)(`div`,{className:`text-center`,children:[(0,b.jsx)(`div`,{className:(0,y.default)(`text-xs uppercase tracking-wide mb-1`,{"text-gray-500":e,"text-gray-400":!e}),children:`Count`}),(0,b.jsx)(`div`,{className:`text-4xl font-bold tabular-nums text-[var(--eui-primary)]`,children:i})]}),(0,b.jsxs)(`div`,{className:`text-center`,children:[(0,b.jsx)(`div`,{className:(0,y.default)(`text-xs uppercase tracking-wide mb-1`,{"text-gray-500":e,"text-gray-400":!e}),children:`Renders`}),(0,b.jsx)(`div`,{className:(0,y.default)(`text-4xl font-bold tabular-nums`,{"text-amber-400":e,"text-amber-600":!e}),children:n.current})]})]}),(0,b.jsx)(`div`,{className:(0,y.default)(`text-xs text-center px-4 py-2 rounded-lg`,{"bg-white/5 text-gray-400":e,"bg-gray-100 text-gray-500":!e}),children:`Three setState calls in one handler produce only one re-render thanks to microtask batching. In React dev mode (StrictMode), render count may increment by 2 — this is expected and does not occur in production builds.`}),(0,b.jsxs)(`div`,{className:`flex gap-3`,children:[(0,b.jsx)(t,{label:`+3 (Batched)`,size:`sm`,onClick:()=>{E.setState(e=>({count:e.count+1})),E.setState(e=>({count:e.count+1})),E.setState(e=>({count:e.count+1}))}}),(0,b.jsx)(t,{label:`+1`,size:`sm`,onClick:()=>E.setState(e=>({count:e.count+1}))}),(0,b.jsx)(t,{label:`Reset`,size:`sm`,variant:`secondary`,onClick:()=>E.reset()})]})]})},ie=()=>(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(p,{title:`Batched Updates`,description:`Multiple setState calls within one synchronous handler are batched into a single re-render`,children:(0,b.jsx)(re,{})}),(0,b.jsx)(`div`,{className:`mt-4`,children:(0,b.jsx)(o,{code:ne,language:`tsx`})})]}),D=u(()=>({firstName:`John`,lastName:`Doe`}));D.compute(`fullName`,e=>`${e.firstName} ${e.lastName}`,[`firstName`,`lastName`]),D.compute(`initials`,e=>`${e.firstName.charAt(0)}${e.lastName.charAt(0)}`.toUpperCase(),[`firstName`,`lastName`]);var ae=f(D),oe=`import { create, createHook } from 'fluxo-ui/store';

const userStore = create<UserState>(() => ({
  firstName: 'John',
  lastName: 'Doe',
}));

userStore.compute(
  'fullName',
  (state) => \`\${state.firstName} \${state.lastName}\`,
  ['firstName', 'lastName']
);

userStore.compute(
  'initials',
  (state) => \`\${state.firstName.charAt(0)}\${state.lastName.charAt(0)}\`.toUpperCase(),
  ['firstName', 'lastName']
);

const useUser = createHook(userStore);

function UserCard() {
  const state = useUser();
  const { firstName, lastName, fullName, initials } = state as any;

  return (
    <div>
      <div className="avatar">{initials}</div>
      <div>{fullName}</div>
      <TextInput value={firstName}
        onChange={(e) => userStore.setState({ firstName: e.value })} />
      <TextInput value={lastName}
        onChange={(e) => userStore.setState({ lastName: e.value })} />
    </div>
  );
}`,se=()=>{let{isDark:e}=r(),{firstName:t,lastName:n,fullName:i,initials:a}=ae();return(0,b.jsxs)(`div`,{className:`flex flex-col items-center gap-5 w-full max-w-md mx-auto`,children:[(0,b.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,b.jsx)(`div`,{className:`w-14 h-14 rounded-full bg-[var(--eui-primary)] flex items-center justify-center text-white text-lg font-bold`,children:a}),(0,b.jsxs)(`div`,{children:[(0,b.jsx)(`div`,{className:(0,y.default)(`text-lg font-semibold`,{"text-gray-100":e,"text-gray-800":!e}),children:i}),(0,b.jsx)(`div`,{className:(0,y.default)(`text-sm`,{"text-gray-400":e,"text-gray-500":!e}),children:`Computed from firstName + lastName`})]})]}),(0,b.jsxs)(`div`,{className:`flex gap-3 w-full`,children:[(0,b.jsx)(m,{value:t,onChange:e=>D.setState({firstName:e.value}),placeholder:`First Name`}),(0,b.jsx)(m,{value:n,onChange:e=>D.setState({lastName:e.value}),placeholder:`Last Name`})]})]})},O=e=>new Promise(t=>{setTimeout(()=>{t({1:`Alice Johnson — Senior Engineer`,2:`Bob Smith — Product Manager`,3:`Charlie Brown — Designer`}[e]||`User #${e} — Unknown`)},1500)}),k=u(()=>({userId:1}));k.compute(`profile`,e=>O(e.userId),[`userId`]);var A=f(k),j=`import { create, createHook } from 'fluxo-ui/store';

const asyncStore = create<{ userId: number }>(() => ({ userId: 1 }));

asyncStore.compute(
  'profile',
  async (state) => {
    const res = await fetch(\`/api/users/\${state.userId}\`);
    return res.json();
  },
  ['userId']
);

const useStore = createHook(asyncStore);

function UserProfile() {
  const state = useStore() as any;
  // state.profile       → the resolved value (undefined while loading)
  // state.profileLoading → boolean (true while fetching)

  if (state.profileLoading) return <p>Loading profile...</p>;
  return <p>{state.profile}</p>;
}`,M=()=>{let{isDark:e}=r(),n=A();return(0,b.jsxs)(`div`,{className:`flex flex-col items-center gap-4 w-full max-w-md mx-auto`,children:[(0,b.jsx)(`div`,{className:(0,y.default)(`text-sm`,{"text-gray-400":e,"text-gray-500":!e}),children:`Select a user to load their profile asynchronously`}),(0,b.jsx)(`div`,{className:`flex gap-2`,children:[1,2,3].map(e=>(0,b.jsx)(t,{label:`User ${e}`,size:`sm`,variant:n.userId===e?`default`:`secondary`,onClick:()=>k.setState({userId:e})},e))}),(0,b.jsx)(`div`,{className:(0,y.default)(`w-full rounded-lg border p-4 text-center min-h-[60px] flex items-center justify-center`,{"border-white/10 bg-white/5":e,"border-gray-200 bg-gray-50":!e}),children:n.profileLoading?(0,b.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,b.jsxs)(`svg`,{className:`animate-spin h-4 w-4 text-[var(--eui-primary)]`,xmlns:`http://www.w3.org/2000/svg`,fill:`none`,viewBox:`0 0 24 24`,children:[(0,b.jsx)(`circle`,{className:`opacity-25`,cx:`12`,cy:`12`,r:`10`,stroke:`currentColor`,strokeWidth:`4`}),(0,b.jsx)(`path`,{className:`opacity-75`,fill:`currentColor`,d:`M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z`})]}),(0,b.jsx)(`span`,{className:(0,y.default)(`text-sm`,{"text-gray-400":e,"text-gray-500":!e}),children:`Loading profile...`})]}):(0,b.jsx)(`span`,{className:(0,y.default)(`text-sm font-medium`,{"text-gray-200":e,"text-gray-700":!e}),children:n.profile||`No profile loaded`})})]})},N=()=>(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(p,{title:`Synchronous Computed Properties`,description:`Derived state that updates automatically when dependencies change`,centered:!1,children:(0,b.jsx)(`div`,{className:`p-6`,children:(0,b.jsx)(se,{})})}),(0,b.jsx)(`div`,{className:`mt-4`,children:(0,b.jsx)(o,{code:oe,language:`tsx`})}),(0,b.jsxs)(`div`,{className:`mt-8`,children:[(0,b.jsx)(p,{title:`Async Computed Properties`,description:`Computed properties that resolve asynchronously with automatic loading state`,centered:!1,children:(0,b.jsx)(`div`,{className:`p-6`,children:(0,b.jsx)(M,{})})}),(0,b.jsx)(`div`,{className:`mt-4`,children:(0,b.jsx)(o,{code:j,language:`tsx`})})]})]}),P=u(()=>({tasks:[{id:1,title:`Set up project`,done:!0},{id:2,title:`Build components`,done:!1},{id:3,title:`Write tests`,done:!1}],nextId:4,filter:`all`}));P.compute(`completedCount`,e=>e.tasks.filter(e=>e.done).length,[`tasks`]),P.compute(`activeCount`,e=>e.tasks.filter(e=>!e.done).length,[`tasks`]),P.compute(`progress`,e=>e.tasks.length>0?Math.round(e.tasks.filter(e=>e.done).length/e.tasks.length*100):0,[`tasks`]);var F=f(P),I=u(()=>({items:[],nextId:1,muted:!1})),L=f(I),R=[{message:`New deployment started`,type:`info`},{message:`Build succeeded`,type:`success`},{message:`Disk usage above 80%`,type:`warning`},{message:`User signed up`,type:`info`},{message:`Payment processed`,type:`success`},{message:`API rate limit approaching`,type:`warning`}],z=()=>{if(I.getState().muted)return;let e=R[Math.floor(Math.random()*R.length)];I.setState(t=>({items:[...t.items.slice(-9),{id:t.nextId,...e}],nextId:t.nextId+1}))},B=`import { create, createHook } from 'fluxo-ui/store';

// Store A — Task management
const taskStore = create<TaskState>(() => ({
  tasks: [{ id: 1, title: 'Build components', done: false }],
  nextId: 2,
  filter: 'all',
}));
taskStore.compute('completedCount', (s) => s.tasks.filter(t => t.done).length, ['tasks']);
taskStore.compute('progress', (s) => {
  const done = s.tasks.filter(t => t.done).length;
  return s.tasks.length ? Math.round((done / s.tasks.length) * 100) : 0;
}, ['tasks']);
const useTaskStore = createHook(taskStore);

// Store B — Notification feed
const notificationStore = create<NotificationState>(() => ({
  items: [],
  nextId: 1,
  muted: false,
}));
const useNotificationStore = createHook(notificationStore);

// Each store is fully independent — updating one never triggers
// re-renders in components that only subscribe to the other.
function TaskPanel() {
  const { tasks, filter } = useTaskStore();
  // Only re-renders when taskStore changes
}

function NotificationFeed() {
  const { items, muted } = useNotificationStore();
  // Only re-renders when notificationStore changes
}`,V={info:{dot:`bg-blue-500`,bg:`bg-blue-500/10`,text:`text-blue-400`,lightBg:`bg-blue-50`,lightText:`text-blue-700`},success:{dot:`bg-emerald-500`,bg:`bg-emerald-500/10`,text:`text-emerald-400`,lightBg:`bg-emerald-50`,lightText:`text-emerald-700`},warning:{dot:`bg-amber-500`,bg:`bg-amber-500/10`,text:`text-amber-400`,lightBg:`bg-amber-50`,lightText:`text-amber-700`}},H=()=>{let{isDark:e}=r(),n=(0,_.useRef)(0);n.current++;let i=(0,_.useRef)(``),a=F(),o=a.tasks,s=a.filter,c=a.completedCount,l=a.activeCount,u=a.progress,d=s===`all`?o:o.filter(e=>s===`done`?e.done:!e.done),f=()=>{let e=i.current.trim();e&&(P.setState(t=>({tasks:[...t.tasks,{id:t.nextId,title:e,done:!1}],nextId:t.nextId+1})),i.current=``)},p=e=>{P.setState(t=>({tasks:t.tasks.map(t=>t.id===e?{...t,done:!t.done}:t)}))},h=e=>{P.setState(t=>({tasks:t.tasks.filter(t=>t.id!==e)}))},g=e=>{P.setState({filter:e})};return(0,b.jsxs)(`div`,{className:(0,y.default)(`rounded-xl border p-5 flex flex-col`,{"border-white/10 bg-white/[0.03]":e,"border-gray-200 bg-white":!e}),children:[(0,b.jsxs)(`div`,{className:`flex items-center justify-between mb-4`,children:[(0,b.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,b.jsx)(`div`,{className:(0,y.default)(`w-2.5 h-2.5 rounded-full`,{"bg-blue-500":!0})}),(0,b.jsx)(`span`,{className:(0,y.default)(`text-sm font-semibold uppercase tracking-wide`,{"text-gray-400":e,"text-gray-500":!e}),children:`Task Store`})]}),(0,b.jsxs)(`div`,{className:(0,y.default)(`text-xs px-2 py-0.5 rounded`,{"bg-amber-500/20 text-amber-400":e,"bg-amber-100 text-amber-700":!e}),children:[`Renders: `,n.current]})]}),(0,b.jsxs)(`div`,{className:`mb-3`,children:[(0,b.jsxs)(`div`,{className:`flex items-center justify-between mb-1`,children:[(0,b.jsxs)(`span`,{className:(0,y.default)(`text-xs`,{"text-gray-500":e,"text-gray-400":!e}),children:[c,` of `,o.length,` completed`]}),(0,b.jsxs)(`span`,{className:(0,y.default)(`text-xs font-medium`,{"text-gray-400":e,"text-gray-500":!e}),children:[u,`%`]})]}),(0,b.jsx)(ee,{value:u,size:`sm`})]}),(0,b.jsx)(`div`,{className:`flex gap-1 mb-3`,children:[`all`,`active`,`done`].map(e=>(0,b.jsx)(t,{label:`${e.charAt(0).toUpperCase()+e.slice(1)}${e===`active`?` (${l})`:e===`done`?` (${c})`:``}`,size:`xs`,variant:s===e?`primary`:`secondary`,layout:s===e?`default`:`plain`,onClick:()=>g(e)},e))}),(0,b.jsxs)(`div`,{className:(0,y.default)(`space-y-1.5 mb-3 max-h-44 overflow-y-auto flex-1`,{"min-h-[80px]":!0}),children:[d.length===0&&(0,b.jsxs)(`div`,{className:(0,y.default)(`text-xs italic text-center py-4`,{"text-gray-600":e,"text-gray-400":!e}),children:[`No `,s===`all`?``:s,` tasks`]}),d.map(t=>(0,b.jsxs)(`div`,{className:(0,y.default)(`flex items-center gap-2 px-2.5 py-1.5 rounded-md text-sm group`,{"bg-white/5 hover:bg-white/10":e,"bg-gray-50 hover:bg-gray-100":!e}),children:[(0,b.jsx)(`button`,{className:(0,y.default)(`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-colors`,{"border-[var(--eui-primary)] bg-[var(--eui-primary)]":t.done,"border-gray-400":!t.done&&!e,"border-gray-600":!t.done&&e}),onClick:()=>p(t.id),"aria-label":t.done?`Mark incomplete`:`Mark complete`,children:t.done&&(0,b.jsx)(`svg`,{className:`w-3 h-3 text-white`,fill:`none`,viewBox:`0 0 24 24`,stroke:`currentColor`,strokeWidth:3,children:(0,b.jsx)(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M5 13l4 4L19 7`})})}),(0,b.jsx)(`span`,{className:(0,y.default)(`flex-1`,{"line-through opacity-50":t.done,"text-gray-300":e&&!t.done,"text-gray-700":!e&&!t.done}),children:t.title}),(0,b.jsx)(`button`,{className:(0,y.default)(`opacity-0 group-hover:opacity-100 text-xs transition-opacity`,{"text-red-400 hover:text-red-300":e,"text-red-500 hover:text-red-700":!e}),onClick:()=>h(t.id),"aria-label":`Remove task`,children:(0,b.jsx)(`svg`,{className:`w-3.5 h-3.5`,fill:`none`,viewBox:`0 0 24 24`,stroke:`currentColor`,strokeWidth:2,children:(0,b.jsx)(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M6 18L18 6M6 6l12 12`})})})]},t.id))]}),(0,b.jsxs)(`div`,{className:`flex gap-2`,children:[(0,b.jsx)(`div`,{className:`flex-1`,children:(0,b.jsx)(m,{placeholder:`Add a task...`,size:`sm`,onChange:e=>{i.current=e.value},onKeyDown:e=>{e.key===`Enter`&&f()}})}),(0,b.jsx)(t,{label:`Add`,size:`sm`,onClick:f})]})]})},U=()=>{let{isDark:e}=r(),n=(0,_.useRef)(0);n.current++;let{items:i,muted:a}=L();return(0,b.jsxs)(`div`,{className:(0,y.default)(`rounded-xl border p-5 flex flex-col`,{"border-white/10 bg-white/[0.03]":e,"border-gray-200 bg-white":!e}),children:[(0,b.jsxs)(`div`,{className:`flex items-center justify-between mb-4`,children:[(0,b.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,b.jsx)(`div`,{className:(0,y.default)(`w-2.5 h-2.5 rounded-full`,{"bg-emerald-500":!0})}),(0,b.jsx)(`span`,{className:(0,y.default)(`text-sm font-semibold uppercase tracking-wide`,{"text-gray-400":e,"text-gray-500":!e}),children:`Notification Store`})]}),(0,b.jsxs)(`div`,{className:(0,y.default)(`text-xs px-2 py-0.5 rounded`,{"bg-amber-500/20 text-amber-400":e,"bg-amber-100 text-amber-700":!e}),children:[`Renders: `,n.current]})]}),(0,b.jsxs)(`div`,{className:`flex items-center justify-between mb-3`,children:[(0,b.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,b.jsx)(`span`,{className:(0,y.default)(`text-xs`,{"text-gray-400":e,"text-gray-500":!e}),children:`Muted`}),(0,b.jsx)(h,{checked:a,onChange:()=>I.setState(e=>({muted:!e.muted})),size:`sm`})]}),(0,b.jsxs)(`div`,{className:`flex gap-2`,children:[(0,b.jsx)(t,{label:`Add Random`,size:`xs`,onClick:z,disabled:a}),(0,b.jsx)(t,{label:`Clear All`,size:`xs`,variant:`secondary`,layout:`plain`,onClick:()=>I.setState({items:[]})})]})]}),(0,b.jsxs)(`div`,{className:(0,y.default)(`space-y-1.5 max-h-52 overflow-y-auto flex-1`,{"min-h-[80px]":!0}),children:[i.length===0&&(0,b.jsx)(`div`,{className:(0,y.default)(`text-xs italic text-center py-4`,{"text-gray-600":e,"text-gray-400":!e}),children:a?`Notifications are muted`:`No notifications yet`}),[...i].reverse().map(t=>{let n=V[t.type];return(0,b.jsxs)(`div`,{className:(0,y.default)(`flex items-start gap-2 px-2.5 py-2 rounded-md text-xs group`,{[n.bg]:e,[n.lightBg]:!e}),children:[(0,b.jsx)(`div`,{className:(0,y.default)(`w-1.5 h-1.5 rounded-full mt-1 flex-shrink-0`,n.dot)}),(0,b.jsx)(`span`,{className:(0,y.default)(`flex-1`,{[n.text]:e,[n.lightText]:!e}),children:t.message}),(0,b.jsx)(`button`,{className:(0,y.default)(`opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0`,{"text-gray-500 hover:text-gray-300":e,"text-gray-400 hover:text-gray-600":!e}),onClick:()=>I.setState(e=>({items:e.items.filter(e=>e.id!==t.id)})),"aria-label":`Dismiss notification`,children:(0,b.jsx)(`svg`,{className:`w-3 h-3`,fill:`none`,viewBox:`0 0 24 24`,stroke:`currentColor`,strokeWidth:2,children:(0,b.jsx)(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M6 18L18 6M6 6l12 12`})})})]},t.id)})]})]})},ce=()=>{let{isDark:e}=r();return(0,b.jsxs)(`div`,{className:(0,y.default)(`rounded-lg p-3 border border-dashed flex items-center justify-between`,{"border-white/10 bg-white/[0.02]":e,"border-gray-300 bg-gray-50":!e}),children:[(0,b.jsx)(`span`,{className:(0,y.default)(`text-xs`,{"text-gray-500":e,"text-gray-400":!e}),children:`Cross-store actions (updates both stores independently)`}),(0,b.jsxs)(`div`,{className:`flex gap-2`,children:[(0,b.jsx)(t,{label:`Complete All + Notify`,size:`xs`,onClick:()=>{let e=P.getState().tasks.filter(e=>!e.done).length;e!==0&&(P.setState(e=>({tasks:e.tasks.map(e=>({...e,done:!0}))})),I.getState().muted||I.setState(t=>({items:[...t.items,{id:t.nextId,message:`Completed ${e} remaining tasks`,type:`success`}],nextId:t.nextId+1})))}}),(0,b.jsx)(t,{label:`Reset Both`,size:`xs`,variant:`secondary`,onClick:()=>{P.reset(),I.reset()}})]})]})},W=()=>(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(p,{title:`Multiple Independent Stores`,description:`Two separate stores (tasks + notifications) coexist in one component tree. Each store has its own hook — updating one never causes re-renders in components subscribed to the other. Watch the render counts to verify isolation.`,centered:!1,children:(0,b.jsxs)(`div`,{className:`p-6 flex flex-col gap-4`,children:[(0,b.jsxs)(`div`,{className:`grid grid-cols-1 lg:grid-cols-2 gap-4`,children:[(0,b.jsx)(H,{}),(0,b.jsx)(U,{})]}),(0,b.jsx)(ce,{})]})}),(0,b.jsx)(`div`,{className:`mt-4`,children:(0,b.jsx)(o,{code:B,language:`tsx`})})]}),G=u(()=>({user:{name:`Alice`,email:`alice@example.com`,role:`Admin`},settings:{theme:`light`,notifications:!0,language:`English`},metadata:{lastLogin:new Date().toLocaleTimeString(),version:1}})),K=f(G),le=`import { create, createHook } from 'fluxo-ui/store';

const profileStore = create<ProfileState>(() => ({
  user: { name: 'Alice', email: 'alice@example.com', role: 'Admin' },
  settings: { theme: 'light', notifications: true, language: 'English' },
  metadata: { lastLogin: '...', version: 1 },
}));

const useProfile = createHook(profileStore);

// Hook with selector + shallow equality (true = shallow compare)
// Only re-renders when the user object reference changes
function UserCard() {
  const user = useProfile((s) => s.user, true);
  return <div>{user.name} ({user.role})</div>;
}

// Hook with selector — only re-renders when settings change
function SettingsPanel() {
  const settings = useProfile((s) => s.settings, true);
  return <div>{settings.theme} / {settings.language}</div>;
}

// Hook with no selector — re-renders on EVERY state change
function FullStateWatcher() {
  const state = useProfile();
  return <pre>{JSON.stringify(state, null, 2)}</pre>;
}

// External (non-React) path subscription
profileStore.on('change', 'user.name', (state) => {
  console.log('Name changed:', state.user.name);
});

profileStore.on('change', 'settings', (state) => {
  console.log('Settings changed:', state.settings);
});`,q=[`Alice`,`Bob`,`Charlie`,`Diana`,`Eve`],J=[`Admin`,`Editor`,`Viewer`,`Moderator`],Y=[`English`,`Spanish`,`French`,`German`,`Japanese`],X=({count:e,label:t})=>{let{isDark:n}=r();return(0,b.jsxs)(`div`,{className:(0,y.default)(`text-xs px-2 py-0.5 rounded flex items-center gap-1.5`,{"bg-amber-500/20 text-amber-400":n,"bg-amber-100 text-amber-700":!n}),children:[(0,b.jsxs)(`span`,{children:[t,`:`]}),(0,b.jsx)(`span`,{className:`font-bold tabular-nums`,children:e})]})},ue=()=>{let{isDark:e}=r(),n=(0,_.useRef)(0);n.current++;let i=K(e=>e.user,!0);return(0,b.jsxs)(`div`,{className:(0,y.default)(`rounded-lg p-4 border`,{"border-white/10 bg-white/5":e,"border-gray-200 bg-gray-50":!e}),children:[(0,b.jsxs)(`div`,{className:`flex items-center justify-between mb-3`,children:[(0,b.jsx)(`div`,{className:(0,y.default)(`text-xs uppercase tracking-wide font-semibold`,{"text-gray-500":e,"text-gray-400":!e}),children:`User Card`}),(0,b.jsx)(X,{count:n.current,label:`Renders`})]}),(0,b.jsx)(`div`,{className:(0,y.default)(`text-xs mb-3 px-2 py-1 rounded italic`,{"bg-blue-500/10 text-blue-400":e,"bg-blue-50 text-blue-600":!e}),children:`useProfile((s) => s.user, true)`}),(0,b.jsxs)(`div`,{className:`space-y-1 mb-3`,children:[(0,b.jsxs)(`div`,{className:(0,y.default)(`text-sm`,{"text-gray-300":e,"text-gray-700":!e}),children:[`Name: `,(0,b.jsx)(`span`,{className:`font-medium text-[var(--eui-primary)]`,children:i.name})]}),(0,b.jsxs)(`div`,{className:(0,y.default)(`text-sm`,{"text-gray-300":e,"text-gray-700":!e}),children:[`Email: `,(0,b.jsx)(`span`,{className:`font-medium text-[var(--eui-primary)]`,children:i.email})]}),(0,b.jsxs)(`div`,{className:(0,y.default)(`text-sm`,{"text-gray-300":e,"text-gray-700":!e}),children:[`Role: `,(0,b.jsx)(`span`,{className:`font-medium text-[var(--eui-primary)]`,children:i.role})]})]}),(0,b.jsxs)(`div`,{className:`flex gap-2 flex-wrap`,children:[(0,b.jsx)(t,{label:`Change Name`,size:`xs`,onClick:()=>{let e=G.getState().user.name,t=q[(q.indexOf(e)+1)%q.length];G.setState(e=>({user:{...e.user,name:t}}))}}),(0,b.jsx)(t,{label:`Change Email`,size:`xs`,onClick:()=>{let e=G.getState().user.email.includes(`@example.com`)?`@company.io`:`@example.com`;G.setState(t=>({user:{...t.user,email:`${t.user.name.toLowerCase()}${e}`}}))}}),(0,b.jsx)(t,{label:`Cycle Role`,size:`xs`,onClick:()=>{let e=G.getState().user.role,t=J[(J.indexOf(e)+1)%J.length];G.setState(e=>({user:{...e.user,role:t}}))}})]})]})},de=()=>{let{isDark:e}=r(),n=(0,_.useRef)(0);n.current++;let i=K(e=>e.settings,!0);return(0,b.jsxs)(`div`,{className:(0,y.default)(`rounded-lg p-4 border`,{"border-white/10 bg-white/5":e,"border-gray-200 bg-gray-50":!e}),children:[(0,b.jsxs)(`div`,{className:`flex items-center justify-between mb-3`,children:[(0,b.jsx)(`div`,{className:(0,y.default)(`text-xs uppercase tracking-wide font-semibold`,{"text-gray-500":e,"text-gray-400":!e}),children:`Settings Panel`}),(0,b.jsx)(X,{count:n.current,label:`Renders`})]}),(0,b.jsx)(`div`,{className:(0,y.default)(`text-xs mb-3 px-2 py-1 rounded italic`,{"bg-blue-500/10 text-blue-400":e,"bg-blue-50 text-blue-600":!e}),children:`useProfile((s) => s.settings, true)`}),(0,b.jsxs)(`div`,{className:`space-y-1 mb-3`,children:[(0,b.jsxs)(`div`,{className:(0,y.default)(`text-sm`,{"text-gray-300":e,"text-gray-700":!e}),children:[`Theme: `,(0,b.jsx)(`span`,{className:`font-medium text-[var(--eui-primary)]`,children:i.theme})]}),(0,b.jsxs)(`div`,{className:(0,y.default)(`text-sm flex items-center gap-2`,{"text-gray-300":e,"text-gray-700":!e}),children:[`Notifications:`,(0,b.jsx)(h,{checked:i.notifications,onChange:()=>{G.setState(e=>({settings:{...e.settings,notifications:!e.settings.notifications}}))},size:`sm`})]}),(0,b.jsxs)(`div`,{className:(0,y.default)(`text-sm`,{"text-gray-300":e,"text-gray-700":!e}),children:[`Language: `,(0,b.jsx)(`span`,{className:`font-medium text-[var(--eui-primary)]`,children:i.language})]})]}),(0,b.jsxs)(`div`,{className:`flex gap-2 flex-wrap`,children:[(0,b.jsx)(t,{label:`Toggle Theme`,size:`xs`,onClick:()=>{G.setState(e=>({settings:{...e.settings,theme:e.settings.theme===`light`?`dark`:`light`}}))}}),(0,b.jsx)(t,{label:`Cycle Language`,size:`xs`,onClick:()=>{let e=G.getState().settings.language,t=Y[(Y.indexOf(e)+1)%Y.length];G.setState(e=>({settings:{...e.settings,language:t}}))}})]})]})},fe=()=>{let{isDark:e}=r(),t=(0,_.useRef)(0);t.current++;let n=K();return(0,b.jsxs)(`div`,{className:(0,y.default)(`rounded-lg p-4 border`,{"border-white/10 bg-white/5":e,"border-gray-200 bg-gray-50":!e}),children:[(0,b.jsxs)(`div`,{className:`flex items-center justify-between mb-3`,children:[(0,b.jsx)(`div`,{className:(0,y.default)(`text-xs uppercase tracking-wide font-semibold`,{"text-gray-500":e,"text-gray-400":!e}),children:`Full State Watcher (no selector)`}),(0,b.jsx)(X,{count:t.current,label:`Renders`})]}),(0,b.jsx)(`div`,{className:(0,y.default)(`text-xs mb-3 px-2 py-1 rounded italic`,{"bg-red-500/10 text-red-400":e,"bg-red-50 text-red-600":!e}),children:`useProfile() — re-renders on every change`}),(0,b.jsx)(`pre`,{className:(0,y.default)(`text-xs font-mono overflow-auto max-h-32 p-2 rounded`,{"bg-black/30 text-gray-300":e,"bg-gray-100 text-gray-700":!e}),children:JSON.stringify(n,null,2)})]})},pe=()=>{let{isDark:e}=r(),n=(0,_.useRef)(0);n.current++;let i=K(e=>e.metadata,!0);return(0,b.jsxs)(`div`,{className:(0,y.default)(`rounded-lg p-4 border`,{"border-white/10 bg-white/5":e,"border-gray-200 bg-gray-50":!e}),children:[(0,b.jsxs)(`div`,{className:`flex items-center justify-between mb-3`,children:[(0,b.jsx)(`div`,{className:(0,y.default)(`text-xs uppercase tracking-wide font-semibold`,{"text-gray-500":e,"text-gray-400":!e}),children:`Metadata Display`}),(0,b.jsx)(X,{count:n.current,label:`Renders`})]}),(0,b.jsx)(`div`,{className:(0,y.default)(`text-xs mb-3 px-2 py-1 rounded italic`,{"bg-blue-500/10 text-blue-400":e,"bg-blue-50 text-blue-600":!e}),children:`useProfile((s) => s.metadata, true)`}),(0,b.jsxs)(`div`,{className:`space-y-1 mb-3`,children:[(0,b.jsxs)(`div`,{className:(0,y.default)(`text-sm`,{"text-gray-300":e,"text-gray-700":!e}),children:[`Last Login: `,(0,b.jsx)(`span`,{className:`font-medium text-[var(--eui-primary)]`,children:i.lastLogin})]}),(0,b.jsxs)(`div`,{className:(0,y.default)(`text-sm`,{"text-gray-300":e,"text-gray-700":!e}),children:[`Version: `,(0,b.jsxs)(`span`,{className:`font-medium text-[var(--eui-primary)]`,children:[`v`,i.version]})]})]}),(0,b.jsx)(t,{label:`Bump Version`,size:`xs`,onClick:()=>{G.setState(e=>({metadata:{...e.metadata,version:e.metadata.version+1,lastLogin:new Date().toLocaleTimeString()}}))}})]})},me=()=>{let{isDark:e}=r(),[n,i]=(0,_.useState)([]),[a,o]=(0,_.useState)(``);(0,_.useEffect)(()=>{let e=G.on(`change`,`user.name`,e=>{i(t=>[...t.slice(-19),`[user.name] → "${e.user.name}"`])}),t=G.on(`change`,`user.email`,e=>{i(t=>[...t.slice(-19),`[user.email] → "${e.user.email}"`])}),n=G.on(`change`,`user.role`,e=>{i(t=>[...t.slice(-19),`[user.role] → "${e.user.role}"`])}),r=G.on(`change`,`settings`,e=>{i(t=>[...t.slice(-19),`[settings] → theme=${e.settings.theme}, notifications=${e.settings.notifications}, lang=${e.settings.language}`])}),a=G.on(`change`,`metadata`,e=>{i(t=>[...t.slice(-19),`[metadata] → v${e.metadata.version}, login=${e.metadata.lastLogin}`])});return()=>{e(),t(),n(),r(),a()}},[]);let s=a?n.filter(e=>e.toLowerCase().includes(a.toLowerCase())):n;return(0,b.jsxs)(`div`,{className:(0,y.default)(`rounded-lg p-4 border`,{"border-white/10 bg-white/5":e,"border-gray-200 bg-gray-50":!e}),children:[(0,b.jsxs)(`div`,{className:`flex items-center justify-between mb-2`,children:[(0,b.jsx)(`div`,{className:(0,y.default)(`text-xs uppercase tracking-wide font-semibold`,{"text-gray-500":e,"text-gray-400":!e}),children:`External Path Subscription Log`}),(0,b.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,b.jsx)(m,{value:a,onChange:e=>o(e.value),placeholder:`Filter paths...`,size:`sm`}),(0,b.jsx)(t,{label:`Clear`,size:`xs`,variant:`secondary`,layout:`plain`,onClick:()=>i([])})]})]}),(0,b.jsxs)(`div`,{className:(0,y.default)(`font-mono text-xs space-y-1 max-h-48 overflow-y-auto`,{"text-gray-400":e,"text-gray-600":!e}),children:[s.length===0&&(0,b.jsx)(`div`,{className:`italic opacity-50`,children:n.length===0?`Click buttons above to see which path subscriptions fire`:`No logs match the current filter`}),s.map((t,n)=>(0,b.jsx)(`div`,{className:(0,y.default)(`py-0.5 px-2 rounded`,{"bg-white/5":e,"bg-gray-100":!e}),children:t},n))]})]})},he=()=>(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(p,{title:`Path-Based Subscriptions`,description:`Each component subscribes to a specific slice of state using useProfile(selector, true). The second argument enables shallow comparison. Change user data — only UserCard re-renders. Change settings — only SettingsPanel re-renders. The Full State Watcher (no selector) re-renders on every change.`,centered:!1,children:(0,b.jsxs)(`div`,{className:`p-6 flex flex-col gap-4`,children:[(0,b.jsxs)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 gap-4`,children:[(0,b.jsx)(ue,{}),(0,b.jsx)(de,{})]}),(0,b.jsxs)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 gap-4`,children:[(0,b.jsx)(pe,{}),(0,b.jsx)(fe,{})]}),(0,b.jsx)(me,{})]})}),(0,b.jsx)(`div`,{className:`mt-4`,children:(0,b.jsx)(o,{code:le,language:`tsx`})})]}),Z=v(({label:e,start:t})=>u(()=>({label:e,count:t}),[],{cloneState:!1}),`CounterStore`),ge=`import { create, createStoreContext } from 'fluxo-ui/store';

interface CounterState {
  label: string;
  count: number;
}

const counterContext = createStoreContext<CounterState, { label: string; start: number }>(
  ({ label, start }) => create<CounterState>(() => ({ label, count: start }), [], { cloneState: false })
);

function Counter() {
  const count = counterContext.useStore((s) => s.count);
  const label = counterContext.useStore((s) => s.label);
  const store = counterContext.useStoreApi();

  return (
    <div>
      <span>{label}: {count}</span>
      <Button label="Increment"
        onClick={() => store.setState((s) => ({ count: s.count + 1 }))} />
    </div>
  );
}

function Dashboard() {
  return (
    <>
      <counterContext.Provider init={{ label: 'Team A', start: 0 }}>
        <Counter />
      </counterContext.Provider>
      <counterContext.Provider init={{ label: 'Team B', start: 10 }}>
        <Counter />
      </counterContext.Provider>
    </>
  );
}`,Q=()=>{let e=Z.useStore(e=>e.count),n=Z.useStore(e=>e.label),r=Z.useStoreApi();return(0,b.jsxs)(`div`,{className:`flex flex-col items-center gap-3 rounded-lg border border-[var(--eui-border)] p-4 min-w-48`,children:[(0,b.jsx)(`div`,{className:`text-sm font-semibold`,style:{color:`var(--eui-text-muted)`},children:n}),(0,b.jsx)(`div`,{className:`text-4xl font-bold tabular-nums text-[var(--eui-primary)]`,children:e}),(0,b.jsxs)(`div`,{className:`flex gap-2`,children:[(0,b.jsx)(t,{label:`Decrement`,size:`sm`,onClick:()=>r.setState(e=>({count:e.count-1}))}),(0,b.jsx)(t,{label:`Increment`,size:`sm`,onClick:()=>r.setState(e=>({count:e.count+1}))}),(0,b.jsx)(t,{label:`Reset`,size:`sm`,variant:`secondary`,onClick:()=>r.reset()})]})]})},$=()=>(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(p,{title:`One Store per Provider`,description:`createStoreContext() gives every Provider its own store instance, so the same widget can be placed many times on a page with independent state`,children:(0,b.jsxs)(`div`,{className:`flex flex-wrap justify-center gap-4`,style:{width:`100%`},children:[(0,b.jsx)(Z.Provider,{init:{label:`Team A`,start:0},children:(0,b.jsx)(Q,{})}),(0,b.jsx)(Z.Provider,{init:{label:`Team B`,start:10},children:(0,b.jsx)(Q,{})})]})}),(0,b.jsx)(`div`,{className:`mt-4`,children:(0,b.jsx)(o,{code:ge,language:`tsx`})})]}),{storeApiProps:_e}=g,ve=[{id:`basic`,title:`Basic Usage`,description:`Counter example`},{id:`computed`,title:`Computed`,description:`Derived state`},{id:`batched`,title:`Batched Updates`,description:`Microtask batching`},{id:`path-subscriptions`,title:`Path Subscriptions`,description:`Granular listeners`},{id:`multiple-stores`,title:`Multiple Stores`,description:`Independent stores`},{id:`scoped-stores`,title:`Scoped Stores`,description:`Store per Provider`},{id:`import`,title:`Import`,description:`Import statement`},{id:`api`,title:`API Reference`,description:`Store API`},{id:`features`,title:`Features`,description:`Feature summary`}],ye=[{title:`Microtask Batching`,description:`Multiple setState calls within one synchronous handler are batched into a single notification, minimizing re-renders`,icon:`M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z`},{title:`Computed Properties`,description:`Derive values from state with automatic dependency tracking and caching for optimal performance`,icon:`M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008Zm0 2.25h.008v.008H8.25V13.5Zm0 2.25h.008v.008H8.25v-.008Zm0 2.25h.008v.008H8.25V18Zm2.498-6.75h.007v.008h-.007v-.008Zm0 2.25h.007v.008h-.007V13.5Zm0 2.25h.007v.008h-.007v-.008Zm0 2.25h.007v.008h-.007V18Zm2.504-6.75h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V13.5Zm0 2.25h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V18Zm2.498-6.75h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V13.5ZM8.25 6h7.5v2.25h-7.5V6ZM12 2.25c-1.892 0-3.758.11-5.593.322C5.307 2.7 4.5 3.65 4.5 4.757V19.5a2.25 2.25 0 0 0 2.25 2.25h10.5a2.25 2.25 0 0 0 2.25-2.25V4.757c0-1.108-.806-2.057-1.907-2.185A48.507 48.507 0 0 0 12 2.25Z`},{title:`Path-Based Subscriptions`,description:`Listen to specific state paths for fine-grained reactivity, avoiding unnecessary work when unrelated state changes`,icon:`M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5`},{title:`Middleware System`,description:`Extensible middleware for persistence, undo/redo, validation, throttling, logging, and devtools integration`,icon:`M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 0 1 1.45.12l.773.774c.39.389.44 1.002.12 1.45l-.527.737c-.25.35-.272.806-.107 1.204.165.397.505.71.93.78l.893.15c.543.09.94.56.94 1.109v1.094c0 .55-.397 1.02-.94 1.11l-.893.149c-.425.07-.765.383-.93.78-.165.398-.143.854.107 1.204l.527.738c.32.447.269 1.06-.12 1.45l-.774.773a1.125 1.125 0 0 1-1.449.12l-.738-.527c-.35-.25-.806-.272-1.204-.107-.397.165-.71.505-.78.929l-.15.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.019-.398-1.11-.94l-.148-.894c-.071-.424-.384-.764-.781-.93-.398-.164-.854-.142-1.204.108l-.738.527c-.447.32-1.06.269-1.45-.12l-.773-.774a1.125 1.125 0 0 1-.12-1.45l.527-.737c.25-.35.272-.806.108-1.204-.165-.397-.506-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.109v-1.094c0-.55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78.165-.398.143-.854-.108-1.204l-.526-.738a1.125 1.125 0 0 1 .12-1.45l.773-.773a1.125 1.125 0 0 1 1.45-.12l.737.527c.35.25.807.272 1.204.107.397-.165.71-.505.78-.929l.15-.894Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z`},{title:`Immutable Updates`,description:`State is cloned via structuredClone on every update, ensuring safe immutable operations without external libraries. Set cloneState to false for large data that you always update immutably`,icon:`M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z`},{title:`Scoped Stores`,description:`createStoreContext() creates one store per Provider, so a widget can appear many times on a page with independent state`,icon:`M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z`},{title:`Framework Agnostic Core`,description:`The core store is plain TypeScript with no React dependency. React integration is provided through createHook()`,icon:`M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5`}],be=()=>{let{isDark:e}=r();return(0,b.jsxs)(c,{sectionNavItems:ve,children:[(0,b.jsxs)(`div`,{children:[(0,b.jsx)(`h1`,{className:(0,y.default)(`text-2xl md:text-4xl font-bold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Basic Store`}),(0,b.jsx)(`p`,{className:(0,y.default)(`text-xl leading-relaxed`,{"text-gray-400":e,"text-gray-600":!e}),children:`A lightweight state management solution with batched updates, computed properties, path-based subscriptions, and a composable middleware system.`})]}),(0,b.jsxs)(`section`,{id:`basic`,className:`scroll-mt-8`,children:[(0,b.jsx)(`h2`,{className:(0,y.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Basic Usage`}),(0,b.jsx)(T,{})]}),(0,b.jsxs)(`section`,{id:`computed`,className:`scroll-mt-8`,children:[(0,b.jsx)(`h2`,{className:(0,y.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Computed Properties`}),(0,b.jsx)(N,{})]}),(0,b.jsxs)(`section`,{id:`batched`,className:`scroll-mt-8`,children:[(0,b.jsx)(`h2`,{className:(0,y.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Batched Updates`}),(0,b.jsx)(ie,{})]}),(0,b.jsxs)(`section`,{id:`path-subscriptions`,className:`scroll-mt-8`,children:[(0,b.jsx)(`h2`,{className:(0,y.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Path Subscriptions`}),(0,b.jsx)(he,{})]}),(0,b.jsxs)(`section`,{id:`multiple-stores`,className:`scroll-mt-8`,children:[(0,b.jsx)(`h2`,{className:(0,y.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Multiple Stores`}),(0,b.jsx)(W,{})]}),(0,b.jsxs)(`section`,{id:`scoped-stores`,className:`scroll-mt-8`,children:[(0,b.jsx)(`h2`,{className:(0,y.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Scoped Stores`}),(0,b.jsx)($,{})]}),(0,b.jsxs)(`section`,{id:`import`,className:`scroll-mt-8`,children:[(0,b.jsx)(`h2`,{className:(0,y.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Import`}),(0,b.jsx)(o,{code:`import { create, createHook, createStoreContext, useStoreState } from 'fluxo-ui/store';
import {
  persistMiddleware,
  undoRedoMiddleware,
  validationMiddleware,
  loggerMiddleware,
  throttleMiddleware,
  devToolsMiddleware,
} from 'fluxo-ui/store/middlewares';`})]}),(0,b.jsxs)(`section`,{id:`api`,className:`scroll-mt-8`,children:[(0,b.jsx)(`h2`,{className:(0,y.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`API Reference`}),(0,b.jsx)(l,{props:_e})]}),(0,b.jsxs)(`section`,{id:`features`,className:`scroll-mt-8`,children:[(0,b.jsx)(`h2`,{className:(0,y.default)(`text-2xl font-semibold mb-6`,{"text-gray-100":e,"text-gray-900":!e}),children:`Features`}),(0,b.jsx)(s,{features:ye})]})]})};export{be as default};