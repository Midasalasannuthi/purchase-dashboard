import { useState, useMemo } from "react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const ORDERS = [
  { id:"ORD001", date:"2024-01-05", category:"Electronics", product:"Laptop",         qty:2,  price:55000, region:"North", status:"Delivered" },
  { id:"ORD002", date:"2024-01-12", category:"Clothing",    product:"Jacket",          qty:5,  price:3200,  region:"South", status:"Delivered" },
  { id:"ORD003", date:"2024-02-03", category:"Electronics", product:"Headphones",      qty:3,  price:4500,  region:"East",  status:"Delivered" },
  { id:"ORD004", date:"2024-02-18", category:"Furniture",   product:"Office Chair",    qty:1,  price:12000, region:"West",  status:"Returned"  },
  { id:"ORD005", date:"2024-03-07", category:"Electronics", product:"Smartphone",      qty:4,  price:28000, region:"North", status:"Delivered" },
  { id:"ORD006", date:"2024-03-22", category:"Clothing",    product:"Sneakers",        qty:6,  price:4200,  region:"South", status:"Delivered" },
  { id:"ORD007", date:"2024-04-10", category:"Furniture",   product:"Bookshelf",       qty:2,  price:8500,  region:"East",  status:"Delivered" },
  { id:"ORD008", date:"2024-04-25", category:"Electronics", product:"Tablet",          qty:3,  price:22000, region:"West",  status:"Pending"   },
  { id:"ORD009", date:"2024-05-08", category:"Clothing",    product:"T-Shirt",         qty:10, price:800,   region:"North", status:"Delivered" },
  { id:"ORD010", date:"2024-05-19", category:"Electronics", product:"Smart Watch",     qty:2,  price:18000, region:"South", status:"Delivered" },
  { id:"ORD011", date:"2024-06-02", category:"Furniture",   product:"Desk Lamp",       qty:4,  price:2200,  region:"East",  status:"Delivered" },
  { id:"ORD012", date:"2024-06-14", category:"Electronics", product:"Laptop",          qty:1,  price:62000, region:"West",  status:"Delivered" },
  { id:"ORD013", date:"2024-07-03", category:"Clothing",    product:"Formal Shirt",    qty:8,  price:1800,  region:"North", status:"Delivered" },
  { id:"ORD014", date:"2024-07-21", category:"Furniture",   product:"Sofa",            qty:1,  price:35000, region:"South", status:"Returned"  },
  { id:"ORD015", date:"2024-08-09", category:"Electronics", product:"Earbuds",         qty:5,  price:5500,  region:"East",  status:"Delivered" },
  { id:"ORD016", date:"2024-08-27", category:"Clothing",    product:"Jeans",           qty:7,  price:2400,  region:"West",  status:"Delivered" },
  { id:"ORD017", date:"2024-09-11", category:"Electronics", product:"Monitor",         qty:2,  price:18000, region:"North", status:"Delivered" },
  { id:"ORD018", date:"2024-09-28", category:"Furniture",   product:"Standing Desk",   qty:1,  price:28000, region:"South", status:"Pending"   },
  { id:"ORD019", date:"2024-10-06", category:"Clothing",    product:"Hoodie",          qty:9,  price:2800,  region:"East",  status:"Delivered" },
  { id:"ORD020", date:"2024-10-22", category:"Electronics", product:"Keyboard",        qty:3,  price:6500,  region:"West",  status:"Delivered" },
  { id:"ORD021", date:"2024-11-05", category:"Electronics", product:"Smartphone",      qty:6,  price:31000, region:"North", status:"Delivered" },
  { id:"ORD022", date:"2024-11-18", category:"Furniture",   product:"Wardrobe",        qty:1,  price:22000, region:"South", status:"Delivered" },
  { id:"ORD023", date:"2024-12-03", category:"Clothing",    product:"Winter Coat",     qty:4,  price:5600,  region:"East",  status:"Delivered" },
  { id:"ORD024", date:"2024-12-20", category:"Electronics", product:"Gaming Console",  qty:2,  price:45000, region:"West",  status:"Delivered" },
];

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const CAT_C  = { Electronics:"#6366f1", Clothing:"#ec4899", Furniture:"#f59e0b" };
const STAT_C = { Delivered:"#10b981", Pending:"#f59e0b", Returned:"#ef4444" };
const REG_C  = ["#6366f1","#ec4899","#f59e0b","#10b981"];

const fmt = n => n >= 100000 ? "Rs."+(n/100000).toFixed(1)+"L" : n >= 1000 ? "Rs."+(n/1000).toFixed(1)+"K" : "Rs."+n;

function exportCSV(rows) {
  const lines = [
    "Order ID,Date,Category,Product,Qty,Price,Total,Region,Status",
    ...rows.map(o => [o.id,o.date,o.category,o.product,o.qty,o.price,o.price*o.qty,o.region,o.status].join(","))
  ];
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([lines.join("\n")], {type:"text/csv"}));
  a.download = "orders.csv";
  a.click();
}

function Card({ label, value, sub, color }) {
  return (
    <div style={{background:"#fff",borderRadius:12,padding:"18px 20px",borderLeft:"4px solid "+color,boxShadow:"0 2px 8px rgba(0,0,0,0.07)"}}>
      <div style={{fontSize:11,color:"#94a3b8",fontWeight:700,textTransform:"uppercase",letterSpacing:1,marginBottom:4}}>{label}</div>
      <div style={{fontSize:26,fontWeight:800,color:"#1e293b"}}>{value}</div>
      <div style={{fontSize:12,color:"#64748b",marginTop:3}}>{sub}</div>
    </div>
  );
}

export default function App() {
  const [cat,    setCat]    = useState("All");
  const [region, setRegion] = useState("All");
  const [status, setStatus] = useState("All");
  const [from,   setFrom]   = useState("2024-01-01");
  const [to,     setTo]     = useState("2024-12-31");

  const data = useMemo(() => ORDERS.filter(o =>
    (cat    === "All" || o.category === cat) &&
    (region === "All" || o.region   === region) &&
    (status === "All" || o.status   === status) &&
    o.date >= from && o.date <= to
  ), [cat, region, status, from, to]);

  const revenue = data.reduce((s,o) => s + o.price*o.qty, 0);
  const units   = data.reduce((s,o) => s + o.qty, 0);
  const avg     = data.length ? Math.round(revenue/data.length) : 0;

  const monthly = useMemo(() => {
    const m = {};
    data.forEach(o => { const k = MONTHS[new Date(o.date).getMonth()]; m[k] = (m[k]||0) + o.price*o.qty; });
    return MONTHS.filter(k => m[k]).map(k => ({month:k, revenue:m[k]}));
  }, [data]);

  const byCat = useMemo(() => {
    const m = {};
    data.forEach(o => { m[o.category] = (m[o.category]||0) + o.price*o.qty; });
    return Object.entries(m).map(([cat,rev]) => ({cat,rev}));
  }, [data]);

  const byRegion = useMemo(() => {
    const m = {};
    data.forEach(o => { m[o.region] = (m[o.region]||0) + o.price*o.qty; });
    return Object.entries(m).map(([name,value]) => ({name,value}));
  }, [data]);

  const byStatus = useMemo(() => {
    const m = {};
    data.forEach(o => { m[o.status] = (m[o.status]||0) + 1; });
    return Object.entries(m).map(([name,value]) => ({name,value}));
  }, [data]);

  const Btn = ({val,cur,set}) => (
    <button onClick={()=>set(val)} style={{padding:"4px 12px",borderRadius:20,border:"none",cursor:"pointer",fontSize:12,fontWeight:600,background:cur===val?"#6366f1":"#f1f5f9",color:cur===val?"#fff":"#64748b"}}>{val}</button>
  );

  const inp = {padding:"6px 10px",borderRadius:8,border:"1.5px solid #e2e8f0",fontSize:13,color:"#334155"};

  return (
    <div style={{fontFamily:"'Segoe UI',sans-serif",background:"#f8fafc",minHeight:"100vh",padding:"20px 16px"}}>

      <h1 style={{margin:"0 0 4px",fontSize:22,fontWeight:800,color:"#0f172a"}}>Purchase Analytics Dashboard</h1>
      <p style={{margin:"0 0 20px",color:"#64748b",fontSize:13}}>FY 2024 - Product Purchase Insights</p>

      {/* Filters */}
      <div style={{background:"#fff",padding:"14px 18px",borderRadius:12,boxShadow:"0 1px 4px rgba(0,0,0,0.05)",marginBottom:20}}>
        <div style={{display:"flex",gap:20,flexWrap:"wrap",marginBottom:12}}>
          <div>
            <div style={{fontSize:11,fontWeight:700,color:"#94a3b8",marginBottom:6,textTransform:"uppercase"}}>Category</div>
            <div style={{display:"flex",gap:6}}>
              {["All","Electronics","Clothing","Furniture"].map(v => <Btn key={v} val={v} cur={cat} set={setCat}/>)}
            </div>
          </div>
          <div>
            <div style={{fontSize:11,fontWeight:700,color:"#94a3b8",marginBottom:6,textTransform:"uppercase"}}>Region</div>
            <div style={{display:"flex",gap:6}}>
              {["All","North","South","East","West"].map(v => <Btn key={v} val={v} cur={region} set={setRegion}/>)}
            </div>
          </div>
          <div>
            <div style={{fontSize:11,fontWeight:700,color:"#94a3b8",marginBottom:6,textTransform:"uppercase"}}>Status</div>
            <div style={{display:"flex",gap:6}}>
              {["All","Delivered","Pending","Returned"].map(v => <Btn key={v} val={v} cur={status} set={setStatus}/>)}
            </div>
          </div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:12,flexWrap:"wrap",borderTop:"1px solid #f1f5f9",paddingTop:12}}>
          <div style={{fontSize:11,fontWeight:700,color:"#94a3b8",textTransform:"uppercase"}}>Date Range</div>
          <input type="date" value={from} onChange={e=>setFrom(e.target.value)} style={inp}/>
          <span style={{color:"#94a3b8"}}>to</span>
          <input type="date" value={to}   onChange={e=>setTo(e.target.value)}   style={inp}/>
          <button onClick={()=>{setFrom("2024-01-01");setTo("2024-12-31");}} style={{padding:"6px 12px",borderRadius:8,border:"1px solid #e2e8f0",background:"#f8fafc",color:"#64748b",fontSize:12,cursor:"pointer"}}>Reset</button>
          <button onClick={()=>exportCSV(data)} style={{marginLeft:"auto",padding:"7px 18px",borderRadius:8,border:"none",background:"#6366f1",color:"#fff",fontWeight:700,fontSize:13,cursor:"pointer"}}>Download CSV ({data.length} rows)</button>
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:14,marginBottom:20}}>
        <Card label="Total Revenue"   value={fmt(revenue)}   sub={data.length+" orders"} color="#6366f1"/>
        <Card label="Total Orders"    value={data.length}    sub="all regions"            color="#ec4899"/>
        <Card label="Units Sold"      value={units}          sub="items"                  color="#f59e0b"/>
        <Card label="Avg Order Value" value={fmt(avg)}       sub="per order"              color="#10b981"/>
      </div>

      {/* Charts Row 1 */}
      <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16,marginBottom:16}}>
        <div style={{background:"#fff",borderRadius:12,padding:"18px 20px",boxShadow:"0 2px 8px rgba(0,0,0,0.06)"}}>
          <h3 style={{margin:"0 0 14px",fontSize:14,fontWeight:700,color:"#334155"}}>Monthly Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={monthly}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
              <XAxis dataKey="month" tick={{fontSize:11,fill:"#94a3b8"}}/>
              <YAxis tickFormatter={fmt} tick={{fontSize:10,fill:"#94a3b8"}}/>
              <Tooltip formatter={v=>[fmt(v),"Revenue"]}/>
              <Line type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} dot={{r:4,fill:"#6366f1"}}/>
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div style={{background:"#fff",borderRadius:12,padding:"18px 20px",boxShadow:"0 2px 8px rgba(0,0,0,0.06)"}}>
          <h3 style={{margin:"0 0 14px",fontSize:14,fontWeight:700,color:"#334155"}}>By Category</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={byCat} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false}/>
              <XAxis type="number" tickFormatter={fmt} tick={{fontSize:9,fill:"#94a3b8"}}/>
              <YAxis dataKey="cat" type="category" tick={{fontSize:11,fill:"#475569"}} width={75}/>
              <Tooltip formatter={v=>[fmt(v),"Revenue"]}/>
              <Bar dataKey="rev" radius={[0,6,6,0]}>
                {byCat.map((e,i) => <Cell key={i} fill={CAT_C[e.cat]||"#6366f1"}/>)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
        <div style={{background:"#fff",borderRadius:12,padding:"18px 20px",boxShadow:"0 2px 8px rgba(0,0,0,0.06)"}}>
          <h3 style={{margin:"0 0 14px",fontSize:14,fontWeight:700,color:"#334155"}}>Revenue by Region</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={byRegion} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" label={({name,percent})=>name+" "+Math.round(percent*100)+"%"} labelLine={false}>
                {byRegion.map((_,i) => <Cell key={i} fill={REG_C[i%REG_C.length]}/>)}
              </Pie>
              <Tooltip formatter={v=>fmt(v)}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div style={{background:"#fff",borderRadius:12,padding:"18px 20px",boxShadow:"0 2px 8px rgba(0,0,0,0.06)"}}>
          <h3 style={{margin:"0 0 14px",fontSize:14,fontWeight:700,color:"#334155"}}>Order Status</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={byStatus} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({name,value})=>name+": "+value} labelLine={false}>
                {byStatus.map((e,i) => <Cell key={i} fill={STAT_C[e.name]||"#94a3b8"}/>)}
              </Pie>
              <Tooltip/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Table */}
      <div style={{background:"#fff",borderRadius:12,padding:"18px 20px",boxShadow:"0 2px 8px rgba(0,0,0,0.06)"}}>
        <h3 style={{margin:"0 0 14px",fontSize:14,fontWeight:700,color:"#334155"}}>Order Details ({data.length} records)</h3>
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
            <thead>
              <tr style={{background:"#f8fafc"}}>
                {["Order ID","Date","Category","Product","Qty","Price","Total","Region","Status"].map(h=>(
                  <th key={h} style={{padding:"9px 12px",textAlign:"left",fontSize:10,fontWeight:700,color:"#94a3b8",textTransform:"uppercase",borderBottom:"1px solid #e2e8f0"}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((o,i)=>(
                <tr key={o.id} style={{background:i%2===0?"#fff":"#f8fafc"}}>
                  <td style={{padding:"9px 12px",color:"#6366f1",fontWeight:600}}>{o.id}</td>
                  <td style={{padding:"9px 12px",color:"#475569"}}>{o.date}</td>
                  <td style={{padding:"9px 12px"}}><span style={{background:CAT_C[o.category]+"20",color:CAT_C[o.category],padding:"2px 8px",borderRadius:10,fontWeight:600,fontSize:10}}>{o.category}</span></td>
                  <td style={{padding:"9px 12px",color:"#334155",fontWeight:500}}>{o.product}</td>
                  <td style={{padding:"9px 12px",color:"#475569",textAlign:"center"}}>{o.qty}</td>
                  <td style={{padding:"9px 12px",color:"#475569"}}>Rs.{o.price.toLocaleString()}</td>
                  <td style={{padding:"9px 12px",fontWeight:700,color:"#1e293b"}}>Rs.{(o.price*o.qty).toLocaleString()}</td>
                  <td style={{padding:"9px 12px",color:"#475569"}}>{o.region}</td>
                  <td style={{padding:"9px 12px"}}><span style={{background:STAT_C[o.status]+"20",color:STAT_C[o.status],padding:"2px 8px",borderRadius:10,fontWeight:600,fontSize:10}}>{o.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div style={{textAlign:"center",marginTop:20,color:"#94a3b8",fontSize:11}}>Purchase Analytics Dashboard - Data Analyst Portfolio Project</div>
    </div>
  );
}