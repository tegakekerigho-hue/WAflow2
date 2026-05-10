import { useState, useEffect, useRef } from "react";

// ─── THEME ─────────────────────────────────────────────────────────────────────
const G = { green:"#25D366", dark:"#128C7E", mid:"#075E54", light:"#DCF8C6", gray:"#667781", grayLight:"#E9EDEF", red:"#FF3B30", gold:"#F5A623", blue:"#007AFF" };

// ─── SAMPLE DATA ───────────────────────────────────────────────────────────────
const CUSTOMERS = [
  { id:1, name:"Adaeze Okonkwo", phone:"08012345678", status:"hot", note:"Interested in 3 wigs", reminder:"2026-05-12", paid:false },
  { id:2, name:"Tunde Balogun", phone:"08098765432", status:"pending", note:"Owes ₦15,000 for shoes", reminder:"2026-05-11", paid:false },
  { id:3, name:"Ngozi Eze", phone:"07034567890", status:"new", note:"Wants bulk food order", reminder:"2026-05-14", paid:true },
  { id:4, name:"Emeka Obi", phone:"09087654321", status:"hot", note:"Ready to buy electronics", reminder:"2026-05-13", paid:false },
];

const TEMPLATES = [
  { id:1, title:"Welcome Reply", text:"Hello! 👋 Welcome to our store! How can I help you today? We have amazing deals just for you! 🛍️" },
  { id:2, title:"Price Inquiry", text:"Hi! Thanks for asking 😊 Our prices are very affordable. Tell me what you need and I'll give you the best deal!" },
  { id:3, title:"Payment Reminder", text:"Hello dear customer! 💛 Just a gentle reminder about your pending payment. We'd love to complete your order!" },
  { id:4, title:"Order Confirmed", text:"🎉 Great news! Your order is confirmed! We'll deliver within 24-48 hours. Thank you for choosing us! ❤️" },
];

// ─── SVG ICONS ─────────────────────────────────────────────────────────────────
const Ic = ({ n, s=22, c="currentColor" }) => {
  const map = {
    home: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z",
    reply: "M10 9V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11z",
    bell: "M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z",
    user: "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z",
    copy: "M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z",
    refresh: "M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z",
    add: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z",
    send: "M2.01 21L23 12 2.01 3 2 10l15 2-15 2z",
    check: "M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z",
    sun: "M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.79 1.42-1.41zM4 10.5H1v2h3v-2zm9-9.95h-2V3.5h2V.55zm7.45 3.91l-1.41-1.41-1.79 1.79 1.41 1.41 1.79-1.79zm-3.21 13.7l1.79 1.8 1.41-1.41-1.8-1.79-1.4 1.4zM20 10.5v2h3v-2h-3zm-8-5c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm-1 16.95h2V19.5h-2v2.95zm-7.45-3.91l1.41 1.41 1.79-1.8-1.41-1.41-1.79 1.8z",
    moon: "M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-2.98 0-5.4-2.42-5.4-5.4 0-1.81.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z",
    logout: "M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z",
    close: "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
    arrow: "M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z",
    star: "M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z",
    phone: "M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z",
    cal: "M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z",
    chat: "M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z",
    settings: "M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z",
    caption: "M21 3H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-9 8H3V9h9v2zm9 4H3v-2h18v2zm0-4h-7V9h7v2z",
  };
  return <svg width={s} height={s} viewBox="0 0 24 24" fill={c}><path d={map[n]||""}/></svg>;
};

// ─── GLOBAL STYLES ─────────────────────────────────────────────────────────────
const GS = ({ dk }) => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;700;800&display=swap');
    *{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
    :root{
      --g:#25D366;--gd:#128C7E;--gm:#075E54;
      --bg:${dk?"#111B21":"#F0F2F5"};
      --card:${dk?"#1F2C34":"#FFFFFF"};
      --text:${dk?"#E9EDEF":"#111B21"};
      --sub:${dk?"#8696A0":"#667781"};
      --brd:${dk?"#2A3942":"#E9EDEF"};
      --inp:${dk?"#2A3942":"#F0F2F5"};
      --chatbg:${dk?"#0D1B22":"#E5DDD5"};
      --bubble:${dk?"#1F2C34":"#FFFFFF"};
    }
    body{font-family:'Plus Jakarta Sans',sans-serif;background:var(--bg);color:var(--text);transition:background .3s,color .3s}
    .root{width:100%;max-width:430px;min-height:100vh;margin:0 auto;position:relative;overflow-x:hidden;background:var(--bg)}
    .scr{width:100%;min-height:100vh;display:flex;flex-direction:column;animation:si .3s cubic-bezier(.4,0,.2,1)}
    @keyframes si{from{opacity:0;transform:translateX(24px)}to{opacity:1;transform:translateX(0)}}
    .su{animation:ssu .4s cubic-bezier(.4,0,.2,1)}
    @keyframes ssu{from{opacity:0;transform:translateY(32px)}to{opacity:1;transform:translateY(0)}}
    .fi{animation:fi .5s ease}
    @keyframes fi{from{opacity:0}to{opacity:1}}
    .btn{background:linear-gradient(135deg,#25D366,#128C7E);color:#fff;border:none;border-radius:14px;padding:16px 24px;font-size:16px;font-weight:700;font-family:'Plus Jakarta Sans',sans-serif;cursor:pointer;width:100%;transition:all .2s;box-shadow:0 4px 20px rgba(37,211,102,.3)}
    .btn:active{transform:scale(.97)}
    .btn2{background:transparent;color:var(--g);border:2px solid var(--g);border-radius:14px;padding:14px 24px;font-size:16px;font-weight:700;font-family:'Plus Jakarta Sans',sans-serif;cursor:pointer;width:100%;transition:all .2s}
    .card{background:var(--card);border-radius:20px;padding:18px;border:1px solid var(--brd);transition:all .2s}
    .inp{width:100%;background:var(--inp);border:1.5px solid var(--brd);border-radius:14px;padding:14px 16px;font-size:15px;font-family:'Plus Jakarta Sans',sans-serif;color:var(--text);outline:none;transition:border .2s}
    .inp:focus{border-color:var(--g);box-shadow:0 0 0 3px rgba(37,211,102,.12)}
    .tag{padding:3px 9px;border-radius:20px;font-size:11px;font-weight:800;letter-spacing:.5px}
    .hot{background:rgba(255,59,48,.12);color:#FF3B30}
    .pend{background:rgba(245,166,35,.12);color:#F5A623}
    .new{background:rgba(37,211,102,.12);color:#25D366}
    .paid{background:rgba(0,122,255,.12);color:#007AFF}
    .nav{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:430px;background:var(--card);border-top:1px solid var(--brd);display:flex;justify-content:space-around;padding:10px 0 24px;z-index:100;box-shadow:0 -4px 20px rgba(0,0,0,.07)}
    .ni{display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;padding:6px 12px;border-radius:12px;transition:all .2s}
    .ni span{font-size:10px;font-weight:700}
    .ni.a span{color:var(--g)} .ni.a svg{fill:var(--g)} .ni:not(.a) span{color:var(--sub)} .ni:not(.a) svg{fill:var(--sub)}
    .tog{width:48px;height:26px;background:var(--brd);border-radius:13px;cursor:pointer;position:relative;transition:background .3s;flex-shrink:0}
    .tog.on{background:var(--g)}
    .tog::after{content:'';position:absolute;width:20px;height:20px;background:#fff;border-radius:50%;top:3px;left:3px;transition:transform .3s;box-shadow:0 2px 6px rgba(0,0,0,.2)}
    .tog.on::after{transform:translateX(22px)}
    .ov{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:200;display:flex;align-items:flex-end;animation:fi .2s}
    .mo{background:var(--card);border-radius:24px 24px 0 0;padding:24px;width:100%;animation:ssu .3s cubic-bezier(.4,0,.2,1);max-height:85vh;overflow-y:auto}
    .spin{width:20px;height:20px;border:3px solid rgba(255,255,255,.25);border-top-color:#fff;border-radius:50%;animation:sp .7s linear infinite}
    @keyframes sp{to{transform:rotate(360deg)}}
    .dot-r{display:flex;gap:4px;padding:6px 8px}
    .dot{width:7px;height:7px;border-radius:50%;background:var(--sub);animation:db 1.2s infinite}
    .dot:nth-child(2){animation-delay:.2s}.dot:nth-child(3){animation-delay:.4s}
    @keyframes db{0%,80%,100%{transform:scale(.75);opacity:.5}40%{transform:scale(1.1);opacity:1}}
    .shim{background:linear-gradient(90deg,var(--brd) 25%,var(--inp) 50%,var(--brd) 75%);background-size:200% 100%;animation:sh 1.5s infinite;border-radius:10px}
    @keyframes sh{0%{background-position:200% 0}100%{background-position:-200% 0}}
    textarea{resize:none}
    select{appearance:none;-webkit-appearance:none}
    ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-thumb{background:var(--brd);border-radius:4px}
  `}</style>
);

// ─── SPLASH ────────────────────────────────────────────────────────────────────
function Splash({ done }) {
  useEffect(() => { const t = setTimeout(done, 2500); return () => clearTimeout(t); }, []);
  return (
    <div style={{ background:"linear-gradient(160deg,#075E54 0%,#128C7E 50%,#25D366 100%)", width:"100%", height:"100vh", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:24, position:"relative" }}>
      <style>{`
        @keyframes li{0%{transform:scale(.4) rotate(-12deg);opacity:0}60%{transform:scale(1.08) rotate(2deg)}100%{transform:scale(1) rotate(0);opacity:1}}
        @keyframes ti{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
        @keyframes rp{0%{transform:scale(1);opacity:.35}100%{transform:scale(2.8);opacity:0}}
      `}</style>
      <div style={{ position:"relative", display:"flex", alignItems:"center", justifyContent:"center" }}>
        <div style={{ position:"absolute", width:100, height:100, borderRadius:"50%", border:"2px solid rgba(255,255,255,.3)", animation:"rp 2s ease-out infinite" }} />
        <div style={{ width:88, height:88, background:"white", borderRadius:26, display:"flex", alignItems:"center", justifyContent:"center", animation:"li .9s cubic-bezier(.4,0,.2,1) both", boxShadow:"0 24px 64px rgba(0,0,0,.3)" }}>
          <span style={{ fontSize:46, lineHeight:1 }}>🌊</span>
        </div>
      </div>
      <div style={{ textAlign:"center", animation:"ti .6s .8s both" }}>
        <div style={{ color:"white", fontSize:38, fontWeight:800, fontFamily:"'Space Grotesk',sans-serif", letterSpacing:-1 }}>WAFlow</div>
        <div style={{ color:"rgba(255,255,255,.8)", fontSize:15, marginTop:8 }}>Close more sales on WhatsApp 🚀</div>
      </div>
      <div style={{ position:"absolute", bottom:56, display:"flex", gap:6 }}>
        {[1,0,0].map((a,i)=><div key={i} style={{ width:a?24:8, height:8, borderRadius:4, background:a?"white":"rgba(255,255,255,.4)", animation:`ti .3s ${.8+i*.1}s both` }}/>)}
      </div>
    </div>
  );
}

// ─── ONBOARDING ────────────────────────────────────────────────────────────────
const SLIDES = [
  { e:"🤖", t:"AI Replies While You Sleep", d:"Let AI handle customer messages automatically. Never miss a sale — even at 3AM." },
  { e:"✍️", t:"Generate Captions Instantly", d:"Create scroll-stopping product captions for Fashion, Food, Wigs & more in seconds." },
  { e:"🔔", t:"Never Forget Customers Again", d:"Track hot leads, pending payments, and follow-up reminders all in one place." },
];

function Onboarding({ onStart, onLogin }) {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(()=>setI(x=>(x+1)%3), 3400); return ()=>clearInterval(t); }, []);
  const s = SLIDES[i];
  return (
    <div className="scr" style={{ padding:"60px 28px 48px", justifyContent:"space-between", background:"var(--bg)" }}>
      <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:20 }}>
        <div key={i} className="su" style={{ textAlign:"center", padding:"32px 0" }}>
          <div style={{ fontSize:88, marginBottom:28, filter:"drop-shadow(0 8px 24px rgba(0,0,0,.12))" }}>{s.e}</div>
          <h2 style={{ fontSize:26, fontWeight:800, color:"var(--text)", lineHeight:1.2, marginBottom:14, fontFamily:"'Space Grotesk',sans-serif" }}>{s.t}</h2>
          <p style={{ fontSize:16, color:"var(--sub)", lineHeight:1.65, maxWidth:300, margin:"0 auto" }}>{s.d}</p>
        </div>
        <div style={{ display:"flex", gap:6 }}>
          {SLIDES.map((_,j)=><div key={j} onClick={()=>setI(j)} style={{ width:j===i?28:8, height:8, borderRadius:4, background:j===i?G.green:"var(--brd)", transition:"all .3s", cursor:"pointer" }}/>)}
        </div>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
        <button className="btn" onClick={onStart}>Get Started Free 🚀</button>
        <button className="btn2" onClick={onLogin}>I already have an account</button>
      </div>
    </div>
  );
}

// ─── AUTH ──────────────────────────────────────────────────────────────────────
function Auth({ mode: m0, onAuth }) {
  const [mode, setMode] = useState(m0||"signup");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [name, setName] = useState("");
  const [load, setLoad] = useState(false);
  const [err, setErr] = useState("");

  const go = async () => {
    if (!email||!pw||(mode==="signup"&&!name)){setErr("Please fill all fields");return;}
    setLoad(true); setErr("");
    await new Promise(r=>setTimeout(r,1300));
    setLoad(false);
    onAuth({ name:name||email.split("@")[0], email });
  };

  return (
    <div className="scr fi" style={{ padding:"56px 28px 40px", justifyContent:"center", background:"var(--bg)" }}>
      <div style={{ display:"flex", flexDirection:"column", gap:0 }}>
        <div style={{ marginBottom:32 }}>
          <div style={{ fontSize:44, marginBottom:10 }}>🌊</div>
          <h1 style={{ fontSize:28, fontWeight:800, color:"var(--text)", fontFamily:"'Space Grotesk',sans-serif" }}>{mode==="signup"?"Create account":"Welcome back"}</h1>
          <p style={{ color:"var(--sub)", marginTop:6, fontSize:15 }}>{mode==="signup"?"Start closing more sales today":"Log in to your WAFlow account"}</p>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:13 }}>
          {mode==="signup"&&<input className="inp" placeholder="Full Name" value={name} onChange={e=>setName(e.target.value)}/>}
          <input className="inp" placeholder="Email address" type="email" value={email} onChange={e=>setEmail(e.target.value)}/>
          <input className="inp" placeholder="Password" type="password" value={pw} onChange={e=>setPw(e.target.value)}/>
          {err&&<div style={{ color:G.red, fontSize:13, fontWeight:600, textAlign:"center" }}>{err}</div>}
          <button className="btn" onClick={go} style={{ marginTop:6, display:"flex", alignItems:"center", justifyContent:"center", gap:10 }}>
            {load?<div className="spin"/>:(mode==="signup"?"Create Account":"Log In")}
          </button>
          <div style={{ display:"flex", alignItems:"center", gap:10, margin:"2px 0" }}>
            <div style={{ flex:1, height:1, background:"var(--brd)" }}/><span style={{ color:"var(--sub)", fontSize:12 }}>or</span><div style={{ flex:1, height:1, background:"var(--brd)" }}/>
          </div>
          <button onClick={go} style={{ background:"var(--card)", border:"1.5px solid var(--brd)", borderRadius:14, padding:"14px", display:"flex", alignItems:"center", justifyContent:"center", gap:10, cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:700, fontSize:15, color:"var(--text)" }}>
            <span style={{ fontSize:18 }}>🇬</span> Continue with Google
          </button>
          <div style={{ textAlign:"center", marginTop:4 }}>
            <span style={{ color:"var(--sub)", fontSize:14 }}>{mode==="signup"?"Already have account? ":"No account? "}</span>
            <span onClick={()=>setMode(mode==="signup"?"login":"signup")} style={{ color:G.green, fontWeight:700, cursor:"pointer", fontSize:14 }}>{mode==="signup"?"Log In":"Sign Up"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── HOME ──────────────────────────────────────────────────────────────────────
function Home({ user, nav, customers }) {
  const stats = [
    { l:"Active Chats", v:"24", e:"💬", c:"#25D366" },
    { l:"Reminders", v:customers.filter(c=>!c.paid).length+"", e:"🔔", c:"#F5A623" },
    { l:"Captions Made", v:"87", e:"✍️", c:"#007AFF" },
    { l:"Replies Sent", v:"142", e:"🤖", c:"#8B5CF6" },
  ];
  return (
    <div className="scr fi" style={{ background:"var(--bg)", paddingBottom:100 }}>
      <div style={{ background:"linear-gradient(135deg,#075E54,#128C7E)", padding:"52px 20px 22px" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div>
            <p style={{ color:"rgba(255,255,255,.7)", fontSize:13, marginBottom:2 }}>Good afternoon 👋</p>
            <h1 style={{ color:"white", fontSize:22, fontWeight:800, fontFamily:"'Space Grotesk',sans-serif" }}>{user.name}</h1>
          </div>
          <div onClick={()=>nav("profile")} style={{ width:44, height:44, borderRadius:"50%", background:"rgba(255,255,255,.2)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", border:"2px solid rgba(255,255,255,.3)", fontSize:18, fontWeight:800, color:"white" }}>{user.name[0]}</div>
        </div>
        <div style={{ marginTop:16, background:"rgba(255,255,255,.14)", borderRadius:14, padding:"11px 16px", display:"flex", alignItems:"center", gap:10, backdropFilter:"blur(10px)" }}>
          <div style={{ width:10, height:10, borderRadius:"50%", background:"#25D366", boxShadow:"0 0 8px #25D366", flexShrink:0 }}/>
          <span style={{ color:"white", fontSize:13, fontWeight:500 }}>WAFlow AI is active and ready to help</span>
        </div>
      </div>

      <div style={{ padding:"18px 16px", display:"flex", flexDirection:"column", gap:18 }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
          {stats.map((s,i)=>(
            <div key={i} className="card su" style={{ animationDelay:`${i*.07}s`, padding:"16px" }}>
              <div style={{ fontSize:22, marginBottom:8 }}>{s.e}</div>
              <div style={{ fontSize:26, fontWeight:800, color:s.c, fontFamily:"'Space Grotesk',sans-serif" }}>{s.v}</div>
              <div style={{ fontSize:12, color:"var(--sub)", fontWeight:600, marginTop:2 }}>{s.l}</div>
            </div>
          ))}
        </div>

        <div>
          <h3 style={{ fontSize:15, fontWeight:700, marginBottom:10, color:"var(--text)" }}>Quick Actions</h3>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:9 }}>
            {[
              { l:"AI Replies", n:"reply", s:"replies", c:"#25D366", bg:"rgba(37,211,102,.1)" },
              { l:"Caption AI", n:"caption", s:"captions", c:"#007AFF", bg:"rgba(0,122,255,.1)" },
              { l:"Reminders", n:"bell", s:"reminders", c:"#F5A623", bg:"rgba(245,166,35,.1)" },
              { l:"Templates", n:"chat", s:"replies", c:"#8B5CF6", bg:"rgba(139,92,246,.1)" },
            ].map((a,i)=>(
              <div key={i} onClick={()=>nav(a.s)} className="card su" style={{ animationDelay:`${.25+i*.06}s`, padding:"14px", cursor:"pointer", display:"flex", alignItems:"center", gap:10 }}>
                <div style={{ width:38, height:38, borderRadius:11, background:a.bg, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  <Ic n={a.n} s={20} c={a.c}/>
                </div>
                <span style={{ fontSize:13, fontWeight:700, color:"var(--text)" }}>{a.l}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 }}>
            <h3 style={{ fontSize:15, fontWeight:700, color:"var(--text)" }}>🔥 Hot Leads</h3>
            <span onClick={()=>nav("reminders")} style={{ color:G.green, fontSize:13, fontWeight:700, cursor:"pointer" }}>See all</span>
          </div>
          {customers.filter(c=>c.status==="hot").map((c,i)=>(
            <div key={c.id} className="card su" style={{ animationDelay:`${.4+i*.07}s`, padding:"13px 15px", display:"flex", alignItems:"center", gap:12, marginBottom:8 }}>
              <div style={{ width:42, height:42, borderRadius:"50%", background:"linear-gradient(135deg,#25D366,#128C7E)", display:"flex", alignItems:"center", justifyContent:"center", color:"white", fontWeight:800, fontSize:16, flexShrink:0 }}>{c.name[0]}</div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontWeight:700, fontSize:14, color:"var(--text)", marginBottom:2 }}>{c.name}</div>
                <div style={{ fontSize:12, color:"var(--sub)", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{c.note}</div>
              </div>
              <span className="tag hot">HOT 🔥</span>
            </div>
          ))}
        </div>

        <div style={{ background:"linear-gradient(135deg,#075E54,#128C7E)", borderRadius:20, padding:"18px", display:"flex", alignItems:"center", gap:14 }}>
          <div style={{ fontSize:34 }}>👑</div>
          <div style={{ flex:1 }}>
            <div style={{ color:"white", fontWeight:800, fontSize:15, marginBottom:3 }}>Upgrade to Pro</div>
            <div style={{ color:"rgba(255,255,255,.75)", fontSize:12 }}>Unlimited AI replies + captions</div>
          </div>
          <button onClick={()=>nav("profile")} style={{ background:"white", color:G.dark, border:"none", borderRadius:10, padding:"10px 14px", fontWeight:800, fontSize:13, cursor:"pointer", whiteSpace:"nowrap" }}>₦3k/mo</button>
        </div>
      </div>
    </div>
  );
}

// ─── REPLIES ───────────────────────────────────────────────────────────────────
function Replies({ dk }) {
  const [msg, setMsg] = useState("");
  const [reply, setReply] = useState("");
  const [load, setLoad] = useState(false);
  const [copied, setCopied] = useState(false);
  const [auto, setAuto] = useState(true);
  const [hist, setHist] = useState([
    { r:"c", t:"Hello, do you still have the red bag in stock? How much?" },
    { r:"a", t:"Hi! Yes we still have it 😊 The red bag is ₦15,500. Beautiful and available for delivery today! Would you like to order?" },
  ]);
  const ref = useRef(null);

  const generate = async () => {
    if (!msg.trim()) return;
    const m = msg; setMsg(""); setLoad(true); setReply("");
    setHist(h=>[...h,{r:"c",t:m}]);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          model:"claude-sonnet-4-20250514",max_tokens:1000,
          system:"You are WAFlow, an AI sales assistant for African WhatsApp vendors. Generate a friendly, persuasive WhatsApp reply. Keep it concise (2-4 sentences), use emojis, warm Nigerian business tone.",
          messages:[{role:"user",content:m}]
        })
      });
      const d = await res.json();
      const r = d.content?.[0]?.text||"Hello! Thank you for reaching out 😊 How can I help you today?";
      setReply(r); setHist(h=>[...h,{r:"a",t:r}]);
    } catch {
      const r = "Hello! Thank you for your message 😊 We have amazing deals today! Tell me what you're looking for and I'll get you the best price!";
      setReply(r); setHist(h=>[...h,{r:"a",t:r}]);
    }
    setLoad(false);
    setTimeout(()=>ref.current?.scrollTo(0,9999),100);
  };

  const copy = t => { navigator.clipboard?.writeText(t); setCopied(true); setTimeout(()=>setCopied(false),2000); };

  return (
    <div className="scr fi" style={{ background:"var(--bg)", paddingBottom:100 }}>
      <div style={{ background:"linear-gradient(135deg,#075E54,#128C7E)", padding:"52px 20px 20px" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div>
            <h1 style={{ color:"white", fontSize:22, fontWeight:800, fontFamily:"'Space Grotesk',sans-serif" }}>AI Replies</h1>
            <p style={{ color:"rgba(255,255,255,.7)", fontSize:13, marginTop:2 }}>Smart responses for your customers</p>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <span style={{ color:"rgba(255,255,255,.8)", fontSize:12, fontWeight:600 }}>Auto</span>
            <div className={`tog ${auto?"on":""}`} onClick={()=>setAuto(!auto)}/>
          </div>
        </div>
      </div>

      <div style={{ padding:"14px 16px", display:"flex", flexDirection:"column", gap:14 }}>
        <div className="card" style={{ padding:0, overflow:"hidden" }}>
          <div style={{ padding:"11px 14px", borderBottom:"1px solid var(--brd)", display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:34, height:34, borderRadius:"50%", background:"linear-gradient(135deg,#25D366,#128C7E)", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <span style={{ fontSize:18 }}>💬</span>
            </div>
            <div>
              <div style={{ fontWeight:700, fontSize:14, color:"var(--text)" }}>Customer Chat</div>
              <div style={{ fontSize:11, color:G.green, fontWeight:600 }}>● Online</div>
            </div>
          </div>
          <div ref={ref} style={{ maxHeight:220, overflowY:"auto", padding:"10px 12px", display:"flex", flexDirection:"column", gap:8, background:"var(--chatbg)" }}>
            {hist.map((m,i)=>(
              <div key={i} style={{ display:"flex", justifyContent:m.r==="c"?"flex-start":"flex-end" }}>
                <div style={{ maxWidth:"80%", background:m.r==="c"?"var(--bubble)":"#DCF8C6", padding:"9px 13px", borderRadius:m.r==="c"?"18px 18px 18px 4px":"18px 18px 4px 18px", fontSize:13.5, lineHeight:1.5, color:m.r==="c"?"var(--text)":"#111" }}>{m.t}</div>
              </div>
            ))}
            {load&&<div style={{ display:"flex", justifyContent:"flex-end" }}><div style={{ background:"#DCF8C6", padding:"8px 12px", borderRadius:"18px 18px 4px 18px" }}><div className="dot-r"><div className="dot"/><div className="dot"/><div className="dot"/></div></div></div>}
          </div>
          {reply&&(
            <div style={{ padding:"9px 12px", borderTop:"1px solid var(--brd)", display:"flex", gap:8 }}>
              <button onClick={()=>copy(reply)} style={{ flex:1, background:"rgba(37,211,102,.1)", border:"none", borderRadius:10, padding:10, color:G.green, fontWeight:700, fontSize:13, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
                <Ic n="copy" s={15} c={G.green}/> {copied?"Copied! ✅":"Copy Reply"}
              </button>
              <button onClick={generate} style={{ background:"rgba(37,211,102,.1)", border:"none", borderRadius:10, padding:"9px 12px", cursor:"pointer" }}>
                <Ic n="refresh" s={17} c={G.green}/>
              </button>
            </div>
          )}
        </div>

        <div style={{ display:"flex", gap:9, alignItems:"flex-end" }}>
          <textarea className="inp" rows={3} placeholder="Paste customer message here..." value={msg} onChange={e=>setMsg(e.target.value)} style={{ flex:1, paddingTop:13 }}/>
          <button onClick={generate} disabled={load||!msg.trim()} style={{ background:"linear-gradient(135deg,#25D366,#128C7E)", border:"none", borderRadius:13, padding:"13px", cursor:msg.trim()?"pointer":"not-allowed", opacity:msg.trim()?1:.5, flexShrink:0 }}>
            {load?<div className="spin"/>:<Ic n="send" s={20} c="white"/>}
          </button>
        </div>

        <div>
          <h3 style={{ fontSize:15, fontWeight:700, marginBottom:10, color:"var(--text)" }}>Saved Templates</h3>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {TEMPLATES.map(t=>(
              <div key={t.id} className="card" style={{ padding:"13px 15px" }}>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:6 }}>
                  <span style={{ fontWeight:700, fontSize:14, color:"var(--text)" }}>{t.title}</span>
                  <button onClick={()=>copy(t.text)} style={{ background:"rgba(37,211,102,.1)", border:"none", borderRadius:8, padding:"5px 10px", cursor:"pointer", color:G.green, fontSize:12, fontWeight:700 }}>Copy</button>
                </div>
                <p style={{ fontSize:13, color:"var(--sub)", lineHeight:1.5 }}>{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── CAPTIONS ──────────────────────────────────────────────────────────────────
function Captions() {
  const [product, setProduct] = useState("");
  const [cat, setCat] = useState("Fashion");
  const [tone, setTone] = useState("Viral");
  const [caps, setCaps] = useState([]);
  const [load, setLoad] = useState(false);
  const [cp, setCp] = useState(null);

  const CATS = ["Fashion","Hair/Wigs","Food","Electronics","Beauty","Shoes","Phones"];
  const TONES = ["Viral","Professional","Luxury","Funny","Emotional"];
  const TCOLS = { Viral:"#FF3B30", Professional:"#007AFF", Luxury:"#F5A623", Funny:"#8B5CF6", Emotional:"#EC4899" };

  const gen = async () => {
    if (!product.trim()) return;
    setLoad(true); setCaps([]);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          model:"claude-sonnet-4-20250514", max_tokens:1000,
          system:`You are WAFlow Caption AI for African WhatsApp vendors. Generate exactly 2 sales captions: SHORT (1-2 sentences with emojis) and LONG (4-6 sentences with emojis). Return ONLY valid JSON array: [{"type":"Short","text":"..."},{"type":"Long","text":"..."}]. No markdown, no extra text.`,
          messages:[{role:"user",content:`Product: ${product}\nCategory: ${cat}\nTone: ${tone}`}]
        })
      });
      const d = await res.json();
      const raw = d.content?.[0]?.text||"[]";
      setCaps(JSON.parse(raw.replace(/```json|```/g,"").trim()));
    } catch {
      setCaps([
        { type:"Short", text:`🔥 NEW DROP! Our ${product} is here and it's EVERYTHING! DM now before it sells out 🛒✨` },
        { type:"Long", text:`💥 This is the moment you've been waiting for!\n\nIntroducing our ${product} — crafted for the bold and beautiful 👑\n\n✅ Premium quality\n✅ Fast delivery Nigeria-wide\n✅ Best price guaranteed\n\nDM us NOW to order 📩🚀` }
      ]);
    }
    setLoad(false);
  };

  const copy = (t,i) => { navigator.clipboard?.writeText(t); setCp(i); setTimeout(()=>setCp(null),2200); };

  return (
    <div className="scr fi" style={{ background:"var(--bg)", paddingBottom:100 }}>
      <div style={{ background:"linear-gradient(135deg,#075E54,#128C7E)", padding:"52px 20px 20px" }}>
        <h1 style={{ color:"white", fontSize:22, fontWeight:800, fontFamily:"'Space Grotesk',sans-serif" }}>Caption Generator</h1>
        <p style={{ color:"rgba(255,255,255,.7)", fontSize:13, marginTop:2 }}>AI captions that sell your products</p>
      </div>

      <div style={{ padding:"14px 16px", display:"flex", flexDirection:"column", gap:13 }}>
        <div className="card">
          <label style={{ fontSize:11, fontWeight:800, color:"var(--sub)", letterSpacing:.6, textTransform:"uppercase", display:"block", marginBottom:8 }}>Product Name</label>
          <input className="inp" placeholder="e.g. Brazilian body wave wig, Ankara dress..." value={product} onChange={e=>setProduct(e.target.value)}/>
        </div>

        <div className="card">
          <label style={{ fontSize:11, fontWeight:800, color:"var(--sub)", letterSpacing:.6, textTransform:"uppercase", display:"block", marginBottom:10 }}>Category</label>
          <div style={{ display:"flex", flexWrap:"wrap", gap:7 }}>
            {CATS.map(c=><button key={c} onClick={()=>setCat(c)} style={{ padding:"7px 13px", borderRadius:20, border:`1.5px solid ${c===cat?G.green:"var(--brd)"}`, background:c===cat?"rgba(37,211,102,.12)":"transparent", color:c===cat?G.green:"var(--sub)", fontSize:13, fontWeight:600, cursor:"pointer", transition:"all .2s", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>{c}</button>)}
          </div>
        </div>

        <div className="card">
          <label style={{ fontSize:11, fontWeight:800, color:"var(--sub)", letterSpacing:.6, textTransform:"uppercase", display:"block", marginBottom:10 }}>Tone</label>
          <div style={{ display:"flex", gap:7, overflowX:"auto", paddingBottom:2 }}>
            {TONES.map(t=><button key={t} onClick={()=>setTone(t)} style={{ padding:"7px 15px", borderRadius:20, border:`1.5px solid ${t===tone?TCOLS[t]:"var(--brd)"}`, background:t===tone?`${TCOLS[t]}18`:"transparent", color:t===tone?TCOLS[t]:"var(--sub)", fontSize:13, fontWeight:600, cursor:"pointer", whiteSpace:"nowrap", transition:"all .2s", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>{t}</button>)}
          </div>
        </div>

        <button className="btn" onClick={gen} disabled={load||!product.trim()} style={{ opacity:!product.trim()?.6:1, display:"flex", alignItems:"center", justifyContent:"center", gap:10 }}>
          {load?<><div className="spin"/> Generating...</>:"✨ Generate Captions"}
        </button>

        {load&&<div className="card" style={{ display:"flex", flexDirection:"column", gap:9 }}>
          {[80,55,90,65].map((w,i)=><div key={i} className="shim" style={{ height:13, width:`${w}%` }}/>)}
        </div>}

        {caps.map((cap,i)=>(
          <div key={i} className="card su" style={{ animationDelay:`${i*.1}s` }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 }}>
              <span style={{ fontSize:11, fontWeight:800, letterSpacing:.7, textTransform:"uppercase", color:i===0?G.green:G.blue, background:i===0?"rgba(37,211,102,.1)":"rgba(0,122,255,.1)", padding:"3px 10px", borderRadius:20 }}>{cap.type} Caption</span>
              <div style={{ display:"flex", gap:7 }}>
                <button onClick={gen} style={{ background:"var(--inp)", border:"none", borderRadius:8, padding:"5px 7px", cursor:"pointer" }}><Ic n="refresh" s={15} c="var(--sub)"/></button>
                <button onClick={()=>copy(cap.text,i)} style={{ background:cp===i?"rgba(37,211,102,.15)":"var(--inp)", border:"none", borderRadius:8, padding:"5px 10px", cursor:"pointer", color:cp===i?G.green:"var(--sub)", fontSize:12, fontWeight:700, display:"flex", alignItems:"center", gap:4 }}>
                  <Ic n="copy" s={13} c={cp===i?G.green:"var(--sub)"}/>{cp===i?"Copied!":"Copy"}
                </button>
              </div>
            </div>
            <p style={{ fontSize:14, lineHeight:1.7, color:"var(--text)", whiteSpace:"pre-wrap" }}>{cap.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── REMINDERS ─────────────────────────────────────────────────────────────────
function Reminders({ customers, setCustomers }) {
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ name:"", phone:"", reminder:"", note:"", status:"new" });

  const add = () => {
    if (!form.name) return;
    setCustomers(c=>[...c,{ ...form, id:Date.now(), paid:false }]);
    setForm({ name:"", phone:"", reminder:"", note:"", status:"new" });
    setShow(false);
  };

  const SC = { hot:{ l:"HOT 🔥", c:"hot" }, pending:{ l:"PENDING 💰", c:"pend" }, new:{ l:"NEW ✨", c:"new" } };

  return (
    <div className="scr fi" style={{ background:"var(--bg)", paddingBottom:100 }}>
      <div style={{ background:"linear-gradient(135deg,#075E54,#128C7E)", padding:"52px 20px 20px" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div>
            <h1 style={{ color:"white", fontSize:22, fontWeight:800, fontFamily:"'Space Grotesk',sans-serif" }}>Reminders</h1>
            <p style={{ color:"rgba(255,255,255,.7)", fontSize:13, marginTop:2 }}>{customers.length} customers tracked</p>
          </div>
          <button onClick={()=>setShow(true)} style={{ background:"rgba(255,255,255,.2)", border:"none", borderRadius:12, padding:"9px 13px", cursor:"pointer", display:"flex", alignItems:"center", gap:6, backdropFilter:"blur(10px)" }}>
            <Ic n="add" s={18} c="white"/><span style={{ color:"white", fontWeight:700, fontSize:13 }}>Add</span>
          </button>
        </div>
      </div>

      <div style={{ padding:"14px 16px", display:"flex", flexDirection:"column", gap:9 }}>
        {!customers.length&&<div style={{ textAlign:"center", padding:"60px 20px" }}>
          <div style={{ fontSize:56, marginBottom:14 }}>🔔</div>
          <h3 style={{ color:"var(--text)", fontSize:18, fontWeight:700, marginBottom:8 }}>No customers yet</h3>
          <p style={{ color:"var(--sub)", fontSize:14 }}>Tap Add to track your first customer</p>
        </div>}
        {customers.map((c,i)=>(
          <div key={c.id} className="card su" style={{ animationDelay:`${i*.06}s`, padding:"13px 15px" }}>
            <div style={{ display:"flex", alignItems:"flex-start", gap:11 }}>
              <div style={{ width:42, height:42, borderRadius:"50%", background:c.status==="hot"?"linear-gradient(135deg,#FF3B30,#FF6B6B)":c.status==="pending"?"linear-gradient(135deg,#F5A623,#F7C25E)":"linear-gradient(135deg,#25D366,#128C7E)", display:"flex", alignItems:"center", justifyContent:"center", color:"white", fontWeight:800, fontSize:16, flexShrink:0 }}>{c.name[0]}</div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:4, flexWrap:"wrap" }}>
                  <span style={{ fontWeight:700, fontSize:14, color:"var(--text)" }}>{c.name}</span>
                  <span className={`tag ${SC[c.status]?.c}`}>{SC[c.status]?.l}</span>
                  {c.paid&&<span className="tag paid">PAID ✅</span>}
                </div>
                {c.phone&&<div style={{ display:"flex", alignItems:"center", gap:4, marginBottom:3 }}><Ic n="phone" s={11} c="var(--sub)"/><span style={{ fontSize:12, color:"var(--sub)" }}>{c.phone}</span></div>}
                {c.reminder&&<div style={{ display:"flex", alignItems:"center", gap:4, marginBottom:3 }}><Ic n="cal" s={11} c="var(--sub)"/><span style={{ fontSize:12, color:"var(--sub)" }}>{c.reminder}</span></div>}
                {c.note&&<p style={{ fontSize:13, color:"var(--text)", lineHeight:1.4 }}>{c.note}</p>}
              </div>
            </div>
            <div style={{ display:"flex", gap:8, marginTop:11, paddingTop:11, borderTop:"1px solid var(--brd)" }}>
              <button onClick={()=>setCustomers(x=>x.map(r=>r.id===c.id?{...r,paid:!r.paid}:r))} style={{ flex:1, background:c.paid?"rgba(0,122,255,.1)":"rgba(37,211,102,.1)", border:"none", borderRadius:9, padding:"9px", fontSize:12, fontWeight:700, color:c.paid?"#007AFF":G.green, cursor:"pointer" }}>{c.paid?"✅ Paid":"Mark Paid"}</button>
              <button onClick={()=>setCustomers(x=>x.filter(r=>r.id!==c.id))} style={{ background:"rgba(255,59,48,.08)", border:"none", borderRadius:9, padding:"9px 13px", cursor:"pointer", color:G.red, fontSize:12, fontWeight:700 }}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      {show&&(
        <div className="ov" onClick={e=>e.target===e.currentTarget&&setShow(false)}>
          <div className="mo">
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:18 }}>
              <h3 style={{ fontSize:18, fontWeight:800, color:"var(--text)" }}>Add Customer</h3>
              <button onClick={()=>setShow(false)} style={{ background:"var(--inp)", border:"none", borderRadius:"50%", width:32, height:32, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}><Ic n="close" s={15} c="var(--sub)"/></button>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:11 }}>
              <input className="inp" placeholder="Customer Name *" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))}/>
              <input className="inp" placeholder="Phone Number" value={form.phone} onChange={e=>setForm(f=>({...f,phone:e.target.value}))}/>
              <input className="inp" type="date" value={form.reminder} onChange={e=>setForm(f=>({...f,reminder:e.target.value}))}/>
              <textarea className="inp" rows={3} placeholder="Notes (e.g. owes ₦5,000, wants 3 wigs...)" value={form.note} onChange={e=>setForm(f=>({...f,note:e.target.value}))}/>
              <div style={{ display:"flex", gap:8 }}>
                {["new","hot","pending"].map(s=><button key={s} onClick={()=>setForm(f=>({...f,status:s}))} style={{ flex:1, padding:"10px", borderRadius:10, border:`1.5px solid ${form.status===s?G.green:"var(--brd)"}`, background:form.status===s?"rgba(37,211,102,.1)":"transparent", color:form.status===s?G.green:"var(--sub)", fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>{s==="hot"?"🔥 Hot":s==="pending"?"💰 Pending":"✨ New"}</button>)}
              </div>
              <button className="btn" onClick={add} style={{ marginTop:4 }}>Save Customer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── PROFILE ───────────────────────────────────────────────────────────────────
function Profile({ user, dk, setDk, onOut }) {
  const [plan, setPlan] = useState("free");
  const [lpay, setLpay] = useState(null);

  const PLANS = [
    { id:"free", n:"Free", p:"₦0", per:"/forever", fs:["5 AI replies/day","3 captions/day","10 reminders","Basic templates"], c:"var(--sub)" },
    { id:"pro", n:"Pro", p:"₦3,000", per:"/month", fs:["Unlimited AI replies","Unlimited captions","Unlimited reminders","Priority support","All tones & categories"], c:G.green, b:"Popular" },
    { id:"biz", n:"Business", p:"₦10,000", per:"/month", fs:["Everything in Pro","Team access (5 users)","Custom AI training","API access","Dedicated support"], c:G.gold, b:"Best Value" },
  ];

  const pay = async id => { setLpay(id); await new Promise(r=>setTimeout(r,1200)); setLpay(null); setPlan(id); };

  return (
    <div className="scr fi" style={{ background:"var(--bg)", paddingBottom:100 }}>
      <div style={{ background:"linear-gradient(135deg,#075E54,#128C7E)", padding:"52px 20px 26px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          <div style={{ width:62, height:62, borderRadius:"50%", background:"rgba(255,255,255,.2)", display:"flex", alignItems:"center", justifyContent:"center", border:"3px solid rgba(255,255,255,.35)", fontSize:26, fontWeight:800, color:"white" }}>{user.name[0]}</div>
          <div>
            <h2 style={{ color:"white", fontSize:20, fontWeight:800 }}>{user.name}</h2>
            <p style={{ color:"rgba(255,255,255,.7)", fontSize:13 }}>{user.email}</p>
            <span style={{ background:"rgba(255,255,255,.2)", color:"white", padding:"3px 10px", borderRadius:20, fontSize:11, fontWeight:700, marginTop:4, display:"inline-block" }}>
              {plan==="free"?"Free Plan":plan==="pro"?"👑 Pro Plan":"🏆 Business Plan"}
            </span>
          </div>
        </div>
      </div>

      <div style={{ padding:"14px 16px", display:"flex", flexDirection:"column", gap:14 }}>
        <div>
          <h3 style={{ fontSize:15, fontWeight:700, color:"var(--text)", marginBottom:10 }}>Subscription Plans</h3>
          <div style={{ display:"flex", flexDirection:"column", gap:9 }}>
            {PLANS.map(p=>(
              <div key={p.id} className="card" style={{ border:`2px solid ${plan===p.id?p.c:"var(--brd)"}`, position:"relative", overflow:"hidden" }}>
                {p.b&&<div style={{ position:"absolute", top:12, right:12, background:p.c, color:"white", padding:"3px 9px", borderRadius:20, fontSize:11, fontWeight:800 }}>{p.b}</div>}
                <div style={{ marginBottom:10 }}>
                  <div style={{ fontWeight:800, fontSize:16, color:"var(--text)", fontFamily:"'Space Grotesk',sans-serif" }}>{p.n}</div>
                  <div style={{ display:"flex", alignItems:"baseline", gap:2, marginTop:2 }}>
                    <span style={{ fontSize:23, fontWeight:800, color:p.c }}>{p.p}</span>
                    <span style={{ fontSize:13, color:"var(--sub)" }}>{p.per}</span>
                  </div>
                </div>
                <div style={{ display:"flex", flexDirection:"column", gap:5, marginBottom:12 }}>
                  {p.fs.map((f,i)=><div key={i} style={{ display:"flex", alignItems:"center", gap:7 }}><Ic n="check" s={13} c={p.c}/><span style={{ fontSize:13, color:"var(--text)" }}>{f}</span></div>)}
                </div>
                {plan===p.id
                  ?<div style={{ textAlign:"center", padding:"9px", background:`${p.c}15`, borderRadius:10, color:p.c, fontWeight:700, fontSize:13 }}>✅ Current Plan</div>
                  :<button onClick={()=>pay(p.id)} style={{ background:p.id==="free"?"var(--inp)":`linear-gradient(135deg,${p.c},${p.id==="pro"?"#128C7E":"#D97706"})`, color:p.id==="free"?"var(--text)":"white", border:"none", borderRadius:10, padding:"12px", width:"100%", fontWeight:700, fontSize:14, cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif", display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
                    {lpay===p.id?<div className="spin"/>:p.id==="free"?"Use Free Plan":"Pay with Flutterwave"}
                  </button>}
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding:0, overflow:"hidden" }}>
          {[
            { ic:dk?"moon":"sun", l:"Dark Mode", toggle:true },
            { ic:"settings", l:"Account Settings" },
            { ic:"phone", l:"WhatsApp Integration" },
            { ic:"star", l:"Rate WAFlow ⭐" },
          ].map((item,i,arr)=>(
            <div key={i} style={{ padding:"13px 15px", borderBottom:i<arr.length-1?"1px solid var(--brd)":"none", display:"flex", alignItems:"center", justifyContent:"space-between", cursor:"pointer" }}>
              <div style={{ display:"flex", alignItems:"center", gap:11 }}>
                <div style={{ width:36, height:36, borderRadius:10, background:"rgba(37,211,102,.1)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <Ic n={item.ic} s={17} c={G.green}/>
                </div>
                <span style={{ fontWeight:600, fontSize:15, color:"var(--text)" }}>{item.l}</span>
              </div>
              {item.toggle?<div className={`tog ${dk?"on":""}`} onClick={()=>setDk(!dk)}/>:<Ic n="arrow" s={17} c="var(--sub)"/>}
            </div>
          ))}
        </div>

        <button onClick={onOut} style={{ background:"rgba(255,59,48,.08)", border:"1.5px solid rgba(255,59,48,.2)", borderRadius:14, padding:"15px", display:"flex", alignItems:"center", justifyContent:"center", gap:10, cursor:"pointer", color:G.red, fontWeight:700, fontSize:15, fontFamily:"'Plus Jakarta Sans',sans-serif" }}>
          <Ic n="logout" s={17} c={G.red}/> Sign Out
        </button>
        <div style={{ textAlign:"center", color:"var(--sub)", fontSize:12 }}>WAFlow v1.0.0 • Built for African vendors 🌍</div>
      </div>
    </div>
  );
}

// ─── BOTTOM NAV ────────────────────────────────────────────────────────────────
const TABS = [
  { id:"home", n:"home", l:"Home" },
  { id:"replies", n:"reply", l:"Replies" },
  { id:"captions", n:"caption", l:"Captions" },
  { id:"reminders", n:"bell", l:"Remind" },
  { id:"profile", n:"user", l:"Profile" },
];

function Nav({ active, nav }) {
  return (
    <nav className="nav">
      {TABS.map(t=>(
        <div key={t.id} className={`ni ${active===t.id?"a":""}`} onClick={()=>nav(t.id)}>
          <Ic n={t.n} s={22} c={active===t.id?G.green:G.gray}/>
          <span>{t.l}</span>
        </div>
      ))}
    </nav>
  );
}

// ─── APP ROOT ──────────────────────────────────────────────────────────────────
export default function WAFlow() {
  const [phase, setPhase] = useState("splash"); // splash | onboarding | auth | app
  const [authMode, setAuthMode] = useState("signup");
  const [user, setUser] = useState(null);
  const [screen, setScreen] = useState("home");
  const [dk, setDk] = useState(false);
  const [customers, setCustomers] = useState(CUSTOMERS);

  return (
    <div className="root">
      <GS dk={dk}/>

      {phase==="splash" && <Splash done={()=>setPhase("onboarding")}/>}

      {phase==="onboarding" && (
        <Onboarding
          onStart={()=>{setAuthMode("signup");setPhase("auth");}}
          onLogin={()=>{setAuthMode("login");setPhase("auth");}}
        />
      )}

      {phase==="auth" && (
        <Auth
          mode={authMode}
          onAuth={u=>{setUser(u);setPhase("app");setScreen("home");}}
        />
      )}

      {phase==="app" && user && (
        <div style={{ position:"relative" }}>
          {screen==="home" && <Home user={user} nav={setScreen} customers={customers}/>}
          {screen==="replies" && <Replies dk={dk}/>}
          {screen==="captions" && <Captions/>}
          {screen==="reminders" && <Reminders customers={customers} setCustomers={setCustomers}/>}
          {screen==="profile" && <Profile user={user} dk={dk} setDk={setDk} onOut={()=>{setUser(null);setPhase("onboarding");}}/>}
          <Nav active={screen} nav={setScreen}/>
        </div>
      )}
    </div>
  );
}
