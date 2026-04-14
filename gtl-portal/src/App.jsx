import { useState, useMemo, useEffect } from "react";

const FontInjector = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap";
    document.head.appendChild(link);
  }, []);
  return null;
};

const GlobalStyles = () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      body { background: #050b14; color: #e8f0f8; font-family: 'DM Mono', monospace; }
      ::-webkit-scrollbar { width: 4px; height: 4px; }
      ::-webkit-scrollbar-track { background: #0a1525; }
      ::-webkit-scrollbar-thumb { background: #162845; border-radius: 4px; }
      input, select { font-family: 'DM Mono', monospace; }
      @keyframes fadeUp { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
      @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:.4;} }
      @keyframes waveIn { from{transform:scaleX(0);transform-origin:left;} to{transform:scaleX(1);transform-origin:left;} }
      .fu { animation: fadeUp 0.3s ease both; }
      .rh:hover { background: rgba(14,165,233,0.04) !important; }
      .ni:hover { background: rgba(14,165,233,0.1) !important; }
      .bh:hover { filter: brightness(1.12); transform: translateY(-1px); transition: all 0.15s; }
      .ch:hover { border-color: rgba(14,165,233,0.5) !important; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(14,165,233,0.1); transition: all 0.2s; }
    `;
    document.head.appendChild(style);
    return () => { try { document.head.removeChild(style); } catch(e){} };
  }, []);
  return null;
};

const T = {
  bg:"#050b14", s1:"#0a1525", s2:"#0f1e35", s3:"#162845",
  border:"#1c3252", text:"#e8f0f8", sub:"#8ba3be", dim:"#3d5a78",
  accent:"#0ea5e9", accentD:"#0284c7",
  green:"#10b981", greenBg:"#052e1e",
  red:"#f43f5e",   redBg:"#2d0a14",
  amber:"#f59e0b", amberBg:"#2d1f04",
  blue:"#6366f1",  blueBg:"#0f1130",
  teal:"#14b8a6",  tealBg:"#042520",
  violet:"#a855f7",violetBg:"#1a0530",
  sideW: 260,
};

const USERS_DB = [
  { id:1, username:"admin",  password:"gtl2026", role:"admin",    name:"Amina Kouyaté",  email:"aminak@gtlservicesintl.com",   approved:true },
  { id:2, username:"ops1",   password:"ops2026", role:"operator", name:"Moussa Diallo",  email:"m.diallo@gtlservicesintl.com", approved:true },
  { id:3, username:"agent2", password:"view123", role:"viewer",   name:"Ibrahim Bah",    email:"i.bah@portconakry.gn",         approved:true },
];
const PENDING_INIT = [
  { id:99, username:"new_agent", password:"abc123", role:"operator", name:"Fatoumata Camara", email:"f.camara@portconakry.gn", requestDate:"2026-04-13" },
];
const todayStr = () => new Date().toISOString().slice(0,10);

const VESSELS_INIT = [
  { id:1, name:"MV Atlantic Star", imo:"9876543", type:"General Cargo", flag:"Guinea",  owner:"Star Shipping Co",   agent:"GTL", status:"active",  eta:"2026-04-15", etd:"2026-04-20", port:"Conakry", berth:"Berth 3", cargo:"Rice / Cereals",   grossTonnage:"18,500", loa:"152m", notes:"Inbound from Dakar" },
  { id:2, name:"MV Pacific Rose",  imo:"9234567", type:"Bulk Carrier",  flag:"Panama",  owner:"Rose Maritime Ltd",  agent:"GTL", status:"active",  eta:"2026-04-18", etd:"2026-04-25", port:"Conakry", berth:"Berth 7", cargo:"Bauxite",          grossTonnage:"32,000", loa:"190m", notes:"Loading operations" },
  { id:3, name:"MT Gulf Carrier",  imo:"9112233", type:"Tanker",        flag:"Liberia", owner:"Gulf Trans Inc",     agent:"GTL", status:"inquiry", eta:"2026-04-22", etd:"2026-04-28", port:"Kamsar",  berth:"—",       cargo:"Fuel Oil",         grossTonnage:"26,400", loa:"175m", notes:"Awaiting berth confirmation" },
  { id:4, name:"MV Ocean Trader",  imo:"9445566", type:"Container",     flag:"Guinea",  owner:"Ocean Lines SA",     agent:"GTL", status:"past",    eta:"2026-03-10", etd:"2026-03-15", port:"Conakry", berth:"Berth 1", cargo:"Mixed Containers", grossTonnage:"14,200", loa:"138m", notes:"Voyage completed" },
  { id:5, name:"MV Harmattan",     imo:"9551234", type:"General Cargo", flag:"Guinea",  owner:"West Coast Freight", agent:"GTL", status:"inquiry", eta:"2026-04-30", etd:"2026-05-06", port:"Conakry", berth:"—",       cargo:"Cement / Clinker", grossTonnage:"21,800", loa:"161m", notes:"Awaiting proforma" },
];
const PDA_INIT = [
  { id:1, vessel:"MV Atlantic Star", voyage:"V-2026-04A", port:"Conakry", type:"PDA", dateSent:"2026-04-01", estimatedAmount:12000, amountReceived:12000, amountPaid:11200, paidTo:"Port Authority Conakry", receivedFrom:"Star Shipping Co",  status:"Paid",    notes:"Advance confirmed" },
  { id:2, vessel:"MV Pacific Rose",  voyage:"V-2026-03B", port:"Conakry", type:"FDA", dateSent:"2026-04-08", estimatedAmount:9200,  amountReceived:8500,  amountPaid:8500,  paidTo:"Various Vendors",        receivedFrom:"Rose Maritime Ltd", status:"Settled", notes:"$700 credit note issued" },
  { id:3, vessel:"MT Gulf Carrier",  voyage:"V-2026-05A", port:"Kamsar",  type:"PDA", dateSent:"2026-04-12", estimatedAmount:15400, amountReceived:0,     amountPaid:0,     paidTo:"—",                       receivedFrom:"—",                 status:"Pending", notes:"Awaiting bank transfer" },
  { id:4, vessel:"MV Ocean Trader",  voyage:"V-2026-02C", port:"Conakry", type:"FDA", dateSent:"2026-03-18", estimatedAmount:7800,  amountReceived:7800,  amountPaid:7650,  paidTo:"Port Authority Conakry", receivedFrom:"Ocean Lines SA",    status:"Settled", notes:"$150 retained as fee" },
];
const TX_INIT = [
  { id:1, date:"2026-04-01", type:"deposit",    amount:12000, description:"PDA Advance – MV Atlantic Star",    vessel:"MV Atlantic Star", receivedFrom:"Star Shipping Co",  paidTo:"—",                      reference:"PDA-2026-001", category:"PDA Receipt",   notes:"" },
  { id:2, date:"2026-04-03", type:"withdrawal", amount:3200,  description:"Port Dues – Berth 3",               vessel:"MV Atlantic Star", receivedFrom:"—",                 paidTo:"Port Authority Conakry", reference:"PD-0034",       category:"Port Dues",     notes:"" },
  { id:3, date:"2026-04-05", type:"withdrawal", amount:1800,  description:"Pilotage – Inbound",                vessel:"MV Atlantic Star", receivedFrom:"—",                 paidTo:"Pilotage Service GN",    reference:"PIL-889",       category:"Pilotage",      notes:"" },
  { id:4, date:"2026-04-08", type:"deposit",    amount:8500,  description:"FDA Settlement – MV Pacific Rose",  vessel:"MV Pacific Rose",  receivedFrom:"Rose Maritime Ltd", paidTo:"—",                      reference:"FDA-2026-003",  category:"FDA Receipt",   notes:"Final settlement" },
  { id:5, date:"2026-04-10", type:"withdrawal", amount:2750,  description:"Towage – MV Pacific Rose",          vessel:"MV Pacific Rose",  receivedFrom:"—",                 paidTo:"Conakry Tug Services",   reference:"TOW-044",       category:"Towage",        notes:"" },
  { id:6, date:"2026-04-11", type:"withdrawal", amount:950,   description:"Launch Services – MV Atlantic Star",vessel:"MV Atlantic Star", receivedFrom:"—",                 paidTo:"GTL Launch Unit",        reference:"LS-112",        category:"Launch / Survey",notes:"" },
  { id:7, date:"2026-04-12", type:"withdrawal", amount:500,   description:"Customs Docs – MT Gulf Carrier",    vessel:"MT Gulf Carrier",  receivedFrom:"—",                 paidTo:"Guinea Customs Dept",    reference:"CUS-078",       category:"Customs",       notes:"" },
];

const CATS     = ["PDA Receipt","FDA Receipt","Port Dues","Pilotage","Towage","Agency Fee","Stevedoring","Bunkers","Crew Expenses","Customs","Launch / Survey","Miscellaneous"];
const PORTS_GN = ["Conakry","Kamsar","Boke","Benty","Konta"];
const VTYPES   = ["General Cargo","Bulk Carrier","Tanker","Container","RORO","LNG Carrier","Passenger","Other"];
const FLAGS    = ["Guinea","Panama","Liberia","Marshall Islands","Bahamas","Malta","Cyprus","Other"];

const fmt$ = n => new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(n||0);
const fmtF = n => new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(n||0);

const sMap = {
  active:{fg:T.green,bg:T.greenBg}, inquiry:{fg:T.amber,bg:T.amberBg}, past:{fg:T.sub,bg:T.s2},
  pending:{fg:T.amber,bg:T.amberBg}, paid:{fg:T.green,bg:T.greenBg}, settled:{fg:T.teal,bg:T.tealBg},
  overdue:{fg:T.red,bg:T.redBg}, deposit:{fg:T.teal,bg:T.tealBg}, withdrawal:{fg:T.red,bg:T.redBg},
  pda:{fg:T.amber,bg:T.amberBg}, fda:{fg:T.blue,bg:T.blueBg},
  admin:{fg:T.violet,bg:T.violetBg}, operator:{fg:T.accent,bg:"#061d2d"}, viewer:{fg:T.sub,bg:T.s2},
};

const Badge = ({s}) => {
  const c = sMap[s?.toLowerCase()] || {fg:T.sub,bg:T.s2};
  return <span style={{display:"inline-block",padding:"2px 10px",borderRadius:20,fontSize:10,fontWeight:600,letterSpacing:"0.06em",textTransform:"uppercase",whiteSpace:"nowrap",background:c.bg,color:c.fg,border:`1px solid ${c.fg}22`}}>{s}</span>;
};

const Dot = ({color=T.green}) => <span style={{display:"inline-block",width:7,height:7,borderRadius:"50%",background:color,animation:"pulse 2s infinite",marginRight:6}}/>;

const KCard = ({label,value,sub,icon,color,delay=0,onClick}) => (
  <div className="ch fu" onClick={onClick} style={{background:`linear-gradient(135deg,${T.s1},${T.s2})`,border:`1px solid ${T.border}`,borderRadius:14,padding:"20px 22px",cursor:onClick?"pointer":"default",animationDelay:`${delay}ms`,position:"relative",overflow:"hidden"}}>
    <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:color||T.accent,borderRadius:"14px 14px 0 0"}}/>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
      <div style={{fontSize:10,color:T.sub,letterSpacing:"0.1em",textTransform:"uppercase",fontWeight:600,fontFamily:"Syne,sans-serif"}}>{label}</div>
      {icon&&<span style={{fontSize:18,opacity:0.5}}>{icon}</span>}
    </div>
    <div style={{fontSize:24,fontWeight:700,color:color||T.text,letterSpacing:"-0.02em",fontFamily:"Syne,sans-serif"}}>{value}</div>
    {sub&&<div style={{fontSize:11,color:T.dim,marginTop:5}}>{sub}</div>}
  </div>
);

const Sec = ({title,action,children,style={},delay=0}) => (
  <div className="fu" style={{background:`linear-gradient(160deg,${T.s1},${T.s2})`,border:`1px solid ${T.border}`,borderRadius:14,padding:"22px 24px",marginBottom:20,animationDelay:`${delay}ms`,...style}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <div style={{width:3,height:18,background:T.accent,borderRadius:3}}/>
        <span style={{fontSize:11,fontWeight:700,color:T.accent,letterSpacing:"0.1em",textTransform:"uppercase",fontFamily:"Syne,sans-serif"}}>{title}</span>
      </div>
      {action}
    </div>
    {children}
  </div>
);

const TH = ({h}) => <th style={{textAlign:"left",padding:"10px 12px",borderBottom:`1px solid ${T.border}`,color:T.dim,fontSize:10,letterSpacing:"0.1em",textTransform:"uppercase",whiteSpace:"nowrap",fontFamily:"Syne,sans-serif"}}>{h}</th>;
const TD = ({children,style={}}) => <td className="rh" style={{padding:"11px 12px",borderBottom:`1px solid ${T.s1}`,color:T.text,verticalAlign:"middle",...style}}>{children}</td>;

const Inp = ({label,full,...p}) => (
  <div style={{gridColumn:full?"1/-1":undefined}}>
    <label style={{fontSize:10,color:T.sub,letterSpacing:"0.08em",textTransform:"uppercase",marginBottom:5,display:"block",fontFamily:"Syne,sans-serif"}}>{label}</label>
    <input style={{background:T.bg,border:`1px solid ${T.border}`,color:T.text,padding:"9px 12px",borderRadius:8,fontSize:12,width:"100%",outline:"none",fontFamily:"'DM Mono',monospace",transition:"border-color 0.15s"}}
      onFocus={e=>e.target.style.borderColor=T.accent} onBlur={e=>e.target.style.borderColor=T.border} {...p}/>
  </div>
);
const Sel = ({label,children,full,...p}) => (
  <div style={{gridColumn:full?"1/-1":undefined}}>
    <label style={{fontSize:10,color:T.sub,letterSpacing:"0.08em",textTransform:"uppercase",marginBottom:5,display:"block",fontFamily:"Syne,sans-serif"}}>{label}</label>
    <select style={{background:T.bg,border:`1px solid ${T.border}`,color:T.text,padding:"9px 12px",borderRadius:8,fontSize:12,width:"100%"}} {...p}>{children}</select>
  </div>
);
const Btn = ({children,color,ghost,sm,onClick,style={}}) => (
  <button className="bh" onClick={onClick} style={{background:ghost?"transparent":(color||T.accent),border:ghost?`1px solid ${color||T.border}`:"none",color:ghost?(color||T.sub):"#fff",padding:sm?"5px 12px":"9px 20px",borderRadius:8,cursor:"pointer",fontSize:sm?11:12,fontWeight:700,letterSpacing:"0.04em",fontFamily:"Syne,sans-serif",transition:"all 0.15s",...style}}>{children}</button>
);
const MiniBar = ({value,max,color=T.accent}) => (
  <div style={{background:T.s3,borderRadius:4,height:6,overflow:"hidden",minWidth:60}}>
    <div style={{width:`${Math.min(100,(value/max)*100)||0}%`,height:"100%",background:color,borderRadius:4,animation:"waveIn 0.8s ease both"}}/>
  </div>
);

// ── SIDEBAR ──
const Sidebar = ({tab,setTab,user,onLogout}) => {
  const isAdmin = user?.role==="admin";
  const items = [
    {id:"Dashboard",icon:"⬡",label:"Dashboard"},
    {id:"Vessels",icon:"🚢",label:"Vessels"},
    {id:"PDA / FDA",icon:"📋",label:"PDA / FDA"},
    {id:"Transactions",icon:"💳",label:"Transactions"},
    ...(isAdmin?[{id:"Admin",icon:"🔐",label:"Admin"}]:[]),
  ];
  return (
    <aside style={{width:T.sideW,minHeight:"100vh",background:T.s1,borderRight:`1px solid ${T.border}`,display:"flex",flexDirection:"column",position:"fixed",left:0,top:0,bottom:0,zIndex:200}}>
      <div style={{padding:"28px 24px 20px",borderBottom:`1px solid ${T.border}`}}>
        <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:6}}>
          <div style={{width:42,height:42,borderRadius:10,background:`linear-gradient(135deg,#1d4ed8,${T.accent})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,boxShadow:`0 4px 20px ${T.accent}40`}}>🚢</div>
          <div>
            <div style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:17,color:T.text,letterSpacing:"0.04em"}}>GTL</div>
            <div style={{fontSize:9,color:T.dim,letterSpacing:"0.14em",textTransform:"uppercase"}}>PORTAL</div>
          </div>
        </div>
        <div style={{fontSize:9,color:T.dim,letterSpacing:"0.08em",marginTop:4}}>Guinea Transport & Logistics</div>
      </div>
      <nav style={{flex:1,padding:"14px 10px",display:"flex",flexDirection:"column",gap:3}}>
        {items.map(n=>{
          const active=tab===n.id;
          return (
            <button key={n.id} className="ni" onClick={()=>setTab(n.id)} style={{display:"flex",alignItems:"center",gap:12,padding:"11px 14px",borderRadius:10,border:"none",cursor:"pointer",textAlign:"left",background:active?"rgba(14,165,233,0.14)":"transparent",color:active?T.accent:T.sub,fontFamily:"Syne,sans-serif",fontWeight:active?700:500,fontSize:13,letterSpacing:"0.03em",borderLeft:active?`3px solid ${T.accent}`:"3px solid transparent",transition:"all 0.15s"}}>
              <span style={{fontSize:16}}>{n.icon}</span>{n.label}
              {n.id==="Admin"&&<span style={{marginLeft:"auto",background:T.amber+"33",color:T.amber,fontSize:9,padding:"1px 7px",borderRadius:10,fontWeight:700,letterSpacing:"0.06em"}}>ADMIN</span>}
            </button>
          );
        })}
      </nav>
      <div style={{padding:"14px 10px",borderTop:`1px solid ${T.border}`}}>
        <div style={{background:T.s2,borderRadius:10,padding:"12px 14px",border:`1px solid ${T.border}`,marginBottom:10}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:32,height:32,borderRadius:"50%",background:`linear-gradient(135deg,${T.accentD},${T.teal})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700,color:"#fff",fontFamily:"Syne,sans-serif"}}>{user?.name?.[0]}</div>
            <div>
              <div style={{fontSize:12,fontWeight:600,color:T.text,fontFamily:"Syne,sans-serif"}}>{user?.name}</div>
              <div style={{fontSize:10,color:T.dim}}>{user?.email}</div>
            </div>
          </div>
          <div style={{marginTop:8}}><Badge s={user?.role}/></div>
        </div>
        <Btn ghost color={T.red} sm onClick={onLogout} style={{width:"100%",textAlign:"center"}}>⏻ Sign Out</Btn>
      </div>
    </aside>
  );
};

// ── LOGIN ──
const LoginScreen = ({onLogin}) => {
  const [form,setForm]=useState({username:"",password:""});
  const [reg,setReg]=useState({username:"",password:"",name:"",email:"",role:"viewer"});
  const [mode,setMode]=useState("login");
  const [err,setErr]=useState("");
  const [msg,setMsg]=useState("");
  function doLogin(){ const u=USERS_DB.find(u=>u.username===form.username&&u.password===form.password); if(!u){setErr("Invalid credentials.");return;} if(!u.approved){setErr("Account pending admin approval.");return;} onLogin(u); }
  function doReg(){ if(!reg.username||!reg.password||!reg.name){setErr("All fields required.");return;} setMsg("✓ Request submitted. Amina K will review and approve."); setErr(""); }
  return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:`radial-gradient(ellipse at 20% 50%,#061830,${T.bg} 65%)`,position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",inset:0,opacity:0.025,backgroundImage:`repeating-linear-gradient(0deg,transparent,transparent 39px,${T.accent} 39px,${T.accent} 40px),repeating-linear-gradient(90deg,transparent,transparent 39px,${T.accent} 39px,${T.accent} 40px)`}}/>
      <div style={{position:"absolute",top:"20%",right:"15%",width:400,height:400,borderRadius:"50%",background:`radial-gradient(circle,${T.accent}08,transparent 70%)`,pointerEvents:"none"}}/>
      <div className="fu" style={{width:420,position:"relative",zIndex:1}}>
        <div style={{textAlign:"center",marginBottom:28}}>
          <div style={{width:64,height:64,borderRadius:16,margin:"0 auto 14px",background:`linear-gradient(135deg,#1d4ed8,${T.accent})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:30,boxShadow:`0 8px 32px ${T.accent}50`}}>🚢</div>
          <div style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:28,color:T.text,letterSpacing:"0.01em"}}>GTL Portal</div>
          <div style={{fontSize:11,color:T.dim,letterSpacing:"0.14em",textTransform:"uppercase",marginTop:6}}>Guinea Transport & Logistics</div>
        </div>
        <div style={{background:T.s1,border:`1px solid ${T.border}`,borderRadius:18,padding:"32px 36px",boxShadow:`0 32px 80px rgba(0,0,0,0.7)`}}>
          {mode==="login"?(<>
            <div style={{fontSize:16,fontFamily:"Syne,sans-serif",fontWeight:700,color:T.text,marginBottom:20}}>Welcome back</div>
            <div style={{display:"flex",flexDirection:"column",gap:14,marginBottom:18}}>
              <Inp label="Username" value={form.username} onChange={e=>setForm(p=>({...p,username:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&doLogin()} placeholder="Enter username"/>
              <Inp label="Password" type="password" value={form.password} onChange={e=>setForm(p=>({...p,password:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&doLogin()} placeholder="••••••••"/>
            </div>
            {err&&<div style={{color:T.red,fontSize:11,marginBottom:14,padding:"8px 12px",background:T.redBg,borderRadius:8,border:`1px solid ${T.red}33`}}>{err}</div>}
            <Btn onClick={doLogin} style={{width:"100%",padding:12,fontSize:13}}>Sign In →</Btn>
            <div style={{textAlign:"center",marginTop:14,fontSize:11,color:T.dim}}>No account? <span style={{color:T.accent,cursor:"pointer"}} onClick={()=>{setMode("register");setErr("")}}>Request access</span></div>
            <div style={{marginTop:18,padding:"12px 14px",background:T.bg,borderRadius:10,border:`1px solid ${T.border}`}}>
              <div style={{fontSize:10,color:T.accent,fontWeight:700,letterSpacing:"0.08em",marginBottom:6,textTransform:"uppercase"}}>Demo Credentials</div>
              <div style={{fontSize:11,color:T.sub,display:"grid",gridTemplateColumns:"1fr 1fr",gap:4,rowGap:6}}>
                <span>admin / gtl2026</span><span style={{color:T.dim}}>Full admin</span>
                <span>ops1 / ops2026</span><span style={{color:T.dim}}>Operator</span>
                <span>agent2 / view123</span><span style={{color:T.dim}}>Viewer</span>
              </div>
            </div>
          </>):(<>
            <div style={{fontSize:16,fontFamily:"Syne,sans-serif",fontWeight:700,color:T.text,marginBottom:6}}>Request Access</div>
            <div style={{fontSize:11,color:T.dim,marginBottom:18}}>Your request will be sent to <span style={{color:T.accent}}>aminak@gtlservicesintl.com</span> for approval.</div>
            <div style={{display:"flex",flexDirection:"column",gap:12,marginBottom:16}}>
              {[["Full Name","name","text"],["Email","email","email"],["Username","username","text"],["Password","password","password"]].map(([l,k,t])=>(
                <Inp key={k} label={l} type={t} value={reg[k]} onChange={e=>setReg(p=>({...p,[k]:e.target.value}))}/>
              ))}
              <Sel label="Role Requested" value={reg.role} onChange={e=>setReg(p=>({...p,role:e.target.value}))}>
                <option value="viewer">Viewer — read only</option>
                <option value="operator">Operator — add & edit</option>
              </Sel>
            </div>
            {err&&<div style={{color:T.red,fontSize:11,marginBottom:12,padding:"8px 12px",background:T.redBg,borderRadius:8}}>{err}</div>}
            {msg&&<div style={{color:T.green,fontSize:11,marginBottom:12,padding:"8px 12px",background:T.greenBg,borderRadius:8}}>{msg}</div>}
            <Btn color={T.green} onClick={doReg} style={{width:"100%",padding:12,fontSize:13,marginBottom:12}}>Submit Request →</Btn>
            <div style={{textAlign:"center",fontSize:11,color:T.dim}}><span style={{color:T.accent,cursor:"pointer"}} onClick={()=>{setMode("login");setErr("");setMsg("")}}>← Back to login</span></div>
          </>)}
        </div>
      </div>
    </div>
  );
};

// ── DASHBOARD ──
const DashboardPage = ({vessels,pdaList,txList,setTab}) => {
  const tRcv  = txList.filter(t=>t.type==="deposit").reduce((s,t)=>s+t.amount,0);
  const tPaid = txList.filter(t=>t.type==="withdrawal").reduce((s,t)=>s+t.amount,0);
  const pRcv  = pdaList.reduce((s,p)=>s+(p.amountReceived||0),0);
  const pPaid = pdaList.reduce((s,p)=>s+(p.amountPaid||0),0);
  const cats  = useMemo(()=>{ const m={}; txList.filter(t=>t.type==="withdrawal").forEach(t=>{ m[t.category]=(m[t.category]||0)+t.amount; }); return Object.entries(m).sort((a,b)=>b[1]-a[1]); },[txList]);
  const maxC  = cats[0]?.[1]||1;
  return (<>
    <div style={{marginBottom:28}}>
      <div style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:26,color:T.text,letterSpacing:"0.01em",marginBottom:4}}>Operations Dashboard</div>
      <div style={{fontSize:11,color:T.dim,letterSpacing:"0.08em",textTransform:"uppercase"}}>{new Date().toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"})}</div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(175px,1fr))",gap:14,marginBottom:24}}>
      <KCard label="Active Vessels" value={vessels.filter(v=>v.status==="active").length} icon="🚢" color={T.green} sub={`${vessels.filter(v=>v.status==="inquiry").length} inquiries open`} delay={0} onClick={()=>setTab("Vessels")}/>
      <KCard label="PDA Received" value={fmt$(pRcv)} icon="📥" color={T.teal} sub="Total advances in" delay={50}/>
      <KCard label="PDA Paid Out" value={fmt$(pPaid)} icon="📤" color={T.red} sub="Port & vendor payments" delay={100}/>
      <KCard label="Deposits" value={fmt$(tRcv)} icon="💰" color={T.accent} sub={`${txList.filter(t=>t.type==="deposit").length} records`} delay={150} onClick={()=>setTab("Transactions")}/>
      <KCard label="Withdrawals" value={fmt$(tPaid)} icon="🔻" color={T.red} sub={`${txList.filter(t=>t.type==="withdrawal").length} records`} delay={200} onClick={()=>setTab("Transactions")}/>
      <KCard label="Pending PDA/FDA" value={pdaList.filter(p=>p.status==="Pending").length} icon="⏳" color={T.amber} sub="Awaiting settlement" delay={250} onClick={()=>setTab("PDA / FDA")}/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18,marginBottom:20}}>
      <Sec title="Active Vessels" delay={100} action={<Btn ghost sm onClick={()=>setTab("Vessels")}>View All →</Btn>}>
        {vessels.filter(v=>v.status==="active").map((v,i)=>(
          <div key={v.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0",borderBottom:`1px solid ${T.s3}`}}>
            <div style={{display:"flex",gap:12,alignItems:"center"}}>
              <div style={{width:36,height:36,borderRadius:8,background:T.s3,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>🚢</div>
              <div>
                <div style={{fontSize:13,fontWeight:600,color:T.accent,fontFamily:"Syne,sans-serif"}}>{v.name}</div>
                <div style={{fontSize:11,color:T.dim}}>{v.port} · {v.cargo}</div>
              </div>
            </div>
            <div style={{textAlign:"right"}}><Badge s={v.status}/><div style={{fontSize:10,color:T.dim,marginTop:4}}>ETA {v.eta}</div></div>
          </div>
        ))}
      </Sec>
      <Sec title="PDA / FDA Status" delay={150} action={<Btn ghost sm onClick={()=>setTab("PDA / FDA")}>View All →</Btn>}>
        {pdaList.map(p=>(
          <div key={p.id} style={{padding:"12px 0",borderBottom:`1px solid ${T.s3}`}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
              <div><div style={{fontSize:13,fontWeight:600,color:T.text,fontFamily:"Syne,sans-serif"}}>{p.vessel}</div><div style={{fontSize:10,color:T.dim}}>{p.port} · {p.voyage} · {p.dateSent}</div></div>
              <div style={{display:"flex",gap:5}}><Badge s={p.type}/><Badge s={p.status}/></div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
              {[["Est.",p.estimatedAmount,T.sub],["Rcv.",p.amountReceived,T.teal],["Paid",p.amountPaid,T.red]].map(([l,v,c])=>(
                <div key={l} style={{background:T.s3,borderRadius:6,padding:"6px 8px"}}><div style={{fontSize:9,color:T.dim,textTransform:"uppercase",letterSpacing:"0.08em"}}>{l}</div><div style={{fontSize:12,fontWeight:700,color:c}}>{fmt$(v)}</div></div>
              ))}
            </div>
          </div>
        ))}
      </Sec>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1.7fr",gap:18}}>
      <Sec title="Spending by Category" delay={200}>
        {cats.map(([cat,amt])=>(
          <div key={cat} style={{marginBottom:12}}>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:T.sub,marginBottom:4}}><span>{cat}</span><span style={{color:T.red,fontWeight:600}}>{fmt$(amt)}</span></div>
            <MiniBar value={amt} max={maxC} color={T.accent}/>
          </div>
        ))}
      </Sec>
      <Sec title="Recent Transactions" delay={250} action={<Btn ghost sm onClick={()=>setTab("Transactions")}>View All →</Btn>}>
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
            <thead><tr>{["Date","Description","Vessel","Type","Amount"].map(h=><TH key={h} h={h}/>)}</tr></thead>
            <tbody>
              {txList.slice(-6).reverse().map(t=>(
                <tr key={t.id} className="rh">
                  <TD style={{fontSize:11,color:T.dim,whiteSpace:"nowrap"}}>{t.date}</TD>
                  <TD>{t.description}</TD>
                  <TD style={{color:T.accent,fontSize:11,whiteSpace:"nowrap"}}>{t.vessel}</TD>
                  <TD><Badge s={t.type}/></TD>
                  <TD style={{fontWeight:700,color:t.type==="deposit"?T.teal:T.red,whiteSpace:"nowrap"}}>{t.type==="deposit"?"+":"-"}{fmt$(t.amount)}</TD>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Sec>
    </div>
  </>);
};

// ── VESSELS ──
const VesselsPage = ({vessels,setVessels,canEdit,isAdmin}) => {
  const [filter,setFilter]=useState("all");
  const [search,setSearch]=useState("");
  const [showForm,setShowForm]=useState(false);
  const [editId,setEditId]=useState(null);
  const blank={name:"",imo:"",type:"General Cargo",flag:"Guinea",owner:"",agent:"GTL",status:"inquiry",eta:"",etd:"",port:"Conakry",berth:"",cargo:"",grossTonnage:"",loa:"",notes:""};
  const [form,setForm]=useState(blank);
  const filtered=useMemo(()=>vessels.filter(v=>filter==="all"||v.status===filter).filter(v=>!search||v.name.toLowerCase().includes(search.toLowerCase())||v.imo.includes(search)||v.owner.toLowerCase().includes(search.toLowerCase())),[vessels,filter,search]);
  function save(){ if(!form.name)return; if(editId)setVessels(p=>p.map(v=>v.id===editId?{...form,id:editId}:v)); else setVessels(p=>[...p,{...form,id:Date.now()}]); setShowForm(false);setEditId(null);setForm(blank); }
  const cnts={active:vessels.filter(v=>v.status==="active").length,inquiry:vessels.filter(v=>v.status==="inquiry").length,past:vessels.filter(v=>v.status==="past").length};
  return (<>
    <div style={{marginBottom:24}}><div style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:26,color:T.text,marginBottom:4}}>Vessel Registry</div><div style={{fontSize:11,color:T.dim,letterSpacing:"0.08em",textTransform:"uppercase"}}>Active · Inquiries · Past Vessels · Guinea Ports</div></div>
    <div style={{display:"flex",gap:10,marginBottom:20,flexWrap:"wrap",alignItems:"center"}}>
      {[["all","All Vessels",vessels.length,T.accent],["active","Active",cnts.active,T.green],["inquiry","Inquiry",cnts.inquiry,T.amber],["past","Past",cnts.past,T.sub]].map(([val,label,count,color])=>(
        <button key={val} onClick={()=>setFilter(val)} style={{background:filter===val?color+"22":T.s2,border:`1px solid ${filter===val?color:T.border}`,color:filter===val?color:T.sub,padding:"8px 18px",borderRadius:24,cursor:"pointer",fontSize:12,fontFamily:"Syne,sans-serif",fontWeight:600,display:"flex",alignItems:"center",gap:8,transition:"all 0.15s"}}>
          {filter===val&&<Dot color={color}/>}{label}<span style={{background:filter===val?color+"33":T.s3,padding:"1px 8px",borderRadius:10,fontSize:11}}>{count}</span>
        </button>
      ))}
      <div style={{marginLeft:"auto",display:"flex",gap:10}}>
        <input style={{background:T.s2,border:`1px solid ${T.border}`,color:T.text,padding:"8px 14px",borderRadius:8,fontSize:12,outline:"none",width:220}} placeholder="Search name, IMO, owner…" value={search} onChange={e=>setSearch(e.target.value)}/>
        {canEdit&&<Btn onClick={()=>{setShowForm(v=>!v);setEditId(null);setForm(blank);}}>+ Add Vessel</Btn>}
      </div>
    </div>
    {showForm&&(
      <Sec title={editId?"Edit Vessel":"New Vessel"} style={{border:`1px solid ${T.accent}44`,marginBottom:20}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:14,marginBottom:16}}>
          <Inp label="Vessel Name" value={form.name} onChange={e=>setForm(p=>({...p,name:e.target.value}))}/>
          <Inp label="IMO Number" value={form.imo} onChange={e=>setForm(p=>({...p,imo:e.target.value}))}/>
          <Sel label="Type" value={form.type} onChange={e=>setForm(p=>({...p,type:e.target.value}))}>{VTYPES.map(t=><option key={t}>{t}</option>)}</Sel>
          <Sel label="Flag" value={form.flag} onChange={e=>setForm(p=>({...p,flag:e.target.value}))}>{FLAGS.map(f=><option key={f}>{f}</option>)}</Sel>
          <Inp label="Owner / Company" value={form.owner} onChange={e=>setForm(p=>({...p,owner:e.target.value}))}/>
          <Inp label="Agent" value={form.agent} onChange={e=>setForm(p=>({...p,agent:e.target.value}))}/>
          <Sel label="Status" value={form.status} onChange={e=>setForm(p=>({...p,status:e.target.value}))}><option value="inquiry">Inquiry</option><option value="active">Active</option><option value="past">Past</option></Sel>
          <Sel label="Port" value={form.port} onChange={e=>setForm(p=>({...p,port:e.target.value}))}>{PORTS_GN.map(p=><option key={p}>{p}</option>)}</Sel>
          <Inp label="Berth" value={form.berth} onChange={e=>setForm(p=>({...p,berth:e.target.value}))}/>
          <Inp label="Cargo" value={form.cargo} onChange={e=>setForm(p=>({...p,cargo:e.target.value}))}/>
          <Inp label="Gross Tonnage" value={form.grossTonnage} onChange={e=>setForm(p=>({...p,grossTonnage:e.target.value}))}/>
          <Inp label="LOA" value={form.loa} onChange={e=>setForm(p=>({...p,loa:e.target.value}))} placeholder="e.g. 152m"/>
          <Inp label="ETA" type="date" value={form.eta} onChange={e=>setForm(p=>({...p,eta:e.target.value}))}/>
          <Inp label="ETD" type="date" value={form.etd} onChange={e=>setForm(p=>({...p,etd:e.target.value}))}/>
          <Inp label="Notes" full value={form.notes} onChange={e=>setForm(p=>({...p,notes:e.target.value}))}/>
        </div>
        <div style={{display:"flex",gap:10}}><Btn color={T.green} onClick={save}>Save Vessel</Btn><Btn ghost onClick={()=>{setShowForm(false);setEditId(null);}}>Cancel</Btn></div>
      </Sec>
    )}
    <Sec title={`${filtered.length} Vessel${filtered.length!==1?"s":""}`}>
      <div style={{overflowX:"auto"}}>
        <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
          <thead><tr>{["","Vessel","IMO","Type","Flag","Owner","Port","Berth","Cargo","GT","ETA","ETD","Status",""].map(h=><TH key={h} h={h}/>)}</tr></thead>
          <tbody>
            {filtered.map(v=>(
              <tr key={v.id} className="rh">
                <TD><div style={{width:32,height:32,borderRadius:8,background:T.s3,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>🚢</div></TD>
                <TD style={{fontWeight:700,color:T.accent,whiteSpace:"nowrap",fontFamily:"Syne,sans-serif"}}>{v.name}</TD>
                <TD style={{color:T.dim,fontSize:11}}>{v.imo}</TD>
                <TD style={{fontSize:11}}>{v.type}</TD>
                <TD style={{fontSize:11}}>{v.flag}</TD>
                <TD>{v.owner}</TD>
                <TD>{v.port}</TD>
                <TD style={{color:T.dim,fontSize:11}}>{v.berth||"—"}</TD>
                <TD>{v.cargo}</TD>
                <TD style={{color:T.dim,fontSize:11}}>{v.grossTonnage||"—"}</TD>
                <TD style={{fontSize:11,whiteSpace:"nowrap"}}>{v.eta||"—"}</TD>
                <TD style={{fontSize:11,whiteSpace:"nowrap"}}>{v.etd||"—"}</TD>
                <TD><Badge s={v.status}/></TD>
                <TD>{canEdit&&<div style={{display:"flex",gap:6}}><Btn ghost sm color={T.accent} onClick={()=>{setEditId(v.id);setForm(v);setShowForm(true);}}>✎</Btn>{isAdmin&&<Btn ghost sm color={T.red} onClick={()=>setVessels(p=>p.filter(x=>x.id!==v.id))}>✕</Btn>}</div>}</TD>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Sec>
  </>);
};

// ── PDA/FDA ──
const PdaPage = ({pdaList,setPdaList,vessels,canEdit,isAdmin}) => {
  const [tf,setTf]=useState("all");
  const [sf,setSf]=useState("all");
  const [showForm,setShowForm]=useState(false);
  const [editId,setEditId]=useState(null);
  const blank={vessel:vessels[0]?.name||"",voyage:"",port:"Conakry",type:"PDA",dateSent:todayStr(),estimatedAmount:"",amountReceived:"",amountPaid:"",paidTo:"",receivedFrom:"",status:"Pending",notes:""};
  const [form,setForm]=useState(blank);
  const filtered=useMemo(()=>pdaList.filter(p=>tf==="all"||p.type===tf).filter(p=>sf==="all"||p.status===sf),[pdaList,tf,sf]);
  function save(){ const e={...form,id:editId||Date.now(),estimatedAmount:parseFloat(form.estimatedAmount)||0,amountReceived:parseFloat(form.amountReceived)||0,amountPaid:parseFloat(form.amountPaid)||0}; if(editId)setPdaList(p=>p.map(x=>x.id===editId?e:x)); else setPdaList(p=>[...p,e]); setForm(blank);setShowForm(false);setEditId(null); }
  const tE=pdaList.reduce((s,p)=>s+(p.estimatedAmount||0),0);
  const tR=pdaList.reduce((s,p)=>s+(p.amountReceived||0),0);
  const tP=pdaList.reduce((s,p)=>s+(p.amountPaid||0),0);
  return (<>
    <div style={{marginBottom:24}}><div style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:26,color:T.text,marginBottom:4}}>PDA / FDA Tracker</div><div style={{fontSize:11,color:T.dim,letterSpacing:"0.08em",textTransform:"uppercase"}}>Preliminary & Final Disbursement Accounts · Per Vessel Voyage</div></div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(175px,1fr))",gap:14,marginBottom:24}}>
      <KCard label="Total Estimated" value={fmt$(tE)} color={T.sub} delay={0}/>
      <KCard label="Total Received" value={fmt$(tR)} color={T.teal} delay={50} sub="From ship owners"/>
      <KCard label="Total Paid Out" value={fmt$(tP)} color={T.red} delay={100} sub="To port / vendors"/>
      <KCard label="Net Held" value={fmt$(tR-tP)} color={tR-tP>=0?T.green:T.red} delay={150} sub="Received minus paid"/>
      <KCard label="Pending" value={pdaList.filter(p=>p.status==="Pending").length} color={T.amber} delay={200}/>
      <KCard label="Settled / Paid" value={pdaList.filter(p=>p.status==="Settled"||p.status==="Paid").length} color={T.green} delay={250}/>
    </div>
    <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap"}}>
      <select style={{background:T.s2,border:`1px solid ${T.border}`,color:T.text,padding:"8px 14px",borderRadius:8,fontSize:12}} value={tf} onChange={e=>setTf(e.target.value)}><option value="all">PDA & FDA</option><option value="PDA">PDA Only</option><option value="FDA">FDA Only</option></select>
      <select style={{background:T.s2,border:`1px solid ${T.border}`,color:T.text,padding:"8px 14px",borderRadius:8,fontSize:12}} value={sf} onChange={e=>setSf(e.target.value)}><option value="all">All Statuses</option>{["Pending","Paid","Settled","Overdue"].map(s=><option key={s}>{s}</option>)}</select>
      {canEdit&&<Btn color="#7c3aed" onClick={()=>{setShowForm(v=>!v);setEditId(null);setForm(blank);}}>+ Add PDA / FDA</Btn>}
    </div>
    {showForm&&(
      <Sec title={editId?"Edit Entry":"New PDA / FDA Entry"} style={{border:"1px solid #7c3aed44",marginBottom:20}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:14,marginBottom:16}}>
          <Sel label="Vessel" value={form.vessel} onChange={e=>setForm(p=>({...p,vessel:e.target.value}))}>{vessels.map(v=><option key={v.id}>{v.name}</option>)}</Sel>
          <Inp label="Voyage #" value={form.voyage} onChange={e=>setForm(p=>({...p,voyage:e.target.value}))}/>
          <Sel label="Port" value={form.port} onChange={e=>setForm(p=>({...p,port:e.target.value}))}>{PORTS_GN.map(pt=><option key={pt}>{pt}</option>)}</Sel>
          <Sel label="Type" value={form.type} onChange={e=>setForm(p=>({...p,type:e.target.value}))}><option value="PDA">PDA – Preliminary</option><option value="FDA">FDA – Final</option></Sel>
          <Inp label="Date Sent" type="date" value={form.dateSent} onChange={e=>setForm(p=>({...p,dateSent:e.target.value}))}/>
          <Inp label="Estimated Amount ($)" type="number" value={form.estimatedAmount} onChange={e=>setForm(p=>({...p,estimatedAmount:e.target.value}))}/>
          <Inp label="Amount Received ($)" type="number" value={form.amountReceived} onChange={e=>setForm(p=>({...p,amountReceived:e.target.value}))} placeholder="From owner"/>
          <Inp label="Received From" value={form.receivedFrom} onChange={e=>setForm(p=>({...p,receivedFrom:e.target.value}))} placeholder="e.g. Star Shipping Co"/>
          <Inp label="Amount Paid Out ($)" type="number" value={form.amountPaid} onChange={e=>setForm(p=>({...p,amountPaid:e.target.value}))} placeholder="To vendors / port"/>
          <Inp label="Paid To" value={form.paidTo} onChange={e=>setForm(p=>({...p,paidTo:e.target.value}))} placeholder="e.g. Port Authority"/>
          <Sel label="Status" value={form.status} onChange={e=>setForm(p=>({...p,status:e.target.value}))}>{["Pending","Paid","Settled","Overdue"].map(s=><option key={s}>{s}</option>)}</Sel>
          <Inp label="Notes" full value={form.notes} onChange={e=>setForm(p=>({...p,notes:e.target.value}))} placeholder="Adjustments, credit notes…"/>
        </div>
        <div style={{display:"flex",gap:10}}><Btn color="#7c3aed" onClick={save}>Save Entry</Btn><Btn ghost onClick={()=>{setShowForm(false);setEditId(null);}}>Cancel</Btn></div>
      </Sec>
    )}
    <Sec title={`${filtered.length} Record${filtered.length!==1?"s":""}`}>
      <div style={{overflowX:"auto"}}>
        <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
          <thead><tr>{["Date Sent","Vessel","Voyage","Port","Type","Status","Estimated","Received From","Amt Received","Paid To","Amt Paid","Difference","Notes",""].map(h=><TH key={h} h={h}/>)}</tr></thead>
          <tbody>
            {filtered.map(p=>{ const diff=(p.amountReceived||0)-(p.amountPaid||0); return (
              <tr key={p.id} className="rh">
                <TD style={{fontSize:11,whiteSpace:"nowrap",color:T.dim}}>{p.dateSent}</TD>
                <TD style={{fontWeight:700,color:T.accent,whiteSpace:"nowrap",fontFamily:"Syne,sans-serif"}}>{p.vessel}</TD>
                <TD style={{fontSize:11,color:T.dim}}>{p.voyage}</TD>
                <TD style={{fontSize:11}}>{p.port}</TD>
                <TD><Badge s={p.type}/></TD>
                <TD><Badge s={p.status}/></TD>
                <TD style={{color:T.sub}}>{fmt$(p.estimatedAmount)}</TD>
                <TD style={{fontSize:11,color:T.dim}}>{p.receivedFrom||"—"}</TD>
                <TD style={{fontWeight:700,color:T.teal}}>{fmtF(p.amountReceived)}</TD>
                <TD style={{fontSize:11,color:T.dim}}>{p.paidTo||"—"}</TD>
                <TD style={{fontWeight:700,color:T.red}}>{fmtF(p.amountPaid)}</TD>
                <TD style={{fontWeight:700,color:diff>=0?T.green:T.red}}>{fmtF(diff)}</TD>
                <TD style={{fontSize:11,color:T.dim,maxWidth:160}}>{p.notes||"—"}</TD>
                <TD>{canEdit&&<div style={{display:"flex",gap:6}}><Btn ghost sm color="#a78bfa" onClick={()=>{setEditId(p.id);setForm({...p,estimatedAmount:p.estimatedAmount||"",amountReceived:p.amountReceived||"",amountPaid:p.amountPaid||""});setShowForm(true);}}>✎</Btn>{isAdmin&&<Btn ghost sm color={T.red} onClick={()=>setPdaList(x=>x.filter(r=>r.id!==p.id))}>✕</Btn>}</div>}</TD>
              </tr>
            );})}
          </tbody>
        </table>
      </div>
    </Sec>
  </>);
};

// ── TRANSACTIONS ──
const TxPage = ({txList,setTxList,vessels,canEdit,isAdmin}) => {
  const [tf,setTf]=useState("all");
  const [cf,setCf]=useState("all");
  const [showForm,setShowForm]=useState(false);
  const blank={date:todayStr(),type:"withdrawal",amount:"",description:"",vessel:vessels[0]?.name||"",receivedFrom:"",paidTo:"",reference:"",category:"Port Dues",notes:""};
  const [form,setForm]=useState(blank);
  const filtered=useMemo(()=>txList.filter(t=>tf==="all"||t.type===tf).filter(t=>cf==="all"||t.category===cf).sort((a,b)=>b.date.localeCompare(a.date)),[txList,tf,cf]);
  const tR=txList.filter(t=>t.type==="deposit").reduce((s,t)=>s+t.amount,0);
  const tP=txList.filter(t=>t.type==="withdrawal").reduce((s,t)=>s+t.amount,0);
  function save(){ if(!form.amount||!form.description)return; setTxList(p=>[...p,{...form,id:Date.now(),amount:parseFloat(form.amount)}]); setForm(blank);setShowForm(false); }
  return (<>
    <div style={{marginBottom:24}}><div style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:26,color:T.text,marginBottom:4}}>Transaction Ledger</div><div style={{fontSize:11,color:T.dim,letterSpacing:"0.08em",textTransform:"uppercase"}}>All Deposits & Withdrawals · Guinea Transport & Logistics</div></div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(175px,1fr))",gap:14,marginBottom:24}}>
      <KCard label="Total Deposits" value={fmt$(tR)} color={T.teal} delay={0} sub={`${txList.filter(t=>t.type==="deposit").length} records`}/>
      <KCard label="Total Withdrawals" value={fmt$(tP)} color={T.red} delay={50} sub={`${txList.filter(t=>t.type==="withdrawal").length} records`}/>
      <KCard label="Total Records" value={txList.length} color={T.accent} delay={100}/>
    </div>
    <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap",alignItems:"center"}}>
      <select style={{background:T.s2,border:`1px solid ${T.border}`,color:T.text,padding:"8px 14px",borderRadius:8,fontSize:12}} value={tf} onChange={e=>setTf(e.target.value)}><option value="all">All Types</option><option value="deposit">Deposits</option><option value="withdrawal">Withdrawals</option></select>
      <select style={{background:T.s2,border:`1px solid ${T.border}`,color:T.text,padding:"8px 14px",borderRadius:8,fontSize:12}} value={cf} onChange={e=>setCf(e.target.value)}><option value="all">All Categories</option>{CATS.map(c=><option key={c}>{c}</option>)}</select>
      {canEdit&&<Btn color={T.green} onClick={()=>setShowForm(v=>!v)}>+ Add Transaction</Btn>}
      <div style={{marginLeft:"auto",fontSize:12,display:"flex",alignItems:"center",gap:16}}>
        <span style={{color:T.teal,fontWeight:700}}>Deposits: {fmt$(tR)}</span>
        <span style={{color:T.red,fontWeight:700}}>Withdrawals: {fmt$(tP)}</span>
      </div>
    </div>
    {showForm&&(
      <Sec title="New Transaction" style={{border:`1px solid ${T.teal}44`,marginBottom:20}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:14,marginBottom:16}}>
          <Inp label="Date" type="date" value={form.date} onChange={e=>setForm(p=>({...p,date:e.target.value}))}/>
          <Inp label="Description" value={form.description} onChange={e=>setForm(p=>({...p,description:e.target.value}))}/>
          <Inp label="Reference #" value={form.reference} onChange={e=>setForm(p=>({...p,reference:e.target.value}))}/>
          <Inp label="Amount (USD)" type="number" value={form.amount} onChange={e=>setForm(p=>({...p,amount:e.target.value}))} placeholder="0.00"/>
          <Sel label="Type" value={form.type} onChange={e=>setForm(p=>({...p,type:e.target.value}))}><option value="deposit">Deposit — Received</option><option value="withdrawal">Withdrawal — Paid Out</option></Sel>
          <Sel label="Category" value={form.category} onChange={e=>setForm(p=>({...p,category:e.target.value}))}>{CATS.map(c=><option key={c}>{c}</option>)}</Sel>
          <Sel label="Vessel" value={form.vessel} onChange={e=>setForm(p=>({...p,vessel:e.target.value}))}>{vessels.map(v=><option key={v.id}>{v.name}</option>)}</Sel>
          <Inp label="Received From" value={form.receivedFrom} onChange={e=>setForm(p=>({...p,receivedFrom:e.target.value}))} placeholder="Owner / company"/>
          <Inp label="Paid To" value={form.paidTo} onChange={e=>setForm(p=>({...p,paidTo:e.target.value}))} placeholder="Vendor / authority"/>
          <Inp label="Notes" full value={form.notes} onChange={e=>setForm(p=>({...p,notes:e.target.value}))} placeholder="Optional…"/>
        </div>
        <div style={{display:"flex",gap:10}}><Btn color={T.green} onClick={save}>Save Transaction</Btn><Btn ghost onClick={()=>setShowForm(false)}>Cancel</Btn></div>
      </Sec>
    )}
    <Sec title={`${filtered.length} Transaction${filtered.length!==1?"s":""}`}>
      <div style={{overflowX:"auto"}}>
        <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
          <thead><tr>{["Date","Ref","Description","Vessel","Received From","Paid To","Category","Type","Amount",""].map(h=><TH key={h} h={h}/>)}</tr></thead>
          <tbody>
            {filtered.map(t=>(
              <tr key={t.id} className="rh">
                <TD style={{fontSize:11,color:T.dim,whiteSpace:"nowrap"}}>{t.date}</TD>
                <TD style={{fontSize:11,color:T.dim}}>{t.reference||"—"}</TD>
                <TD><div style={{fontWeight:500}}>{t.description}</div>{t.notes&&<div style={{fontSize:10,color:T.dim,marginTop:2}}>{t.notes}</div>}</TD>
                <TD style={{color:T.accent,fontSize:12,whiteSpace:"nowrap"}}>{t.vessel}</TD>
                <TD style={{fontSize:11,color:T.dim}}>{t.receivedFrom||"—"}</TD>
                <TD style={{fontSize:11,color:T.dim}}>{t.paidTo||"—"}</TD>
                <TD style={{fontSize:11}}>{t.category}</TD>
                <TD><Badge s={t.type}/></TD>
                <TD style={{fontWeight:700,color:t.type==="deposit"?T.teal:T.red,whiteSpace:"nowrap",fontFamily:"Syne,sans-serif"}}>{t.type==="deposit"?"+":"-"}{fmtF(t.amount)}</TD>
                <TD>{isAdmin&&<Btn ghost sm color={T.red} onClick={()=>setTxList(p=>p.filter(x=>x.id!==t.id))}>✕</Btn>}</TD>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Sec>
  </>);
};

// ── ADMIN ──
const AdminPage = ({pending,setPending}) => (
  <>
    <div style={{marginBottom:24}}><div style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:26,color:T.text,marginBottom:4}}>Admin Panel</div><div style={{fontSize:11,color:T.dim,letterSpacing:"0.08em",textTransform:"uppercase"}}>User Management · aminak@gtlservicesintl.com</div></div>
    <Sec title={`Pending Requests (${pending.length})`} style={{border:`1px solid ${T.amber}33`}}>
      {pending.length===0
        ?<div style={{textAlign:"center",padding:"24px",color:T.dim,fontSize:13}}>✓ No pending requests</div>
        :pending.map(u=>(
          <div key={u.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 0",borderBottom:`1px solid ${T.s3}`}}>
            <div style={{display:"flex",alignItems:"center",gap:14}}>
              <div style={{width:42,height:42,borderRadius:10,background:`linear-gradient(135deg,${T.violet},${T.blue})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:700,color:"#fff",fontFamily:"Syne,sans-serif"}}>{u.name[0]}</div>
              <div>
                <div style={{fontSize:13,fontWeight:700,color:T.text,fontFamily:"Syne,sans-serif"}}>{u.name} <span style={{color:T.dim,fontWeight:400}}>@{u.username}</span></div>
                <div style={{fontSize:11,color:T.dim,marginTop:2}}>{u.email} · Role: {u.role} · Submitted: {u.requestDate}</div>
              </div>
            </div>
            <div style={{display:"flex",gap:8}}>
              <Btn color={T.green} onClick={()=>{ USERS_DB.push({...u,approved:true}); setPending(p=>p.filter(x=>x.id!==u.id)); }}>✓ Approve</Btn>
              <Btn ghost color={T.red} onClick={()=>setPending(p=>p.filter(x=>x.id!==u.id))}>✕ Reject</Btn>
            </div>
          </div>
        ))
      }
    </Sec>
    <Sec title="Active Users">
      <div style={{overflowX:"auto"}}>
        <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
          <thead><tr>{["","Name","Username","Email","Role","Status"].map(h=><TH key={h} h={h}/>)}</tr></thead>
          <tbody>
            {USERS_DB.map(u=>(
              <tr key={u.id} className="rh">
                <TD><div style={{width:36,height:36,borderRadius:8,background:`linear-gradient(135deg,${T.accentD},${T.teal})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,fontWeight:700,color:"#fff",fontFamily:"Syne,sans-serif"}}>{u.name[0]}</div></TD>
                <TD style={{fontWeight:600,fontFamily:"Syne,sans-serif"}}>{u.name}</TD>
                <TD style={{color:T.accent}}>@{u.username}</TD>
                <TD style={{fontSize:11,color:T.dim}}>{u.email}</TD>
                <TD><Badge s={u.role}/></TD>
                <TD><div style={{display:"flex",alignItems:"center"}}><Dot color={T.green}/><span style={{fontSize:11,color:T.green}}>Active</span></div></TD>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Sec>
    <Sec title="Access Level Guide">
      {[["admin",T.violet,"Full access — add, edit, delete everything. Manage users and approve access requests."],["operator",T.accent,"Can add & edit vessels, PDA/FDA entries, and transactions. Cannot delete or manage users."],["viewer",T.sub,"Read-only access — can view all data across all tabs but cannot modify anything."]].map(([role,color,desc])=>(
        <div key={role} style={{display:"flex",gap:16,padding:"14px 0",borderBottom:`1px solid ${T.s3}`,alignItems:"center"}}><Badge s={role}/><div style={{fontSize:12,color:T.sub}}>{desc}</div></div>
      ))}
    </Sec>
  </>
);

// ── ROOT ──
export default function App() {
  FontInjector();
  GlobalStyles();
  const [user,setUser]=useState(null);
  const [tab,setTab]=useState("Dashboard");
  const [vessels,setVessels]=useState(VESSELS_INIT);
  const [pdaList,setPdaList]=useState(PDA_INIT);
  const [txList,setTxList]=useState(TX_INIT);
  const [pending,setPending]=useState(PENDING_INIT);
  const isAdmin=user?.role==="admin";
  const canEdit=user?.role!=="viewer";
  if(!user) return <LoginScreen onLogin={setUser}/>;
  return (
    <div style={{display:"flex",minHeight:"100vh",background:T.bg}}>
      <Sidebar tab={tab} setTab={setTab} user={user} onLogout={()=>setUser(null)}/>
      <main style={{marginLeft:T.sideW,flex:1,padding:"32px 36px",minHeight:"100vh",overflowX:"hidden"}}>
        {tab==="Dashboard"    && <DashboardPage vessels={vessels} pdaList={pdaList} txList={txList} setTab={setTab}/>}
        {tab==="Vessels"      && <VesselsPage vessels={vessels} setVessels={setVessels} canEdit={canEdit} isAdmin={isAdmin}/>}
        {tab==="PDA / FDA"    && <PdaPage pdaList={pdaList} setPdaList={setPdaList} vessels={vessels} canEdit={canEdit} isAdmin={isAdmin}/>}
        {tab==="Transactions" && <TxPage txList={txList} setTxList={setTxList} vessels={vessels} canEdit={canEdit} isAdmin={isAdmin}/>}
        {tab==="Admin"&&isAdmin&& <AdminPage pending={pending} setPending={setPending}/>}
      </main>
    </div>
  );
}
