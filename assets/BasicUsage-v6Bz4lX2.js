import{n as e,r as t}from"./rolldown-runtime-BLXQ4ufn.js";import{et as n,it as r}from"../index.DGbpETPI.js";import{t as i}from"./Autocomplete-Dsorgeqf.js";import{t as a}from"./ComponentDemo-JrkhTVdS.js";var o=t(r(),1),s=[`Apple`,`Banana`,`Cherry`,`Date`,`Elderberry`,`Fig`,`Grape`,`Honeydew`].map(e=>({label:e,value:e})),c=`import { Autocomplete } from 'fluxo-ui';

const items = ['Apple', 'Banana', 'Cherry', 'Date'].map(v => ({ label: v, value: v }));

function MyComponent() {
  const [value, setValue] = useState('');
  const [selectedValue, setSelectedValue] = useState(null);

  return (
    <Autocomplete
      items={items}
      value={value}
      selectedValue={selectedValue}
      placeholder="Type to search..."
      onChange={(e) => setValue(e.value)}
      onSelect={(e) => setSelectedValue(e.value)}
    />
  );
}`,l=`import { Autocomplete } from 'fluxo-ui';

function MyComponent() {
  const [value, setValue] = useState('');
  const [selectedValue, setSelectedValue] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const allItems = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'].map(v => ({ label: v, value: v }));

  const handleFilter = async (query) => {
    setLoading(true);
    setTimeout(() => {
      const filtered = allItems.filter(item =>
        item.label.toLowerCase().includes(query.toLowerCase())
      );
      setItems(filtered);
      setLoading(false);
    }, 500);
  };

  return (
    <Autocomplete
      items={items}
      value={value}
      selectedValue={selectedValue}
      placeholder="Search fruits..."
      minLength={2}
      maxSuggestions={3}
      debounceMs={300}
      loading={loading}
      onChange={(e) => setValue(e.value)}
      onSelect={(e) => {
        setSelectedValue(e.value);
        console.log('Selected:', e.value);
      }}
      onFilter={handleFilter}
    />
  );
}`,u=[`Cherry`,`Grape`].map(e=>({label:e,value:e})),d=`import { Autocomplete } from 'fluxo-ui';

function MyComponent() {
  const [value, setValue] = useState('');

  const groups = [
    { label: 'Favourites', items: favourites.filter((item) => item.label.includes(value)) },
    { label: 'Search results', items: results },
  ].filter((group) => group.items.length > 0);

  return (
    <Autocomplete
      items={groups}
      value={value}
      openOnFocus
      minLength={2}
      onChange={(e) => setValue(e.value)}
      onFilter={(query) => search(query)}
    />
  );
}`,f=e({default:()=>m}),p=n(),m=()=>{let[e,t]=(0,o.useState)(``);return(0,p.jsx)(a,{title:`Basic Autocomplete`,description:`Simple autocomplete with a list of suggestions`,children:(0,p.jsx)(`div`,{className:`w-full max-w-80`,children:(0,p.jsx)(i,{items:s,value:e,placeholder:`Type to search fruits...`,onChange:e=>t(e.value)})})})};export{d as a,m as default,u as i,l as n,s as o,c as r,f as t};