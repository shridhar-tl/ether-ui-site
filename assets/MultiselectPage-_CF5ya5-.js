import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{et as t,it as n,n as r,tt as i}from"../index.DGbpETPI.js";import{t as a}from"./CodeBlock-BGueewEj.js";import{t as o}from"./FeatureCard-BQfUU_hs.js";import{t as s}from"./PageLayout-zDQz0GC-.js";import{t as c}from"./PropsTable-BG4grHOn.js";import l,{a as u,i as d,n as f,r as p}from"./BasicUsage-BRr5idEb.js";import{t as m}from"./Multiselect-CfBt-yge.js";import{t as h}from"./field-label-Djawl0iV.js";import{t as g}from"./ComponentDemo-JrkhTVdS.js";var _=e(i(),1),v=e(n(),1),y=t(),b=h(m),x=`const countries = [
  { name: 'United States', code: 'US' },
  { name: 'Canada', code: 'CA' },
  { name: 'United Kingdom', code: 'UK' },
  { name: 'Germany', code: 'DE' },
];

<Multiselect
  label="Countries"
  placeholder="Select countries..."
  options={countries}
  optionLabel="name"
  optionValue="code"
  value={values}
  onChange={setValues}
/>`,S=()=>{let[e,t]=(0,v.useState)([`US`,`DE`]);return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(g,{title:`Multiselect with optionLabel / optionValue`,children:(0,y.jsx)(`div`,{className:`w-full max-w-sm`,children:(0,y.jsx)(b,{label:`Countries`,placeholder:`Select countries...`,options:p,optionLabel:`name`,optionValue:`code`,value:e,onChange:e=>t(e.value)})})}),(0,y.jsx)(`div`,{className:`mt-4`,children:(0,y.jsx)(a,{code:x})})]})},C=h(m),w=`const groupedOptions = [
  {
    label: 'Frontend',
    items: [
      { label: 'React', value: 'react' },
      { label: 'Vue.js', value: 'vue' },
      { label: 'Angular', value: 'angular' },
      { label: 'Svelte', value: 'svelte' },
    ],
  },
  {
    label: 'Backend',
    items: [
      { label: 'Node.js', value: 'nodejs' },
      { label: 'Django', value: 'django' },
      { label: 'Spring Boot', value: 'spring' },
      { label: 'Laravel', value: 'laravel' },
    ],
  },
  {
    label: 'Mobile',
    items: [
      { label: 'React Native', value: 'react-native' },
      { label: 'Flutter', value: 'flutter' },
      { label: 'Swift', value: 'swift', disabled: true },
    ],
  },
];

<Multiselect
  label="Technologies"
  placeholder="Select technologies..."
  options={groupedOptions}
  value={values}
  onChange={setValues}
  showSelectAll={false}
/>`,T=()=>{let[e,t]=(0,v.useState)([`react`,`nodejs`]);return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(g,{title:`Multiselect with Grouped Items`,children:(0,y.jsx)(`div`,{className:`w-full max-w-sm`,children:(0,y.jsx)(C,{label:`Technologies`,placeholder:`Select technologies...`,options:d,value:e,onChange:e=>t(e.value),showSelectAll:!1})})}),(0,y.jsx)(`div`,{className:`mt-4`,children:(0,y.jsx)(a,{code:w})})]})},E=h(m),D=`<Multiselect label="Normal" placeholder="Normal state" options={options} />
<Multiselect label="With Selections" options={options} value={['red', 'blue']} onChange={setValues} />
<Multiselect label="Disabled" placeholder="Disabled state" options={options} disabled />
<Multiselect label="Read Only" options={options} value={['green', 'yellow']} readonly />
<Multiselect label="Required" placeholder="Required field" options={options} required />
<Multiselect label="With Error" options={options} error="Please select at least one option" />`,O=()=>(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(g,{title:`Multiselect States`,children:(0,y.jsxs)(`div`,{className:`w-full max-w-sm space-y-4`,children:[(0,y.jsx)(E,{label:`Normal`,placeholder:`Normal state`,options:f}),(0,y.jsx)(E,{label:`With Selections`,options:f,value:[`red`,`blue`]}),(0,y.jsx)(E,{label:`Disabled`,placeholder:`Disabled state`,options:f,disabled:!0}),(0,y.jsx)(E,{label:`Required`,placeholder:`Required field`,options:f,required:!0}),(0,y.jsx)(E,{label:`With Error`,placeholder:`Select at least one`,options:f,error:`Please select at least one option`})]})}),(0,y.jsx)(`div`,{className:`mt-4`,children:(0,y.jsx)(a,{code:D})})]}),k=h(m),A=`<Multiselect
  label="Skills"
  placeholder="Select your skills..."
  options={skillOptions}
  value={values}
  onChange={setValues}
  showSelectAll
/>`,j=()=>{let[e,t]=(0,v.useState)([]);return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(g,{title:`Multiselect with Select All`,children:(0,y.jsx)(`div`,{className:`w-full max-w-sm`,children:(0,y.jsx)(k,{label:`Skills`,placeholder:`Select your skills...`,options:u,value:e,onChange:e=>t(e.value),showSelectAll:!0})})}),(0,y.jsx)(`div`,{className:`mt-4`,children:(0,y.jsx)(a,{code:A})})]})},M=h(m),N=`<Multiselect
  label="Favorite Colors (Max 3)"
  placeholder="Choose up to 3 colors..."
  options={colorOptions}
  value={values}
  onChange={setValues}
  maxSelections={3}
/>`,P=()=>{let[e,t]=(0,v.useState)([`red`,`blue`]);return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(g,{title:`Maximum 3 Selections`,children:(0,y.jsx)(`div`,{className:`w-full max-w-sm`,children:(0,y.jsx)(M,{label:`Favorite Colors (Max 3)`,placeholder:`Choose up to 3 colors...`,options:f,value:e,onChange:e=>t(e.value),maxSelections:3})})}),(0,y.jsx)(`div`,{className:`mt-4`,children:(0,y.jsx)(a,{code:N})})]})},F=h(m),I=`<Multiselect
  label="Options"
  placeholder="Select options..."
  options={options}
  searchable={false}
/>`,L=()=>(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(g,{title:`Non-searchable Multiselect`,children:(0,y.jsx)(`div`,{className:`w-full max-w-sm`,children:(0,y.jsx)(F,{label:`Options`,placeholder:`Select options...`,options:f,searchable:!1})})}),(0,y.jsx)(`div`,{className:`mt-4`,children:(0,y.jsx)(a,{code:I})})]}),{multiselectProps:R}={multiselectProps:{value:{type:`any[]`,description:`Array of currently selected values (controlled component)`},options:{type:`ListItem[] | ListItemGroup[]`,required:!0,description:`Flat array of items or grouped items. Each group has a label, optional icon, and an items array.`},onChange:{type:`function`,description:`Change event handler called with {event, value, name, args}`},onFilter:{type:`function`,description:`Called when filter value changes: (query: string) => void | Promise<void>`},placeholder:{type:`string`,description:`Placeholder text when no options are selected`},label:{type:`string`,description:`Label text for the multiselect`},error:{type:`string`,description:`Error message to display`},disabled:{type:`boolean`,default:!1,description:`Disable the multiselect`},readonly:{type:`boolean`,default:!1,description:`Make the multiselect read-only`},required:{type:`boolean`,default:!1,description:`Mark the multiselect as required`},searchable:{type:`boolean`,default:!0,description:`Enable search/filter functionality`},debounceMs:{type:`number`,default:300,description:`Debounce delay in milliseconds for filter input`},maxSelectedItems:{type:`number`,description:`Maximum number of selections allowed`},maxVisibleChips:{type:`number`,description:`Maximum number of selected items shown as chips. The remaining selections are summarised as a '+N more' chip, keeping the control on a single line when many items are selected.`},loading:{type:`boolean`,default:!1,description:`Show loading state`},emptyMessage:{type:`string`,default:`No items available`,description:`Message to display when no options are available`},showSelectAll:{type:`boolean`,default:!0,description:`Show select all / deselect all option`},renderItem:{type:`function`,description:`Custom render function for items: (item, index, isSelected, isHighlighted) => ReactNode`},renderSelectedItem:{type:`function`,description:`Custom render function for selected items: (item, onRemove) => ReactNode`},id:{type:`string`,description:`HTML id attribute for the input element`},name:{type:`string`,description:`HTML name attribute for form submission`},args:{type:`any`,description:`Custom arguments passed to onChange event`},optionLabel:{type:`string`,default:`label`,description:`Property name to use as the display label from each option object`},optionValue:{type:`string`,default:`value`,description:`Property name to use as the value from each option object`},className:{type:`string`,description:`Additional CSS classes`}}},z=[{id:`basic-usage`,title:`Basic Usage`,description:`Default multiselect example`},{id:`selection-limit`,title:`Selection Limit`,description:`Maximum selections allowed`},{id:`select-all`,title:`Select All`,description:`Bulk select/deselect option`},{id:`grouped-options`,title:`Grouped Options`,description:`Options organized by group`},{id:`custom-field-mapping`,title:`Custom Field Mapping`,description:`Custom label and value keys`},{id:`without-search`,title:`Without Search`,description:`Non-searchable mode`},{id:`states`,title:`States`,description:`Normal, disabled, error states`},{id:`import`,title:`Import`,description:`Import statement`},{id:`props`,title:`Props`,description:`Component API reference`},{id:`features`,title:`Features`,description:`Feature summary`}],B=[{title:`Multi-Selection`,description:`Select multiple values at once with tag-style display of selected items`,icon:`M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z`},{title:`Built-in Search`,description:`Debounced filter input to quickly find options within large lists`,icon:`M21 21l-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z`},{title:`Grouped Options`,description:`Organize options into labeled groups for better navigation`,icon:`M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 0 1 0 3.75H5.625a1.875 1.875 0 0 1 0-3.75Z`},{title:`Selection Limit`,description:`Enforce a maximum number of selections with the maxSelectedItems prop`,icon:`M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636`},{title:`Select All`,description:`One-click bulk select and deselect all visible options`,icon:`M11.35 3.836c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m8.9-4.414c.376.023.75.05 1.124.08 1.131.094 1.976 1.057 1.976 2.192V16.5A2.25 2.25 0 0 1 18 18.75h-2.25m-7.5-10.5H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V18.75m-7.5-10.5h6.375c.621 0 1.125.504 1.125 1.125v9.375m-8.25-3 1.5 1.5 3-3.75`},{title:`Custom Field Mapping`,description:`Use optionLabel and optionValue to work with any data shape`,icon:`M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5`},{title:`Async Filtering`,description:`onFilter callback supports async data loading with built-in debounce`,icon:`M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99`},{title:`Accessibility`,description:`Keyboard navigation, ARIA roles, and focus management built in`,icon:`M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z`},{title:`Theming`,description:`Full dark/light and 5 brand themes supported via CSS variables`,icon:`M4.098 19.902a3.75 3.75 0 0 0 5.304 0l6.401-6.402M6.75 21A3.75 3.75 0 0 1 3 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 0 0 3.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008Z`}],V=()=>{let{isDark:e}=r();return(0,y.jsxs)(s,{sectionNavItems:z,children:[(0,y.jsxs)(`div`,{children:[(0,y.jsx)(`h1`,{className:(0,_.default)(`text-2xl md:text-4xl font-bold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Multiselect`}),(0,y.jsx)(`p`,{className:(0,_.default)(`text-base md:text-xl`,{"text-gray-400":e,"text-gray-600":!e}),children:`A powerful multiselect component for choosing multiple options with search, selection limits, and bulk operations.`})]}),(0,y.jsxs)(`section`,{id:`basic-usage`,className:`scroll-mt-8`,children:[(0,y.jsx)(`h2`,{className:(0,_.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Basic Usage`}),(0,y.jsx)(l,{})]}),(0,y.jsxs)(`section`,{id:`selection-limit`,className:`scroll-mt-8`,children:[(0,y.jsx)(`h2`,{className:(0,_.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Selection Limit`}),(0,y.jsx)(P,{})]}),(0,y.jsxs)(`section`,{id:`select-all`,className:`scroll-mt-8`,children:[(0,y.jsx)(`h2`,{className:(0,_.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Select All Option`}),(0,y.jsx)(j,{})]}),(0,y.jsxs)(`section`,{id:`grouped-options`,className:`scroll-mt-8`,children:[(0,y.jsx)(`h2`,{className:(0,_.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Grouped Options`}),(0,y.jsx)(T,{})]}),(0,y.jsxs)(`section`,{id:`custom-field-mapping`,className:`scroll-mt-8`,children:[(0,y.jsx)(`h2`,{className:(0,_.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Custom Field Mapping`}),(0,y.jsx)(S,{})]}),(0,y.jsxs)(`section`,{id:`without-search`,className:`scroll-mt-8`,children:[(0,y.jsx)(`h2`,{className:(0,_.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Without Search`}),(0,y.jsx)(L,{})]}),(0,y.jsxs)(`section`,{id:`states`,className:`scroll-mt-8`,children:[(0,y.jsx)(`h2`,{className:(0,_.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`States`}),(0,y.jsx)(O,{})]}),(0,y.jsxs)(`section`,{id:`import`,className:`scroll-mt-8`,children:[(0,y.jsx)(`h2`,{className:(0,_.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Import`}),(0,y.jsx)(a,{code:`import { Multiselect } from 'fluxo-ui';`})]}),(0,y.jsxs)(`section`,{id:`props`,className:`scroll-mt-8`,children:[(0,y.jsx)(`h2`,{className:(0,_.default)(`text-2xl font-semibold mb-4`,{"text-gray-100":e,"text-gray-900":!e}),children:`Props`}),(0,y.jsx)(c,{props:R})]}),(0,y.jsxs)(`section`,{id:`features`,className:`scroll-mt-8`,children:[(0,y.jsx)(`h2`,{className:(0,_.default)(`text-2xl font-semibold mb-6`,{"text-gray-100":e,"text-gray-900":!e}),children:`Features`}),(0,y.jsx)(o,{features:B})]})]})};export{V as default};