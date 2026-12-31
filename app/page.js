"use client";
import{useEffect,useState}from"react";
const ADMIN_PASSWORD="98765",DAYS=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"],MONTHS=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"],
SURAHS="الفاتحة البقرة آل-عمران النساء المائدة الأنعام الأعراف الأنفال التوبة يونس هود يوسف الرعد إبراهيم الحجر النحل الإسراء الكهف مريم طه الأنبياء الحج المؤمنون النور الفرقان الشعراء النمل القصص العنكبوت الروم لقمان السجدة الأحزاب سبأ فاطر يس الصافات ص الزمر غافر فصلت الشورى الزخرف الدخان الجاثية الأحقاف محمد الفتح الحجرات ق الذاريات الطور النجم القمر الرحمن الواقعة الحديد المجادلة الحشر الممتحنة الصف الجمعة المنافقون التغابن الطلاق التحريم الملك القلم الحاقة المعارج نوح الجن المزمل المدثر القيامة الإنسان المرسلات النبأ النازعات عبس التكوير الانفطار المطففين الانشقاق البروج الطارق الأعلى الغاشية الفجر البلد الشمس الليل الضحى الشرح التين العلق القدر البينة الزلزلة العاديات القارعة التكاثر العصر الهمزة الفيل قريش الماعون الكوثر الكافرون النصر المسد الإخلاص الفلق الناس".split(" ").map(s=>s.replace("-"," ")),
REC={"الحصري":"https://server13.mp3quran.net/husr/","المنشاوي":"https://server10.mp3quran.net/minsh/","عبد الباسط":"https://server7.mp3quran.net/basit/","مصطفى إسماعيل":"https://server8.mp3quran.net/mustafa/","البنا":"https://server8.mp3quran.net/banna/","السديس":"https://server11.mp3quran.net/sds/","المعيقلي":"https://server12.mp3quran.net/maher/","الغامدي":"https://server7.mp3quran.net/s_gmd/","العفاسي":"https://server8.mp3quran.net/afs/"},
QUOTES=["قال ﷺ: «خيركم من تعلم القرآن وعلمه» ۞","قال ﷺ: «الماهر بالقرآن مع السفرة الكرام البررة» ۞","قال ﷺ: «اقرؤوا القرآن فإنه يأتي يوم القيامة شفيعا لأصحابه» ۞","﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾ ۞","﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾ ۞"],
ADHKAR=[["سبحان الله",33],["الحمد لله",33],["الله أكبر",33],["لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير",10],["أستغفر الله العظيم وأتوب إليه",100],["اللهم صل وسلم على نبينا محمد",10]],
EMPTY={teachers:[],groups:[],students:[],attendance:[],departures:[],teacherAttendance:[],recitations:[],evaluations:[],homework:[],messages:[],board:[],quiz:[],answers:[],voiceNotes:[],announcements:[],documents:[],visits:[],events:[],eventSignups:[],certificates:[],adminPassword:"",meetLink:"",permissions:{events:true,announcements:true,quiz:true},archive:null,resetLog:[]},
today=new Date(),iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`,todayISO=iso(today),
dText=d=>`${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`,todayText=dText(today),
nowT=()=>new Date().toLocaleTimeString("ar-EG",{hour:"numeric",minute:"2-digit"}),
wa=(p,t)=>{let d=String(p||"").replace(/\D/g,"");if(d[0]==="0")d="20"+d.slice(1);return`https://wa.me/${d}?text=${encodeURIComponent(t)}`},
aLink=u=>{const m=String(u||"").match(/\/d\/([\w-]+)/);return m?`https://drive.google.com/uc?export=download&id=${m[1]}`:u},
norm=n=>String(n||"").trim().replace(/\s+/g," "),mask=id=>id?`••••••••••${String(id).slice(-4)}`:"مش متسجل",
title=t=>!t?"":(t.gender==="أنثى"?"فضيلة الشيخة ":"فضيلة الشيخ ")+t.name,shown=x=>!x.expiresAt||x.expiresAt>=todayISO,
rank=s=>s.juz>=30?"۞ خاتم القرآن":s.juz>=25?"❖ حافظ متقن":s.juz>=20?"✦ نجم الحلقة":s.juz>=15?"✧ رفيق حفظ":s.juz>=10?"❀ طالب متميز":s.juz>=5?"❁ طالب مجتهد":s.juz>=1?"✿ بطل صاعد":"❧ بطل صغير",
dedupe=(a,k)=>{const m=new Map();a.forEach(x=>m.set(k(x),x));return[...m.values()]},
reg=(s,db)=>{const r=dedupe(db.attendance,a=>a.studentId+"|"+a.date).filter(a=>a.studentId===s.id),p=r.filter(a=>a.status==="حاضر").length,a=r.filter(x=>x.status==="غائب").length,e=r.filter(x=>x.status==="معتذر").length,rate=r.length?Math.round(p/r.length*100):null;return{present:p,absent:a,excused:e,rate,regular:rate===null||rate>=80}};
const SB_URL=process.env.NEXT_PUBLIC_SUPABASE_URL,SB_KEY=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
TABLES={teachers:"teachers",groups:"groups",students:"students",attendance:"attendance",departures:"departures",teacherAttendance:"teacher_attendance",recitations:"recitations",evaluations:"evaluations",homework:"homework",messages:"messages",board:"board",quiz:"quiz",answers:"answers",voiceNotes:"voice_notes",announcements:"announcements",documents:"documents",visits:"visits",events:"events",eventSignups:"event_signups",certificates:"certificates",resetLog:"reset_log"},
snake=s=>s.replace(/[A-Z]/g,c=>"_"+c.toLowerCase()),
camel=s=>s.replace(/_([a-z])/g,(m,c)=>c.toUpperCase()),
arToISO=t=>{const p=String(t||"").split(" "),mi=MONTHS.indexOf(p[2]);
return mi<0?null:`${p[3]}-${String(mi+1).padStart(2,"0")}-${String(p[1]).padStart(2,"0")}`},
isoToAr=d=>d?dText(new Date(String(d).slice(0,10)+"T12:00:00")):"",
sbFetch=(path,opt={})=>fetch(`${SB_URL}/rest/v1/${path}`,{...opt,headers:{apikey:SB_KEY,Authorization:`Bearer ${SB_KEY}`,"Content-Type":"application/json",...(opt.headers||{})}});
let COLS=null;
async function sbCols(){if(COLS)return COLS;COLS={teachers:"phone,qualification,residence,password_hash,gender,name,id,created_at,ijaza,certified,national_id,other_job".split(","),groups:"days,has_tarbawi,name,teacher_id,id,has_ahkam,time".split(","),students:"created_at,address,guardian_job,status,phone,name,id,age,juz,group_id,password_hash".split(","),attendance:"id,status,student_id,group_id,session_date,time".split(","),departures:"id,session_date,group_id,student_id,time".split(","),teacher_attendance:"departure_time,status,session_date,id,teacher_id,arrival_time".split(","),recitations:"grade,notes,id,session_date,group_id,student_id,surah".split(","),evaluations:"notes,ahkam,behavior,review,memorization,session_date,student_id,id".split(","),homework:"memorization,review,notes,created_at,student_id,id".split(","),messages:"student_id,sender,body,created_at,group_id,id".split(","),board:"expires_at,group_id,title,body,link,id,created_at".split(","),quiz:"expires_at,id,group_id,points,scope,question,option1,option2,option3,answer".split(","),answers:"id,points,correct,question_id,student_id".split(","),voice_notes:"id,student_id,title,kind,group_id,expires_at,link".split(","),announcements:"id,target,created_at,expires_at,group_id,title,body,exam_date,kind".split(","),documents:"title,file_name,file_url,created_at,expires_at,data_url,id,kind".split(","),visits:"place,group_id,expires_at,visitor,visit_date,organizer,visit_time,title,purpose,target,id".split(","),events:"fee,notes,seats,group_id,expires_at,event_date,id,event_time,place,type,title,organizer,target".split(","),event_signups:"name,id,event_id,student_id".split(","),certificates:"student_id,id,teacher_name,director_name,issued_at,reason,type,supervisor_name,cert_date,group_id".split(","),reset_log:"id,created_at,log_date,action,log_time".split(",")};return COLS}

function toRow(x,cols){const o={};Object.entries(x).forEach(([k,v])=>{
if(k==="date"){const isoD=arToISO(v);if(isoD&&cols.includes("session_date"))o.session_date=isoD;
if(cols.includes("log_date"))o.log_date=v;if(cols.includes("cert_date"))o.cert_date=v;return}
const col=k==="password"?"password_hash":snake(k);
if(!cols.includes(col))return;
o[col]=v===""?null:(["age","juz","score","points","rating"].includes(col)?Number(v)||null:(col.endsWith("_id")?Number(v)||null:v))});return o}
function fromRow(r){const o={};Object.entries(r).forEach(([k,v])=>{
if(["created_at","updated_at","session_date"].includes(k))return;
o[k==="password_hash"?"password":camel(k)]=v??""});
o.date=r.session_date?isoToAr(r.session_date):(r.log_date||r.cert_date||isoToAr(r.created_at));
if(o.expiresAt===null)o.expiresAt="";return o}
async function sbLoad(){const cols=await sbCols(),out={...EMPTY};
for(const[k,t]of Object.entries(TABLES)){const r=await sbFetch(`${t}?select=*&order=id`);
if(r.ok)out[k]=(await r.json()).map(fromRow)}
const sr=await sbFetch("settings?select=*&id=eq.1");
if(sr.ok){const s=(await sr.json())[0];if(s){out.adminPassword=s.admin_password_hash||"";out.meetLink=s.meet_link||"";
out.permissions={...EMPTY.permissions,...(s.permissions||{})}}}
const ar=await sbFetch("archive?select=*&id=eq.1");
if(ar.ok){const a=(await ar.json())[0];out.archive=a?{at:a.at,data:a.data}:null}
return out}
async function sbSave(db){const cols=await sbCols(),keys=Object.keys(TABLES);
for(const k of keys){const t=TABLES[k],rows=(db[k]||[]).map(x=>toRow(x,cols[t]||[]));
if(rows.length){const r=await sbFetch(`${t}?on_conflict=id`,{method:"POST",
headers:{Prefer:"resolution=merge-duplicates"},body:JSON.stringify(rows)});
if(!r.ok){alert(t+": "+await r.text());return}}}
for(const k of[...keys].reverse()){const t=TABLES[k],r=await sbFetch(`${t}?select=id`);
if(!r.ok)continue;const have=new Set((db[k]||[]).map(x=>x.id)),
gone=(await r.json()).map(x=>x.id).filter(id=>!have.has(id));
if(gone.length)await sbFetch(`${t}?id=in.(${gone.join(",")})`,{method:"DELETE"})}
await sbFetch("settings?on_conflict=id",{method:"POST",headers:{Prefer:"resolution=merge-duplicates"},
body:JSON.stringify([{id:1,admin_password_hash:db.adminPassword||"",meet_link:db.meetLink||"",permissions:db.permissions}])});
if(db.archive)await sbFetch("archive?on_conflict=id",{method:"POST",headers:{Prefer:"resolution=merge-duplicates"},
body:JSON.stringify([{id:1,at:db.archive.at,data:db.archive.data}])});
else await sbFetch("archive?id=eq.1",{method:"DELETE"})}
function pdf(t,h,rows){const w=open("","_blank");if(!w)return alert("اسمح بفتح النوافذ");
w.document.write(`<html dir="rtl"><head><title>${t}</title><style>@page{size:A4;margin:12mm}body{font-family:Georgia,serif;color:#0f3d33}.head{display:flex;gap:14px;border-bottom:3px double #b8860b;padding-bottom:10px}.head img{width:64px;height:64px;border-radius:50%;border:2px solid #b8860b;object-fit:cover}h2{text-align:center}table{width:100%;border-collapse:collapse}th{background:#0f3d33;color:#f6e7bd;padding:9px;border:1px solid #b8860b}td{padding:8px;border:1px solid #c9b98a;text-align:center}tr:nth-child(even) td{background:#fdf6e9}</style></head><body><div class="head"><img src="${location.origin}/12345.PNG"><img src="${location.origin}/26765.PNG"><div><h1>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</h1><div>جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم | ${todayText}</div></div></div><h2>۞ ${t} ۞</h2><table><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c??"—"}</td>`).join("")}</tr>`).join("")}</table><p style="text-align:center">۞ خيركم من تعلم القرآن وعلمه ۞</p><script>onload=()=>setTimeout(()=>print(),400)<\/script></body></html>`);w.document.close()}
const CSS=`*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
p{margin:6px 0}h1,h2,h3,h4{margin:8px 0;line-height:1.4}
.pg{direction:rtl;font-family:Georgia,serif;font-size:17px;line-height:1.65;color:#26332c;min-height:100vh;padding:12px 12px 110px;max-width:760px;margin:0 auto;background-color:#f7efdc;background-image:radial-gradient(circle at 1px 1px,rgba(184,134,11,.18) 1px,transparent 0),linear-gradient(180deg,#fbf5e6,#f1e8d2);background-size:22px 22px,100% 100%}
.hero{position:relative;overflow:hidden;text-align:center;color:#fdf6e9;padding:20px 16px 24px;margin-bottom:14px;border-radius:110px 110px 28px 28px;border:3px double #d9b45c;background:radial-gradient(240px 150px at 50% -40px,rgba(232,194,94,.55),transparent),linear-gradient(165deg,#07231c,#14532d 55%,#0b3d2e);box-shadow:inset 0 0 0 6px rgba(217,180,92,.18),0 16px 32px rgba(11,61,46,.3)}
.hero:before{content:"✦ ۞ ✦";display:block;color:#e8c25e;letter-spacing:8px;font-size:15px;margin-bottom:6px}
.hero img{border:3px solid #d9b45c!important;box-shadow:0 0 0 3px rgba(217,180,92,.35),0 8px 18px rgba(0,0,0,.35)}
.c{position:relative;background:linear-gradient(180deg,#fffdf6,#fdf6e9);border:1.5px solid #d9c48a;border-radius:24px;padding:18px;margin-bottom:14px;box-shadow:inset 0 0 0 4px rgba(217,180,92,.12),0 10px 24px rgba(90,70,20,.12)}
.c:before{content:"";position:absolute;top:0;right:24px;left:24px;height:4px;border-radius:0 0 999px 999px;background:linear-gradient(90deg,transparent,#b8860b,#e8c25e,#b8860b,transparent)}
.i{width:100%;padding:14px 16px;margin:5px 0 11px;border-radius:6px 20px 6px 20px;border:1.5px solid #c9b98a;font-size:17px;background:#fffaf0;font-family:inherit;color:#26332c;outline:none}
.i:focus{border-color:#14532d;background:#fff;box-shadow:0 0 0 4px rgba(20,83,45,.14)}
.b,.g,.d{border-radius:6px 20px 6px 20px;padding:12px 20px;font-size:16px;font-weight:bold;cursor:pointer;margin:4px;font-family:inherit;transition:transform .12s}
.b:active,.g:active,.d:active,.chip:active,.chipo:active{transform:scale(.96)}
.b{background:linear-gradient(180deg,#1b6b4a,#0b3d2e);color:#f6e7bd;border:1.5px solid #b8860b;box-shadow:0 5px 0 #06231a,0 10px 18px rgba(11,61,46,.3)}
.g{background:linear-gradient(180deg,#f0cd6b,#c9971c);color:#0b3d2e;border:1.5px solid #8a6d1f;border-radius:20px 6px 20px 6px;box-shadow:0 5px 0 #7c5a06,0 10px 18px rgba(184,134,11,.35)}
.d{background:linear-gradient(180deg,#b84a4e,#8c2222);color:#fdf6e9;border:1.5px solid #6d1616;box-shadow:0 5px 0 #4d0d0d,0 10px 18px rgba(140,34,34,.3)}
.nav{position:fixed;bottom:12px;right:12px;left:12px;max-width:736px;margin:0 auto;display:flex;justify-content:space-around;padding:9px 6px;z-index:20;border:2px solid #b8860b;border-radius:999px;background:linear-gradient(180deg,rgba(27,107,74,.97),rgba(11,61,46,.97));box-shadow:0 16px 34px rgba(6,35,26,.45)}
.nb,.no{border:0;font-size:15px;font-weight:bold;cursor:pointer;padding:9px 12px;border-radius:999px;font-family:inherit}
.nb{background:transparent;color:#fdf6e9}.no{background:linear-gradient(180deg,#f0cd6b,#c9971c);color:#0b3d2e}
.badge{display:inline-block;background:linear-gradient(180deg,#fffaf0,#f6e7bd);border:1.5px solid #c9b98a;border-radius:999px;padding:6px 14px;margin:3px;font-weight:bold;font-size:15px;color:#0b3d2e}
.chip,.chipo{flex:0 0 auto;border-radius:999px;padding:11px 18px;font-size:16px;font-weight:bold;cursor:pointer;font-family:inherit}
.chip{background:#fffdf6;color:#0b3d2e;border:1.5px solid #c9b98a}
.chipo{background:linear-gradient(180deg,#f0cd6b,#c9971c);color:#0b3d2e;border:1.5px solid #8a6d1f}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.row{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #eadfc2}
.ms{display:flex;gap:9px;overflow-x:auto;padding:4px 2px 10px;scroll-snap-type:x mandatory}
.ms>*{scroll-snap-align:start}.ms::-webkit-scrollbar{display:none}
audio{border-radius:999px}
@keyframes spin{to{transform:perspective(500px) rotateY(360deg)}}.spin{animation:spin 1.4s ease-in-out 1;cursor:pointer}.logo{cursor:pointer}
@keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}.floaty{animation:floaty 3s ease-in-out infinite}`;
const Row=({l,v})=>(<div className="row"><span style={{color:"#5b6b62",fontWeight:"bold"}}>{l}</span><b>{v||"—"}</b></div>),
Grade=({l,v,c})=>(<div style={{textAlign:"center",borderRadius:16,padding:12,background:c}}><div style={{fontSize:28,fontWeight:"bold"}}>{v??"—"}</div><b>{l}</b><div style={{fontSize:12}}>من 10</div></div>);
function Cert({s,g,tn,type,reason}){return(<div style={{borderRadius:22,padding:8,marginBottom:10,background:"linear-gradient(135deg,#b8860b,#f6e7bd,#17594a,#b8860b)"}}>
<div style={{border:"3px double #b8860b",borderRadius:18,padding:16,textAlign:"center",color:"#0f3d33",background:"linear-gradient(160deg,#fffdf4,#fdf6e9,#eef5ee)"}}>
<div style={{display:"flex",gap:12}}>{[["/12345.PNG","مدرسة النور"],["/26765.PNG","جمعية تنمية المجتمع"]].map(([src,l])=>(
<div key={src}><img src={src} alt={l} style={{width:72,height:72,borderRadius:"50%",border:"3px solid #b8860b",objectFit:"cover",background:"#fff"}} onError={e=>e.currentTarget.style.display="none"}/><div style={{fontSize:11,fontWeight:"bold"}}>{l}</div></div>))}</div>
<p style={{color:"#b8860b",letterSpacing:4}}>✦ ۞ ✦</p><h3>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</h3>
<p style={{fontSize:13}}>بالتعاون مع جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم</p>
<h2 style={{fontSize:30,color:"#17594a"}}>۞ {type} ۞</h2><p>تتشرف إدارة المدرسة بمنح هذه الشهادة إلى الطالب</p>
<div style={{display:"inline-block",minWidth:"65%",borderBottom:"3px solid #b8860b"}}><span style={{fontSize:27,fontWeight:"bold",color:"#b8860b"}}>{s.name}</span></div>
<p>{reason}</p><p style={{fontSize:13}}>{g?`المجموعة: ${g.name} | `:""}حفظ {s.juz} جزء | {rank(s)} | {todayText}</p>
<div style={{display:"flex",gap:8,marginTop:34}}>{[["المشرف العام",""],["معلم الحلقة",tn||""],["مدير المدرسة",""]].map(([r,n])=>(
<div key={r} style={{flex:1}}><div style={{height:28,fontWeight:"bold"}}>{n}</div><div style={{borderTop:"2px solid #17594a",fontWeight:"bold"}}>{r}</div></div>))}</div></div></div>)}

export default function Home(){
const[db,setDb]=useState(EMPTY),[loaded,setLoaded]=useState(false),[session,setSession]=useState(null),[tab,setTab]=useState("home"),[menu,setMenu]=useState("dashboard"),[form,setForm]=useState({}),[msg,setMsg]=useState(""),[dhikr,setDhikr]=useState({}),[mission,setMission]=useState({}),[showPass,setShowPass]=useState({}),[prayer,setPrayer]=useState(null),[spin,setSpin]=useState("");
useEffect(()=>{(async()=>{try{const remote=await sbLoad();
const empty=!remote.teachers.length&&!remote.groups.length&&!remote.students.length;
const local=localStorage.getItem("alnoor_db");
if(empty&&local){const p=JSON.parse(local);
setDb({...EMPTY,...p,permissions:{...EMPTY.permissions,...(p.permissions||{})}})}
else setDb(remote)}catch{try{const s=localStorage.getItem("alnoor_db");
if(s)setDb({...EMPTY,...JSON.parse(s)})}catch{}}
try{const ss=localStorage.getItem("alnoor_session");if(ss)setSession(JSON.parse(ss));
const sm=localStorage.getItem("alnoor_mission_"+todayText);if(sm)setMission(JSON.parse(sm))}catch{}
setLoaded(true)})()},[]);
useEffect(()=>{fetch("https://api.aladhan.com/v1/timingsByCity?city=Minya&country=Egypt&method=5").then(r=>r.json()).then(d=>setPrayer(d.data.timings)).catch(()=>{})},[]);
useEffect(()=>{if(!loaded)return;localStorage.setItem("alnoor_db",JSON.stringify(db));
const t=setTimeout(()=>sbSave(db).catch(e=>alert("ERR: "+e.message+" | "+SB_URL)),800);return()=>clearTimeout(t)},[db,loaded]);
useEffect(()=>{if(loaded)session?localStorage.setItem("alnoor_session",JSON.stringify(session)):localStorage.removeItem("alnoor_session")},[session,loaded]);
useEffect(()=>{if(loaded)localStorage.setItem("alnoor_mission_"+todayText,JSON.stringify(mission))},[mission,loaded]);
const set=(k,v)=>setForm(f=>({...f,[k]:v})),
add=(t,row)=>setDb(d=>({...d,[t]:[...d[t],{id:d[t].length?Math.max(...d[t].map(x=>x.id))+1:1,date:todayText,...row}]})),
upd=(t,id,ch)=>setDb(d=>({...d,[t]:d[t].map(x=>x.id===id?{...x,...ch}:x)})),
del=(t,id)=>setDb(d=>({...d,[t]:d[t].filter(x=>x.id!==id)})),
upsert=(col,match,row)=>setDb(d=>{const i=d[col].findIndex(x=>Object.entries(match).every(([k,v])=>x[k]===v));
if(i>=0){const a=[...d[col]];a[i]={...a[i],...row};return{...d,[col]:a}}
return{...d,[col]:[...d[col],{id:d[col].length?Math.max(...d[col].map(x=>x.id))+1:1,date:todayText,...match,...row}]}}),
save=(col,row,m)=>{if(form.editCol===col&&form.editId){upd(col,form.editId,row);setMsg("اتعدل بنجاح ۞")}else{add(col,row);setMsg(m)}setForm(f=>({...f,editCol:"",editId:0}))},
edit=(col,item,fields)=>{setForm(o=>({...o,editCol:col,editId:item.id,...fields}));setMsg("عدل ودوس حفظ");scrollTo({top:0,behavior:"smooth"})},
ACT=["attendance","departures","teacherAttendance","recitations","evaluations","answers","messages","homework"],
resetDashboard=()=>{if(!confirm("تصفير لوحة التحكم؟ الأرقام هتبقى صفر والطلاب والمعلمين والمجموعات هيفضلوا، وتقدر تسترجع"))return;
setDb(d=>{const arch={},cleared={};ACT.forEach(k=>{arch[k]=d[k];cleared[k]=[]});
return{...d,...cleared,archive:{at:todayText+" "+nowT(),data:arch},resetLog:[...(d.resetLog||[]),{id:Date.now(),action:"تصفير لوحة التحكم",date:todayText,time:nowT()}]}});
setMsg("اتصفرت لوحة التحكم، كل حاجة صفر وتبتدي من الأول ۞")},
restoreDashboard=()=>{if(!db.archive)return setMsg("مفيش تصفير قبل كده");
if(!confirm("استرجاع آخر تصفير؟"))return;
setDb(d=>{const merged={};ACT.forEach(k=>{const old=d.archive.data[k]||[],ids=new Set(old.map(x=>x.id));
merged[k]=[...old,...(d[k]||[]).filter(x=>!ids.has(x.id))]});
return{...d,...merged,archive:null,resetLog:[...(d.resetLog||[]),{id:Date.now(),action:"استرجاع التصفير",date:todayText,time:nowT()}]}});
setMsg("رجعت البيانات اللي كانت قبل التصفير ۞")},
auditDashboard=()=>{let removed=0;setDb(d=>{
const clean={attendance:dedupe(d.attendance,a=>a.studentId+"|"+a.date),departures:dedupe(d.departures,a=>a.studentId+"|"+a.date),
teacherAttendance:dedupe(d.teacherAttendance,a=>a.teacherId+"|"+a.date),recitations:dedupe(d.recitations,a=>a.studentId+"|"+a.date),
evaluations:dedupe(d.evaluations,a=>a.studentId+"|"+a.date),answers:dedupe(d.answers,a=>a.studentId+"|"+a.questionId),
eventSignups:dedupe(d.eventSignups,a=>a.eventId+"|"+a.studentId),homework:d.homework,messages:d.messages};
Object.keys(clean).forEach(k=>removed+=d[k].length-clean[k].length);
["attendance","recitations","departures"].forEach(k=>clean[k]=clean[k].map(a=>({...a,groupId:d.students.find(s=>s.id===a.studentId)?.groupId??a.groupId})));
const sIds=new Set(d.students.map(s=>s.id)),tIds=new Set(d.teachers.map(t=>t.id));
["attendance","departures","recitations","evaluations","answers","homework"].forEach(k=>{const b=clean[k].length;clean[k]=clean[k].filter(x=>sIds.has(x.studentId));removed+=b-clean[k].length});
const b=clean.teacherAttendance.length;clean.teacherAttendance=clean.teacherAttendance.filter(x=>tIds.has(x.teacherId));removed+=b-clean.teacherAttendance.length;
return{...d,...clean,resetLog:[...(d.resetLog||[]),{id:Date.now(),action:`تدقيق وتصحيح البيانات 100%، اتشال ${removed} سجل مكرر أو غلط`,date:todayText,time:nowT()}]}});
setMsg("اتدققت البيانات واتصححت 100% ۞")},
approved=db.students.filter(s=>s.status==="approved"),pending=db.students.filter(s=>s.status==="pending"),
gOf=id=>db.groups.find(g=>g.id===id),tOf=id=>db.teachers.find(t=>t.id===id),sOf=id=>db.students.find(s=>s.id===id),
me=session?.type==="student"?sOf(session.id):null,myT=session?.type==="teacher"?tOf(session.id):null,isAdmin=session?.type==="admin",
vGroups=isAdmin?db.groups:db.groups.filter(g=>g.teacherId===session?.id),
vStudents=isAdmin?approved:approved.filter(s=>vGroups.some(g=>g.id===s.groupId)),
canEv=isAdmin||db.permissions?.events!==false,canAnn=isAdmin||db.permissions?.announcements!==false,canQuiz=isAdmin||db.permissions?.quiz!==false,
anns=db.announcements.filter(shown).filter(a=>session&&(isAdmin||a.target==="الكل"||(me&&a.groupId===me.groupId)||(myT&&(a.target==="المعلمين"||vGroups.some(g=>g.id===a.groupId))))).slice().reverse();
function register(){if(!form.name||!form.phone||!form.password||form.password.length<4)return setMsg("اكتب الاسم والتليفون وكلمة سر 4 حروف على الأقل");
if(db.students.some(s=>s.phone===form.phone.trim()))return setMsg("رقم التليفون مسجل قبل كده");
add("students",{name:norm(form.name),phone:form.phone.trim(),age:+form.age||12,address:form.address||"",guardianJob:form.guardianJob||"",juz:+form.juz||0,password:form.password,groupId:+form.groupId||db.groups[0]?.id||0,status:"pending"});setMsg("وصل طلبك للمشرف")}
function addStudent(p){const n=form[p+"Name"],ph=form[p+"Phone"],pw=form[p+"Password"];
if(!n||!ph||!pw)return setMsg("اكتب الاسم والتليفون وكلمة المرور");
if(db.students.some(s=>s.phone===ph.trim()))return setMsg("رقم التليفون مسجل قبل كده");
add("students",{name:norm(n),phone:ph.trim(),age:+form[p+"Age"]||12,address:form[p+"Address"]||"",guardianJob:form[p+"GuardianJob"]||"",juz:+form[p+"Juz"]||0,groupId:+form[p+"GroupId"]||vGroups[0]?.id||0,password:pw,status:"approved"});setMsg(`اتضاف ${norm(n)} ۞`)}
function login(){const type=form.loginType||"طالب",n=norm(form.loginName);
if(type==="مدير"){if(form.loginPassword!==(db.adminPassword||ADMIN_PASSWORD))return setMsg("كلمة سر المدير غلط");setSession({type:"admin",id:0})}
else if(type==="معلم"){const f=db.teachers.find(t=>norm(t.name)===n&&t.phone===form.loginPhone&&t.password===form.loginPassword);if(!f)return setMsg("البيانات غلط");setSession({type:"teacher",id:f.id})}
else{const f=db.students.find(s=>norm(s.name)===n&&s.phone===form.loginPhone&&s.password===form.loginPassword);
if(!f)return setMsg("البيانات غلط");if(f.status==="pending")return setMsg("طلبك عند المشرف");
if(f.status==="rejected")return setMsg("المشرف موافقش");setSession({type:"student",id:f.id})}
setTab("home");setMenu("dashboard");setMsg("")}
function printCert(s,type,reason){const g=gOf(s.groupId),w=open("","_blank");if(!w)return alert("اسمح بفتح النوافذ");
w.document.write(`<html dir="rtl"><head><title>${type}</title><style>@page{size:A4 landscape;margin:10mm}body{font-family:Georgia,serif;color:#0f3d33}.o{border-radius:26px;padding:9px;background:linear-gradient(135deg,#b8860b,#f6e7bd,#17594a,#b8860b)}.c{border:3px double #b8860b;border-radius:20px;padding:22px;text-align:center;background:#fdf6e9}.l{display:flex;gap:16px}.l img{width:92px;height:92px;border-radius:50%;border:3px solid #b8860b;object-fit:cover}h1{font-size:42px;color:#17594a}.n{display:inline-block;min-width:60%;font-size:36px;font-weight:bold;color:#b8860b;border-bottom:3px solid #b8860b}.s{display:flex;gap:18px;margin-top:44px}.s div{flex:1}.role{border-top:2px solid #17594a;font-weight:bold}</style></head><body><div class="o"><div class="c"><div class="l"><div><img src="${location.origin}/12345.PNG"><div>مدرسة النور</div></div><div><img src="${location.origin}/26765.PNG"><div>جمعية تنمية المجتمع</div></div></div><h2>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</h2><p>جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم</p><h1>۞ ${type} ۞</h1><p>تتشرف إدارة المدرسة بمنح هذه الشهادة إلى الطالب</p><div class="n">${s.name}</div><p style="font-size:20px">${reason}</p><p>${g?g.name+" | ":""}حفظ ${s.juz} جزء | ${rank(s)} | ${todayText}</p><div class="s"><div><p>&nbsp;</p><div class="role">المشرف العام</div></div><div><p>${title(tOf(g?.teacherId))}</p><div class="role">معلم الحلقة</div></div><div><p>&nbsp;</p><div class="role">مدير المدرسة</div></div></div></div></div><script>onload=()=>setTimeout(()=>print(),400)<\/script></body></html>`);w.document.close()}
const inp=(k,ph,type="text")=>(<input className="i" type={type} placeholder={ph} value={form[k]||""} onChange={e=>set(k,e.target.value)}/>),
expiry=k=>(<div><label style={{fontWeight:"bold"}}>يظهر لحد امتى؟ سيبه فاضي لو على طول</label><input className="i" type="date" value={form[k]||""} onChange={e=>set(k,e.target.value)}/></div>),
pass=(k,ph)=>(<div style={{position:"relative"}}><input className="i" style={{paddingLeft:92}} type={showPass[k]?"text":"password"} placeholder={ph} value={form[k]||""} onChange={e=>set(k,e.target.value)}/>
<button type="button" onClick={()=>setShowPass(v=>({...v,[k]:!v[k]}))} style={{position:"absolute",left:7,top:9,height:40,padding:"0 12px",borderRadius:999,border:"1px solid #c9b98a",background:"#fdf6e9",cursor:"pointer",fontWeight:"bold",fontFamily:"inherit"}}>{showPass[k]?"🙈 إخفاء":"👁️ إظهار"}</button></div>),
sel=(k,opts)=>(<select className="i" value={form[k]||opts[0]} onChange={e=>set(k,e.target.value)}>{opts.map(o=><option key={o} value={o}>{o}</option>)}</select>),
gSel=(k="groupId",groups=db.groups)=>(<select className="i" value={form[k]||groups[0]?.id||""} onChange={e=>set(k,+e.target.value)}>{groups.map(g=><option key={g.id} value={g.id}>{g.name} ({g.days.map(d=>DAYS[d]).join(" و")}) {g.time||""}</option>)}</select>),
sSel=(k="targetStudent")=>(<select className="i" value={form[k]||vStudents[0]?.id||""} onChange={e=>set(k,+e.target.value)}>{vStudents.map(s=><option key={s.id} value={s.id}>{s.name} ({gOf(s.groupId)?.name||""})</option>)}</select>),
tId=()=>+form.targetStudent||vStudents[0]?.id||0,
pdfBtn=(t,h,r)=>(<button className="g" onClick={()=>pdf(t,h,r)}>طباعة / تنزيل PDF</button>),
quickWa=s=>(<div>{[["مقصر في الحفظ",`السلام عليكم، الطالب ${s.name} مقصر في الحفظ في مدرسة النور`],["مقصر في المراجعة",`السلام عليكم، الطالب ${s.name} مقصر في المراجعة`],["كثير الغياب",`السلام عليكم، الطالب ${s.name} غيابه كتر عن حلقات مدرسة النور`],["مقصر في الأحكام",`السلام عليكم، الطالب ${s.name} محتاج يركز في أحكام التجويد`]].map(([l,t])=>(
<a key={l} href={wa(s.phone,t)} target="_blank" rel="noreferrer"><button className="g">واتساب: {l}</button></a>))}</div>),
docsCard=g=>(<div className="c"><h3>▣ مستندات الأحكام والتربوي</h3>
{db.documents.filter(d=>!g||(d.kind==="أحكام"&&g.hasAhkam!==false)||(d.kind==="تربوي"&&g.hasTarbawi!==false)).slice().reverse().map(d=>(
<p key={d.id}><b>{d.kind}: {d.title}</b> ({d.date}) <a href={d.dataUrl} download={d.fileName} target="_blank" rel="noreferrer"><button className="b">فتح / تنزيل</button></a>
{isAdmin&&<button className="d" onClick={()=>del("documents",d.id)}>حذف</button>}</p>))}
{!db.documents.length&&<p>المدير لسه مرفعش مستندات</p>}</div>),
tFields=(p,t)=>(<div><select className="i" value={form[p+"Gender"]??t?.gender??"ذكر"} onChange={e=>set(p+"Gender",e.target.value)}><option>ذكر</option><option>أنثى</option></select>
{[["Residence","محل السكن"],["Qualification","المؤهل الدراسي"],["OtherJob","شغلانة تانية"]].map(([k,ph])=>(
<input key={k} className="i" placeholder={ph} value={form[p+k]??t?.[k[0].toLowerCase()+k.slice(1)]??""} onChange={e=>set(p+k,e.target.value)}/>))}
<input className="i" placeholder="الرقم القومي" value={form[p+"NationalId"]??t?.nationalId??""} onChange={e=>set(p+"NationalId",e.target.value.replace(/\D/g,"").slice(0,14))}/>
<select className="i" value={form[p+"Certified"]??t?.certified??"غير مجاز"} onChange={e=>set(p+"Certified",e.target.value)}><option>مجاز</option><option>غير مجاز</option></select>
<input className="i" placeholder="بيانات الإجازة" value={form[p+"Ijaza"]??t?.ijaza??""} onChange={e=>set(p+"Ijaza",e.target.value)}/></div>),
tData=(p,t)=>({gender:form[p+"Gender"]??t?.gender??"ذكر",residence:form[p+"Residence"]??t?.residence??"",qualification:form[p+"Qualification"]??t?.qualification??"",otherJob:form[p+"OtherJob"]??t?.otherJob??"",nationalId:form[p+"NationalId"]??t?.nationalId??"",certified:form[p+"Certified"]??t?.certified??"غير مجاز",ijaza:form[p+"Ijaza"]??t?.ijaza??""});
function Crud({col,head,fields,can=true,extra}){const list=db[col].slice().reverse();
return(<div><h2>{head}</h2>{pdfBtn(head,fields.map(f=>f[1]).concat("تظهر لحد"),list.map(x=>fields.map(f=>x[f[0]]).concat(x.expiresAt||"على طول")))}
{can&&<div className="c"><h3>{form.editCol===col?"قسم التعديل":"إضافة"}</h3>
{fields.map(([k,l,type,opts])=>type==="record"?<div key={k}><button type="button" className="d" style={{width:"100%",padding:12}} onClick={async()=>{if(window._mr&&window._mr.state==="recording"){window._mr.stop();return}try{const s=await navigator.mediaDevices.getUserMedia({audio:true});window._ch=[];window._mr=new MediaRecorder(s);window._mr.ondataavailable=e=>window._ch.push(e.data);window._mr.onstop=()=>{s.getTracks().forEach(t=>t.stop());const r=new FileReader();r.onload=()=>setForm(f=>({...f,[col+"_"+k]:r.result,_rec:""}));r.readAsDataURL(new Blob(window._ch,{type:window._mr.mimeType||"audio/webm"}))};window._mr.start();setForm(f=>({...f,_rec:col+"_"+k}))}catch(e){alert("اسمح باستخدام الميكروفون")}}}>{form._rec===col+"_"+k?"⏹ إيقاف التسجيل":"🎙️ ابدأ التسجيل"}</button>{String(form[col+"_"+k]||"").startsWith("data:audio")&&<audio controls src={form[col+"_"+k]} style={{width:"100%"}}/>}</div>:opts?sel(col+"_"+k,opts):inp(col+"_"+k,l,type||"text"))}{expiry(col+"_exp")}
<button className="g" style={{width:"100%",padding:12}} onClick={()=>{const row={expiresAt:form[col+"_exp"]||""};
fields.forEach(([k,l,type])=>row[k]=type==="number"?+form[col+"_"+k]||0:form[col+"_"+k]||"");
if(extra)Object.assign(row,extra(row));save(col,row,"اتحفظ ۞")}}>حفظ</button></div>}
{list.map(x=>(<div key={x.id} className="c">{fields.map(([k,l])=>x[k]?(String(x[k]).startsWith("data:audio")?<audio key={k} controls src={x[k]} style={{width:"100%"}}/>:<Row key={k} l={l} v={String(x[k])}/>):null)}
<Row l="تظهر لحد" v={x.expiresAt||"على طول"}/>{!shown(x)&&<span className="badge">انتهى ظهورها</span>}
{can&&<><button className="g" onClick={()=>{const f={};fields.forEach(([k])=>f[col+"_"+k]=x[k]??"");f[col+"_exp"]=x.expiresAt||"";edit(col,x,f)}}>تعديل</button>
<button className="d" onClick={()=>del(col,x.id)}>حذف</button></>}</div>))}
{!list.length&&<div className="c">لسه مفيش حاجة</div>}</div>)}
if(!loaded)return<main className="pg"><style>{CSS}</style>جاري التحميل... ۞</main>;
const header=(<><style>{CSS}</style><div className="hero">
<div style={{display:"flex",gap:18,justifyContent:"center"}}>{[["/12345.PNG","مدرسة النور"],["/26765.PNG","جمعية تنمية المجتمع"]].map(([src,l])=>(
<div key={src} style={{textAlign:"center"}}><img className={spin===src?"spin":"logo"} src={src} alt={l} width="78" height="78"
onClick={()=>{setSpin("");setTimeout(()=>setSpin(src),30)}} style={{borderRadius:"50%",border:"2px solid #b8860b",background:"#fff",objectFit:"cover"}}
onError={e=>e.currentTarget.style.display="none"}/><p style={{fontSize:10,margin:0,color:"#f6e7bd"}}>{l}</p></div>))}</div>
<p style={{color:"#e8c25e",letterSpacing:4}}>۞ ❖ ۞</p><h1 style={{color:"#f6e7bd",fontSize:22}}>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</h1>
<p style={{fontSize:14}}>بالتعاون مع جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم</p>
<p>﴿خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ﴾</p><p style={{fontWeight:"bold"}}>◷ {todayText}</p></div>
{prayer&&<div className="c" style={{textAlign:"center",padding:16}}>
<h3 style={{color:"#0b3d2e"}}>۞ مواقيت الصلاة | محافظة المنيا ۞</h3>
<div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:9}}>
{[["الفجر","Fajr","☾"],["الشروق","Sunrise","☀"],["الظهر","Dhuhr","☀"],["العصر","Asr","◐"],["المغرب","Maghrib","☾"],["العشاء","Isha","✦"]].map(([ar,en,ic])=>(
<div key={en} style={{background:"linear-gradient(180deg,#0b3d2e,#14532d)",border:"1.5px solid #b8860b",borderRadius:18,padding:"10px 4px",color:"#fdf6e9"}}>
<div style={{color:"#e8c25e",fontSize:19}}>{ic}</div><b>{ar}</b>
<div style={{color:"#f6e7bd",fontWeight:"bold"}}>{prayer[en]}</div></div>))}</div></div>}
{session&&<div className="c"><p style={{fontWeight:"bold"}}>{db.groups.filter(g=>g.days.includes(today.getDay())).length?`حلقات النهارده: ${db.groups.filter(g=>g.days.includes(today.getDay())).map(g=>`${g.name} ${g.time||""}`).join("، ")}`:"مفيش حلقات النهارده"}</p>
{db.groups.map(g=><span key={g.id} className="badge">{g.name}: {g.days.map(d=>DAYS[d]).join(" و")} {g.time||""}</span>)}</div>}
{msg&&<div className="c" style={{textAlign:"center",padding:12,fontWeight:"bold"}}>{msg}</div>}</>),
nav=session&&(<nav className="nav">{[["home","⌂ الرئيسية"],["messages","✉ الرسائل"],["mushaf","۞ المصحف"],["adhkar","❀ الأذكار"],["more","❖ المزيد"]].map(([k,l])=>(
<button key={k} className={tab===k?"no":"nb"} onClick={()=>setTab(k)}>{l}</button>))}</nav>),
mushaf=(<div className="c"><h2>۞ المصحف والتلاوات</h2>{sel("reciter",Object.keys(REC))}{sel("listenSurah",SURAHS)}
<audio controls style={{width:"100%"}} src={`${REC[form.reciter||"الحصري"]}${String(SURAHS.indexOf(form.listenSurah||SURAHS[0])+1).padStart(3,"0")}.mp3`}/></div>),
adhkar=(<div className="c"><h2>❀ الأذكار</h2>{ADHKAR.map(([t,c],i)=>{const done=dhikr[i]||0;return(
<div key={i} style={{borderBottom:"1px solid #e5d9b8",padding:"10px 0"}}><p>{t}</p>
<button className={done>=c?"g":"b"} onClick={()=>setDhikr(x=>({...x,[i]:Math.min(c,done+1)}))}>{done>=c?"تم بحمد الله ۞":`عد: ${done}/${c}`}</button></div>)})}</div>),
visitsCard=st=>(<div className="c"><h3>◷ مواعيد الزيارات</h3>
{db.visits.filter(shown).filter(v=>!st||v.target==="الكل"||v.groupId===st.groupId).slice().reverse().map(v=>(
<div key={v.id} style={{borderBottom:"1px solid #f0e8d2",padding:"8px 0"}}><p><b>{v.title}</b> <span className="badge">{v.organizer}</span></p>
<p style={{fontSize:14}}>{v.visitor} | {v.visitDate} {v.visitTime} | {v.place}</p><p style={{fontSize:14}}>{v.purpose}</p></div>))}
{!db.visits.filter(shown).length&&<p>لسه مفيش زيارات</p>}</div>),
eventsCard=st=>(<div className="c"><h3>✦ الرحلات والحفلات</h3>
{db.events.filter(shown).filter(ev=>!st||ev.target==="الكل"||ev.groupId===st.groupId).slice().reverse().map(ev=>{
const su=db.eventSignups.filter(x=>x.eventId===ev.id),joined=st&&su.some(x=>x.studentId===st.id),full=ev.seats&&su.length>=ev.seats;
return(<div key={ev.id} style={{border:"1px solid #e3ddcf",borderRadius:16,padding:13,marginTop:10}}>
<p><b>{ev.type}: {ev.title}</b> <span className="badge">{ev.organizer}</span></p>
<p style={{fontSize:14}}>{ev.eventDate} {ev.eventTime} | {ev.place} | {ev.fee||"بدون اشتراك"} | المسجلين {su.length}{ev.seats?`/${ev.seats}`:""}</p>
{ev.notes&&<p style={{fontSize:14}}>{ev.notes}</p>}
{st&&<button className={joined||full?"g":"b"} disabled={joined||full} onClick={()=>{upsert("eventSignups",{eventId:ev.id,studentId:st.id},{name:st.name});setMsg(`اتسجلت في ${ev.title} ۞`)}}>{joined?"انت مسجل ۞":full?"الأماكن كملت":"سجل اسمي"}</button>}
</div>)})}{!db.events.filter(shown).length&&<p>لسه مفيش رحلات ولا حفلات</p>}</div>);
if(!session)return(<main className="pg">{header}
<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
{[["۩","الإعلانات","آخر أخبار المدرسة"],["◎","الريكوردات","تسجيلات المعلمين"],["؟","الاختبارات","مسابقات ونقاط"],["۞","الشهادات","تكريم الحفظة"]].map(([ic,t,d])=>(
<button key={t} type="button" className="c" style={{margin:0,padding:18,textAlign:"center",cursor:"pointer",fontFamily:"inherit"}}
onClick={()=>setMsg("سجل دخولك الأول عشان تفتح "+t)}>
<div style={{width:56,height:56,margin:"0 auto 8px",borderRadius:"50%",background:"linear-gradient(180deg,#1b6b4a,#0b3d2e)",border:"2px solid #b8860b",color:"#e8c25e",display:"flex",alignItems:"center",justifyContent:"center",fontSize:27}}>{ic}</div>
<b style={{fontSize:19,color:"#0b3d2e"}}>{t}</b><div style={{fontSize:14,color:"#6b5a2a"}}>{d}</div></button>))}</div>
<div className="c"><h2>۩ تسجيل الدخول</h2>
<div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:9,marginBottom:10}}>
{[["طالب","۞"],["معلم","✒"],["مدير","❖"]].map(([t,ic])=>(
<button key={t} type="button" className={(form.loginType||"طالب")===t?"g":"b"} style={{margin:0,padding:"14px 4px",fontSize:17}} onClick={()=>set("loginType",t)}>
<div style={{fontSize:24}}>{ic}</div>دخول {t}</button>))}</div>
{(form.loginType||"طالب")!=="مدير"&&inp("loginName",(form.loginType||"طالب")==="معلم"?"اسم المعلم":"اسم الطالب")}
{(form.loginType||"طالب")!=="مدير"&&inp("loginPhone","رقم التليفون","tel")}{pass("loginPassword","كلمة المرور")}
<button className="b" style={{width:"100%",padding:13}} onClick={login}>دخول ۞</button></div>
<div className="c"><h2>✦ تسجيل طالب جديد</h2>{inp("name","اسم الطالب الثلاثي")}{inp("phone","رقم ولي الأمر","tel")}
<div className="g2"><div>{inp("age","العمر","number")}</div><div>{inp("juz","حافظ كام جزء؟","number")}</div></div>
{inp("address","محل السكن")}{inp("guardianJob","شغل ولي الأمر")}
{db.groups.length>0&&gSel("groupId")}{pass("password","اعمل كلمة مرور")}
<button className="g" style={{width:"100%",padding:13}} onClick={register}>إرسال طلب الانضمام</button></div></main>);
if(me){const g=gOf(me.groupId),hw=db.homework.filter(h=>h.studentId===me.id).at(-1),
grades=dedupe(db.evaluations,e=>e.studentId+"|"+e.date).filter(e=>e.studentId===me.id),lg=grades.at(-1),
pts=dedupe(db.answers,a=>a.studentId+"|"+a.questionId).filter(a=>a.studentId===me.id).reduce((n,a)=>n+a.points,0),
present=reg(me,db).present,place=[...approved].sort((a,b)=>b.juz-a.juz).findIndex(s=>s.id===me.id)+1,
nextIn=g?.days.length?Math.min(...g.days.map(d=>(d-today.getDay()+7)%7)):null,
nextDate=nextIn===null?null:new Date(today.getFullYear(),today.getMonth(),today.getDate()+nextIn),
missions=[["listen","اسمع وردك وردد ورا الشيخ"],["memorize",hw?`احفظ: ${hw.memorization}`:"احفظ 5 آيات"],["review",hw?`راجع: ${hw.review}`:"راجع آخر سورة"],["adhkar","قول أذكارك"],["quiz","حل المسابقة لو موجودة"]],
lastDate=[...db.attendance.filter(a=>a.groupId===me.groupId).map(a=>a.date),...db.recitations.filter(r=>r.groupId===me.groupId).map(r=>r.date)].at(-1),
myAtt=db.attendance.filter(a=>a.studentId===me.id&&a.date===lastDate).at(-1);
return(<main className="pg">{header}{tab==="home"&&<>
<div style={{borderRadius:"56px 56px 22px 22px",padding:20,marginBottom:12,color:"#fdf6e9",textAlign:"center",border:"2px solid #b8860b",background:"linear-gradient(150deg,#0f3d33,#1d6a55,#0f3d33)"}}>
<div className="floaty" style={{width:72,height:72,margin:"0 auto",borderRadius:"50% 50% 50% 12px",background:"linear-gradient(135deg,#e8c25e,#b8860b)",color:"#0f3d33",display:"flex",alignItems:"center",justifyContent:"center",fontSize:34,fontWeight:"bold"}}>{me.name.trim()[0]}</div>
<h2>أهلا ببطل القرآن {me.name}</h2><p style={{color:"#f6e7bd"}}>{rank(me)} ۞ {g?.name||""}</p>
<p>معلمك: {title(tOf(g?.teacherId))||"—"}</p><p>{nextDate?`حلقتك الجاية: ${dText(nextDate)} ${g?.time||""}`:"اسأل معلمك عن ميعادك"}</p>
<div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8}}>
{[[`${me.juz}/30`,"أجزاء"],[pts,"نقطة"],[present,"حضور"],[`#${place}`,"ترتيبك"]].map(([v,l])=>(
<div key={l} style={{background:"rgba(253,246,233,.15)",borderRadius:14,padding:9}}><div style={{fontSize:19,fontWeight:"bold",color:"#f6e7bd"}}>{v}</div><div style={{fontSize:12}}>{l}</div></div>))}</div>
<p style={{fontWeight:"bold"}}>رحلتك للختمة: {Math.round(me.juz/30*100)}٪</p>
<div style={{background:"rgba(253,246,233,.25)",borderRadius:999,height:18,overflow:"hidden"}}><div style={{width:`${me.juz/30*100}%`,height:"100%",background:"linear-gradient(90deg,#b8860b,#f6e7bd)"}}/></div>
{db.meetLink&&<a href={db.meetLink} target="_blank" rel="noreferrer"><button className="g">ادخل الحلقة الأونلاين</button></a>}</div>
<div className="c"><h3>✦ مهمة النهارده ({missions.filter(([k])=>mission[k]).length}/{missions.length})</h3>
{missions.map(([k,l])=>(<label key={k} style={{display:"block",padding:"11px 13px",marginBottom:8,borderRadius:14,background:mission[k]?"#e6f0ea":"#fffaf0",textDecoration:mission[k]?"line-through":"none"}}>
<input type="checkbox" checked={!!mission[k]} onChange={e=>setMission(m=>({...m,[k]:e.target.checked}))}/> {l}</label>))}
<button className="b" onClick={()=>setTab("mushaf")}>المصحف</button><button className="g" onClick={()=>setTab("adhkar")}>الأذكار</button></div>
  <div className="c"><h3 style={{textAlign:"center",color:"#0b3d2e"}}>✦ أقسامي ✦</h3>
<div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:9}}>
{[["✧","درجاتي","درجاتي"],["◎","تسجيلات المعلم","تسجيلات المعلم"],["؟","المسابقات","المسابقات"],
["▣","مستنداتي","مستندات الأحكام"],["◷","آخر حلقة","آخر حلقة"],["❦","وردي","وردي"],
["◷","الزيارات","مواعيد الزيارات"],["✦","الرحلات والحفلات","الرحلات والحفلات"],["۩","لوحة التكريم","لوحة التكريم"]].map(([ic,t,q])=>(
<button key={t} type="button" onClick={()=>{const e=[...document.querySelectorAll("h3")].find(x=>x.textContent.includes(q));e&&e.scrollIntoView({behavior:"smooth",block:"start"})}}
style={{borderRadius:20,padding:"14px 4px",cursor:"pointer",fontFamily:"inherit",fontWeight:"bold",fontSize:15,color:"#0b3d2e",
background:"linear-gradient(180deg,#fffdf6,#fdf6e9)",border:"1.5px solid #c9b98a",boxShadow:"0 6px 16px rgba(90,70,20,.14)"}}>
<div style={{fontSize:25,color:"#b8860b"}}>{ic}</div>{t}</button>))}
<button type="button" onClick={()=>setTab("messages")} style={{borderRadius:20,padding:"14px 4px",cursor:"pointer",fontFamily:"inherit",fontWeight:"bold",fontSize:15,color:"#0b3d2e",background:"linear-gradient(180deg,#fffdf6,#fdf6e9)",border:"1.5px solid #c9b98a"}}>
<div style={{fontSize:25,color:"#b8860b"}}>✉</div>رسائلي</button>
<button type="button" onClick={()=>setTab("mushaf")} style={{borderRadius:20,padding:"14px 4px",cursor:"pointer",fontFamily:"inherit",fontWeight:"bold",fontSize:15,color:"#0b3d2e",background:"linear-gradient(180deg,#fffdf6,#fdf6e9)",border:"1.5px solid #c9b98a"}}>
<div style={{fontSize:25,color:"#b8860b"}}>۞</div>المصحف</button>
<button type="button" onClick={()=>setTab("adhkar")} style={{borderRadius:20,padding:"14px 4px",cursor:"pointer",fontFamily:"inherit",fontWeight:"bold",fontSize:15,color:"#0b3d2e",background:"linear-gradient(180deg,#fffdf6,#fdf6e9)",border:"1.5px solid #c9b98a"}}>
<div style={{fontSize:25,color:"#b8860b"}}>❀</div>الأذكار</button>
</div></div>
<div className="c"><h3>✧ درجاتي {lg?`| ${lg.date}`:""}</h3>
<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))",gap:10}}>
<Grade l="الحفظ" v={lg?.memorization} c="#e6f0ea"/><Grade l="المراجعة" v={lg?.review} c="#fdf6e9"/>
{g?.hasTarbawi!==false&&<Grade l="التربوية" v={lg?.behavior} c="#f6e8ec"/>}
{g?.hasAhkam!==false&&<Grade l="الأحكام" v={lg?.ahkam} c="#e8eef2"/>}</div>
{grades.slice().reverse().map(e=>(<p key={e.id} style={{fontSize:14,borderBottom:"1px solid #eee5cf"}}>{e.date} | حفظ {e.memorization}/10 | مراجعة {e.review}/10 {e.notes}</p>))}</div>
{docsCard(g)}
<div className="c"><h3>◷ آخر حلقة</h3>{lastDate?<><p><b>{lastDate}</b> | حضورك: {myAtt?myAtt.status:"مش متسجل"}</p>
<p>زمايلك سمعوا: {[...new Set(db.recitations.filter(r=>r.groupId===me.groupId&&r.date===lastDate).map(r=>r.surah))].join("، ")||"لسه"}</p>
{db.board.filter(shown).filter(b=>(b.groupId===me.groupId||b.groupId===0)&&b.date===lastDate).map(b=>(<div key={b.id}><p><b>السبورة: {b.title}</b></p><p>{b.body}</p></div>))}
</>:<p>لسه مفيش حلقة</p>}</div>
<div className="c"><h3>❦ وردي</h3>{hw?<><p><b>الحفظ:</b> {hw.memorization}</p><p><b>المراجعة:</b> {hw.review}</p><p>{hw.notes}</p></>:<p>كمل 5 آيات بإتقان</p>}</div>
<div className="c"><h3>◉ تسجيلات المعلم</h3>
{db.voiceNotes.filter(shown).filter(v=>v.studentId===me.id||v.groupId===0||v.groupId===me.groupId).slice().reverse().map(v=>(
<div key={v.id}><p><b>{v.kind}: {v.title}</b> ({v.date})</p><audio controls style={{width:"100%"}} src={aLink(v.link)}/></div>))}</div>
<div className="c"><h3>؟ المسابقات</h3>
{db.quiz.filter(shown).filter(q=>(!q.scope||q.scope==="عام"||+q.scope===me.groupId)&&!db.answers.some(a=>a.studentId===me.id&&a.questionId===q.id)).map(q=>(
<div key={q.id}><p><b>{q.question}</b> ({q.points} نقطة) {!q.scope||q.scope==="عام"?"| عامة":`| خاصة: ${gOf(+q.scope)?.name||""}`}</p>
{[q.option1,q.option2,q.option3].map(o=>(<button key={o} className="b" onClick={()=>{const ok=o===q.answer;upsert("answers",{studentId:me.id,questionId:q.id},{correct:ok,points:ok?q.points:0});setMsg(ok?`صح، كسبت ${q.points} ۞`:`مش صح، الإجابة: ${q.answer}`)}}>{o}</button>))}</div>))}</div>
{visitsCard(me)}{eventsCard(me)}
<div className="c"><h3>۩ لوحة التكريم</h3>
{[...approved].sort((a,b)=>b.juz-a.juz).slice(0,10).map((s,i)=>(<p key={s.id} style={s.id===me.id?{background:"#fdf6e9",borderRadius:11,padding:"5px 9px",fontWeight:"bold"}:{}}>{i+1}. {s.name}: {s.juz} جزء {rank(s)}</p>))}</div>
</>}
{tab==="messages"&&(<div className="c"><h2>✉ الرسائل</h2>
{db.board.filter(shown).filter(b=>b.groupId===0||b.groupId===me.groupId).slice().reverse().map(b=>(<div key={b.id}><h4>❦ {b.title}</h4><p>{b.body}</p></div>))}
{db.messages.filter(m=>m.studentId===me.id||m.groupId===0||m.groupId===me.groupId).slice().reverse().map(m=>(
<p key={m.id}><b>{m.sender==="student"?"أنا":"المعلم"}:</b> {m.body}</p>))}{inp("myMessage","ابعت رسالة للمعلم")}
<button className="b" onClick={()=>{if(form.myMessage)add("messages",{sender:"student",studentId:me.id,groupId:me.groupId,body:form.myMessage});set("myMessage","")}}>إرسال</button></div>)}
{tab==="mushaf"&&mushaf}{tab==="adhkar"&&adhkar}
{tab==="more"&&(<div className="c"><h2>❖ المزيد</h2><p>أيام حلقتك: {g?`${g.days.map(d=>DAYS[d]).join(" و")} ${g.time||""}`:""}</p>
{QUOTES.map(t=><p key={t}>{t}</p>)}<button className="d" onClick={()=>setSession(null)}>خروج</button></div>)}{nav}</main>)}
const tiles=[["dashboard","❖ لوحة التحكم"],["session","◉ الحضور والتسميع"],["studentDb","▣ قاعدة بيانات الطلاب"],
...(isAdmin?[["teacherDb","▣ قاعدة بيانات المعلمين"]]:[["myProfile","✦ بياناتي الشخصية"]]),
["visits","◷ الزيارات"],["events","✦ الرحلات والحفلات"],["requests",`✉ الطلبات ${pending.length?`(${pending.length})`:""}`],
["students",isAdmin?"☰ إدارة الطلاب":"☰ طلاب مجموعتي"],["certificates","۩ الشهادات"],["homework","❦ الواجب"],
["voice","◎ ريكوردات"],["quiz","؟ المسابقات"],["board","✒ السبورة"],["messages","✉ الرسائل"],["announcements","۩ إعلانات وامتحانات"],
...(isAdmin?[["documents","▣ مستندات"],["manage","⚙ معلمين ومجموعات"],["meet","▣ أونلاين"]]:[])],
sgId=+form.sessionGroup||vGroups[0]?.id||0,sg=gOf(sgId),sStudents=vStudents.filter(s=>s.groupId===sgId),
sDateISO=form.sessionDate||iso(today),sDate=new Date(sDateISO+"T12:00:00"),sDateText=dText(sDate),
isSessionDay=!!sg&&sg.days.includes(sDate.getDay()),
gDates=sg?Array.from({length:21},(_,i)=>new Date(today.getFullYear(),today.getMonth(),today.getDate()-7+i)).filter(d=>sg.days.includes(d.getDay())):[],
certS=sOf(+form.certStudent||vStudents[0]?.id||0),certG=certS?gOf(certS.groupId):null,
certType=form.certType||"شهادة تكريم",certReason=form.certReason||(certS?`لتميزه في حفظ القرآن الكريم، وقد أتم حفظ ${certS.juz} جزء، سائلين الله أن يجعله من أهل القرآن وخاصته`:""),
targetGroup=name=>db.groups.find(g=>g.name===name),
attU=dedupe(db.attendance,a=>a.studentId+"|"+a.date),recU=dedupe(db.recitations,a=>a.studentId+"|"+a.date),
evalU=dedupe(db.evaluations,a=>a.studentId+"|"+a.date),tAttU=dedupe(db.teacherAttendance,a=>a.teacherId+"|"+a.date),
depU=dedupe(db.departures,a=>a.studentId+"|"+a.date),ansU=dedupe(db.answers,a=>a.studentId+"|"+a.questionId);
return(<main className="pg">{header}{tab==="home"&&<>
<div className="c" style={{padding:"12px 10px",background:"linear-gradient(160deg,#0f3d33,#1a6350)",border:"1px solid #b8860b"}}>
<div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
<img src="/12345.PNG" alt="" width="44" height="44" style={{borderRadius:"50%",border:"2px solid #b8860b",background:"#fff",objectFit:"cover"}} onError={e=>e.currentTarget.style.display="none"}/>
<img src="/26765.PNG" alt="" width="44" height="44" style={{borderRadius:"50%",border:"2px solid #b8860b",background:"#fff",objectFit:"cover"}} onError={e=>e.currentTarget.style.display="none"}/>
<div style={{color:"#fdf6e9"}}><b style={{fontSize:18}}>حلقات النور</b>
<div style={{fontSize:13}}>{isAdmin?"المدير: كل المجموعات":`${title(myT)}: مجموعاتك بس`}</div></div>
<button className="d" style={{marginRight:"auto"}} onClick={()=>setSession(null)}>خروج</button></div>
<div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:9}}>
{tiles.map(([k,l])=>{const n=k==="requests"?pending.length:k==="messages"?db.messages.length:k==="announcements"?anns.length:0;
return(<button key={k} type="button" onClick={()=>{setMenu(k);setForm(f=>({...f,editCol:"",editId:0}))}}
style={{position:"relative",borderRadius:20,padding:"14px 4px",cursor:"pointer",fontFamily:"inherit",fontWeight:"bold",fontSize:15,
background:menu===k?"linear-gradient(180deg,#f0cd6b,#c9971c)":"linear-gradient(180deg,#fffdf6,#fdf6e9)",
color:"#0b3d2e",border:menu===k?"2px solid #8a6d1f":"1.5px solid #c9b98a",boxShadow:"0 6px 16px rgba(90,70,20,.14)"}}>
{n>0&&<span style={{position:"absolute",top:-7,left:-4,background:"#b91c1c",color:"#fff",borderRadius:999,minWidth:24,height:24,display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:13,padding:"0 6px"}}>{n}</span>}
<div style={{fontSize:25,color:"#b8860b"}}>{l.split(" ")[0]}</div>{l.split(" ").slice(1).join(" ")}</button>)})}</div></div>

{menu==="dashboard"&&(()=>{const days14=Array.from({length:14},(_,i)=>new Date(today.getFullYear(),today.getMonth(),today.getDate()-13+i)),
series=days14.map(d=>{const t=dText(d);return{label:`${d.getDate()}/${d.getMonth()+1}`,total:attU.filter(a=>a.date===t).length+recU.filter(r=>r.date===t).length+evalU.filter(e=>e.date===t).length+ansU.filter(a=>a.date===t).length+db.messages.filter(m=>m.date===t).length}}),
maxY=Math.max(5,...series.map(x=>x.total)),pts=series.map((x,i)=>`${20+i*300/13},${150-x.total/maxY*125}`).join(" "),
activeS=new Set([...attU.map(a=>a.studentId),...ansU.map(a=>a.studentId)]).size,
activeT=new Set(tAttU.map(a=>a.teacherId)).size,
sRate=approved.length?Math.round(activeS/approved.length*100):0,tRate=db.teachers.length?Math.round(activeT/db.teachers.length*100):0,
gStats=(isAdmin?db.groups:vGroups).map(g=>{const ss=approved.filter(s=>s.groupId===g.id),ids=ss.map(s=>s.id),att=attU.filter(a=>ids.includes(a.studentId)),
present=att.filter(a=>a.status==="حاضر").length,absent=att.filter(a=>a.status==="غائب").length,excused=att.filter(a=>a.status==="معتذر").length,
rec=recU.filter(r=>ids.includes(r.studentId)).length,gr=evalU.filter(e=>ids.includes(e.studentId)),
avg=gr.length?Math.round(gr.reduce((n,e)=>n+e.memorization+e.review,0)/(gr.length*2)*10)/10:0,
qp=ansU.filter(a=>ids.includes(a.studentId)).reduce((n,a)=>n+a.points,0),
hw=db.homework.filter(h=>ids.includes(h.studentId)).length,bd=db.board.filter(b=>b.groupId===g.id).length,vc=db.voiceNotes.filter(v=>v.groupId===g.id).length;
return{g,n:ss.length,present,absent,excused,rec,avg,qp,hw,bd,vc,score:present*2+rec*3+hw*2+bd*2+vc*2+qp+Math.round(avg*5)-absent*2,rate:ss.length?Math.min(100,Math.round((present+rec+hw)/(ss.length*6)*100)):0}}).sort((a,b)=>b.score-a.score),
stStats=vStudents.map(s=>({s,...reg(s,db),points:ansU.filter(a=>a.studentId===s.id).reduce((n,a)=>n+a.points,0)})),
mostP=[...stStats].sort((a,b)=>b.present-a.present).slice(0,5),mostA=[...stStats].sort((a,b)=>b.absent-a.absent).filter(x=>x.absent).slice(0,5),
mostE=[...stStats].sort((a,b)=>b.excused-a.excused).filter(x=>x.excused).slice(0,5),
diligent=[...stStats].sort((a,b)=>(b.s.juz*3+b.present+b.points)-(a.s.juz*3+a.present+a.points)).slice(0,5),
bar=(l,v,c)=>(<div style={{margin:"8px 0"}}><div style={{display:"flex",justifyContent:"space-between",fontWeight:"bold"}}><span>{l}</span><span>{v}٪</span></div>
<div style={{background:"#eee5cf",borderRadius:999,height:16,overflow:"hidden"}}><div style={{width:v+"%",height:"100%",background:c}}/></div></div>),
allDays=[...new Set([...attU.map(a=>a.date),...recU.map(r=>r.date),...evalU.map(e=>e.date),...tAttU.map(a=>a.date)])].slice(-14).reverse();
return(<><h2>❖ لوحة تحكم {isAdmin?"المدير":"المعلم"} التفاعلية، بيانات صحيحة 100%</h2>
{isAdmin&&<div className="c" style={{border:"2px solid #b8860b",background:"#fdf6e9"}}>
<h3>⚙ تصفير واسترجاع وتدقيق لوحة التحكم</h3>
<p style={{fontSize:14}}>التصفير بيخلي الحضور والغياب والأعذار والتسميع والدرجات والنقط والرسائل والواجب صفر وبيحتفظ بنسخة للاسترجاع. الطلاب والمعلمين والمجموعات مش هيتمسوا.</p>
<button className="d" style={{padding:12}} onClick={resetDashboard}>تصفير لوحة التحكم</button>
<button className="g" style={{padding:12}} disabled={!db.archive} onClick={restoreDashboard}>{db.archive?`استرجاع آخر تصفير (${db.archive.at})`:"مفيش حاجة للاسترجاع"}</button>
<button className="b" style={{padding:12}} onClick={auditDashboard}>تدقيق وتصحيح البيانات 100%</button>
{(db.resetLog||[]).slice().reverse().slice(0,5).map(x=>(<p key={x.id} style={{fontSize:14}}>◷ {x.action} | {x.date} {x.time}</p>))}</div>}
<div className="c"><h3>◷ متابعة يوم بيوم، اللي اتسجل فعلاً</h3>
{allDays.map(day=>{const att=attU.filter(a=>a.date===day);return(<div key={day} style={{borderBottom:"1px solid #eee5cf",padding:"8px 0"}}>
<p><b>{day}</b></p><p style={{fontSize:14}}>حاضر {att.filter(a=>a.status==="حاضر").length} | غائب {att.filter(a=>a.status==="غائب").length} | معتذر {att.filter(a=>a.status==="معتذر").length} | انصراف {depU.filter(x=>x.date===day).length} | تسميع {recU.filter(x=>x.date===day).length} | درجات {evalU.filter(x=>x.date===day).length} | حضور معلمين {tAttU.filter(x=>x.date===day&&x.status==="حاضر").length} | رسائل {db.messages.filter(x=>x.date===day).length} | إجابات {ansU.filter(x=>x.date===day).length}</p></div>)})}
{!attU.length&&!recU.length&&<p>لسه مفيش حاجة اتسجلت، كل الأرقام صفر</p>}
{pdfBtn("متابعة يوم بيوم",["اليوم","حاضر","غائب","معتذر","انصراف","تسميع","درجات"],allDays.map(day=>{const att=attU.filter(a=>a.date===day);
return[day,att.filter(a=>a.status==="حاضر").length,att.filter(a=>a.status==="غائب").length,att.filter(a=>a.status==="معتذر").length,depU.filter(x=>x.date===day).length,recU.filter(x=>x.date===day).length,evalU.filter(x=>x.date===day).length]}))}</div>
<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>
{[["☰",vStudents.length,"الطلاب",pending.length?`${pending.length} طلب`:"لا طلبات"],["✓",attU.filter(a=>a.date===todayText&&a.status==="حاضر").length,"حاضرون اليوم",`غائب ${attU.filter(a=>a.date===todayText&&a.status==="غائب").length}`],
["۞",recU.filter(r=>r.date===todayText).length,"تسميعات اليوم",`الإجمالي ${recU.length}`],["✦",Math.round((sRate+tRate)/2)+"٪","نسبة التفاعل",`${series.reduce((n,x)=>n+x.total,0)} حركة / 14 يوم`]].map(([i,v,l,n])=>(
<div key={l} className="c" style={{marginBottom:0,textAlign:"center"}}><div>{i}</div><div style={{fontSize:30,fontWeight:"bold"}}>{v}</div><b>{l}</b><div style={{fontSize:12}}>{n}</div></div>))}</div>
<div className="c"><h3>◷ مؤشر التفاعل آخر 14 يوم</h3><p style={{fontSize:13}}>السيني: الأيام | الصادي: الحركات</p>
<svg viewBox="0 0 340 185" style={{width:"100%",background:"#fffdf7",border:"1px solid #e6dfcd",borderRadius:16}}>
{[0,1,2,3,4].map(i=>(<g key={i}><line x1="20" y1={150-i*31} x2="320" y2={150-i*31} stroke="#eee5cf"/><text x="2" y={154-i*31} fontSize="9">{Math.round(maxY*i/4)}</text></g>))}
<line x1="20" y1="25" x2="20" y2="150" stroke="#b8860b" strokeWidth="2"/><line x1="20" y1="150" x2="320" y2="150" stroke="#b8860b" strokeWidth="2"/>
<polyline points={pts} fill="none" stroke="#17594a" strokeWidth="3"/>
{series.map((x,i)=>(<g key={i}><circle cx={20+i*300/13} cy={150-x.total/maxY*125} r="4" fill="#b8860b"/><text x={14+i*300/13} y="168" fontSize="8">{x.label}</text><text x={15+i*300/13} y={140-x.total/maxY*125} fontSize="9" fontWeight="bold">{x.total}</text></g>))}
</svg>{bar("اشتراك الطلاب",sRate,"linear-gradient(90deg,#17594a,#2e9e7b)")}{bar("اشتراك المعلمين",tRate,"linear-gradient(90deg,#b8860b,#e8c25e)")}
<p style={{fontSize:14}}>طلاب نشطين {activeS}/{approved.length} | معلمين نشطين {activeT}/{db.teachers.length}</p></div>
{gStats[0]&&<div className="c" style={{textAlign:"center",background:"linear-gradient(135deg,#fdf6e9,#f6e7bd)",border:"2px solid #b8860b"}}>
<h3>۩ أكتر مجموعة إنجازاً</h3><p style={{fontSize:24,fontWeight:"bold",color:"#17594a"}}>{gStats[0].g.name}</p>
<p>{title(tOf(gStats[0].g.teacherId))} | نقاط {gStats[0].score} | تفاعل {gStats[0].rate}٪ | متوسط {gStats[0].avg}/10</p></div>}
<div className="c"><h3>☰ المجموعات وتفاعلها</h3>
{gStats.map((x,i)=>(<div key={x.g.id} style={{borderBottom:"1px solid #eee5cf",padding:"10px 0"}}>
<p><b>{i+1}. {x.g.name}</b> | {title(tOf(x.g.teacherId))} | {x.n} طالب | نقاط {x.score}</p>
{bar("مؤشر التفاعل",x.rate,"linear-gradient(90deg,#17594a,#e8c25e)")}
<p style={{fontSize:14}}>حاضر {x.present} | غائب {x.absent} | معتذر {x.excused} | تسميع {x.rec} | واجب {x.hw} | سبورة {x.bd} | ريكورد {x.vc} | متوسط {x.avg}/10</p></div>))}
{pdfBtn("تفاعل المجموعات",["الترتيب","المجموعة","المعلم","الطلاب","التفاعل٪","النقاط","حاضر","غائب","معتذر","تسميع","المتوسط"],gStats.map((x,i)=>[i+1,x.g.name,title(tOf(x.g.teacherId)),x.n,x.rate,x.score,x.present,x.absent,x.excused,x.rec,x.avg]))}</div>
<div className="c"><h3>✓ الأكثر حضوراً</h3>{mostP.map(x=>(<p key={x.s.id}><b>{x.s.name}</b> | {gOf(x.s.groupId)?.name} | {x.present} مرة</p>))}</div>
<div className="c"><h3>! الأكثر غياباً</h3>
{mostA.map(x=>(<div key={x.s.id} style={{borderBottom:"1px solid #eee5cf",padding:"9px 0"}}>
<p><b>{x.s.name}</b> | غاب {x.absent} | حضر {x.present}</p>
<a href={wa(x.s.phone,`السلام عليكم، الطالب ${x.s.name} تغيب عن حلقات مدرسة النور ${x.absent} مرة، نرجو المتابعة`)} target="_blank" rel="noreferrer"><button className="g">شكوى واتساب</button></a>
<a href={wa(x.s.phone,`إنذار من إدارة مدرسة النور: الطالب ${x.s.name} كثير الغياب، غاب ${x.absent} مرة. نرجو التواصل والالتزام بالحضور`)} target="_blank" rel="noreferrer"><button className="d">إنذار واتساب</button></a></div>))}
{!mostA.length&&<p>مفيش غياب ۞</p>}</div>
<div className="c"><h3>◷ أصحاب الأعذار</h3>{mostE.map(x=>(<p key={x.s.id}><b>{x.s.name}</b> | معتذر {x.excused} مرة</p>))}{!mostE.length&&<p>مفيش أعذار</p>}</div>
<div className="c"><h3>۩ المجتهدون</h3>
{diligent.map((x,i)=>(<div key={x.s.id} style={{borderBottom:"1px solid #eee5cf",padding:"9px 0"}}>
<p>{i+1}. <b>{x.s.name}</b> | {x.s.juz} جزء | حضر {x.present} | نقط {x.points} | {rank(x.s)}</p>
<a href={wa(x.s.phone,`نبارك تميز الطالب ${x.s.name} في مدرسة النور، حفظ ${x.s.juz} جزء ۞`)} target="_blank" rel="noreferrer"><button className="b">تكريم واتساب</button></a>
<button className="g" onClick={()=>{setMenu("certificates");set("certStudent",x.s.id)}}>شهادة تكريم</button></div>))}
{pdfBtn("أفضل الطلاب",["الترتيب","الاسم","المجموعة","الأجزاء","الحضور","الغياب","الأعذار","النقط"],diligent.map((x,i)=>[i+1,x.s.name,gOf(x.s.groupId)?.name,x.s.juz,x.present,x.absent,x.excused,x.points]))}</div>
{isAdmin&&<div className="c"><h3>✦ تفاعل المعلمين</h3>
{db.teachers.map(t=>{const r=tAttU.filter(a=>a.teacherId===t.id),gs=db.groups.filter(g=>g.teacherId===t.id);
return(<p key={t.id}><b>{title(t)}</b> | حاضر {r.filter(a=>a.status==="حاضر").length} | غائب {r.filter(a=>a.status==="غائب").length} | إجازة {r.filter(a=>a.status==="إجازة").length} | سبورة {db.board.filter(b=>gs.some(g=>g.id===b.groupId)).length} | ريكورد {db.voiceNotes.filter(v=>gs.some(g=>g.id===v.groupId)).length}</p>)})}</div>}
{visitsCard(null)}{eventsCard(null)}{docsCard(null)}</>)})()}

{menu==="studentDb"&&(<div><h2>▣ قاعدة بيانات الطلاب</h2>
<p style={{fontSize:14}}>{isAdmin?"كل الطلاب":"طلاب مجموعاتك بس"} | إضافة وقسم تعديل وحذف</p>
{pdfBtn("قاعدة بيانات الطلاب",["الاسم","العمر","المجموعة","المعلم","الأيام","الميعاد","الأجزاء","التليفون","السكن","شغل ولي الأمر","حضور","غياب"],
vStudents.map(s=>{const g=gOf(s.groupId),r=reg(s,db);return[s.name,s.age,g?.name,title(tOf(g?.teacherId)),g?.days.map(d=>DAYS[d]).join(" و"),g?.time,s.juz,s.phone,s.address,s.guardianJob,r.present,r.absent]}))}
<div className="c"><h3>➕ إضافة طالب</h3>{inp("dbName","اسم الطالب")}{inp("dbPhone","رقم ولي الأمر","tel")}
<div className="g2"><div>{inp("dbAge","العمر","number")}</div><div>{inp("dbJuz","الأجزاء","number")}</div></div>
{inp("dbAddress","محل السكن")}{inp("dbGuardianJob","شغل ولي الأمر")}{gSel("dbGroupId",vGroups)}{pass("dbPassword","كلمة المرور")}
<button className="b" style={{width:"100%",padding:12}} onClick={()=>addStudent("db")}>إضافة الطالب</button></div>
{inp("dbSearch","ابحث بالطالب أو المجموعة أو المعلم")}
{vStudents.filter(s=>{const g=gOf(s.groupId),q=form.dbSearch||"";return!q||s.name.includes(q)||(g?.name||"").includes(q)||(tOf(g?.teacherId)?.name||"").includes(q)}).map(s=>{
const g=gOf(s.groupId),r=reg(s,db),deps=depU.filter(d=>d.studentId===s.id),gr=evalU.filter(e=>e.studentId===s.id).slice().reverse(),last=gr[0];
return(<div key={s.id} className="c">
<div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap"}}><h3>{s.name}</h3><span className="badge">{rank(s)}</span><span className="badge">{r.regular?"منتظم ۞":"غير منتظم"}</span></div>
<Row l="العمر" v={`${s.age||"—"} سنة`}/><Row l="المجموعة" v={g?.name}/><Row l="المعلم" v={title(tOf(g?.teacherId))}/>
<Row l="الأيام" v={g?.days.map(d=>DAYS[d]).join(" و")}/><Row l="الميعاد" v={g?.time}/>
<Row l="الأجزاء" v={`${s.juz} جزء`}/><Row l="رقم ولي الأمر" v={s.phone}/><Row l="السكن" v={s.address}/><Row l="شغل ولي الأمر" v={s.guardianJob}/>
<Row l="الحضور" v={`${r.present}${r.rate!==null?` (${r.rate}٪)`:""}`}/><Row l="الغياب" v={r.absent}/><Row l="الأعذار" v={r.excused}/>
<Row l="الانصراف" v={`${deps.length}${deps.at(-1)?` | آخر: ${deps.at(-1).date} ${deps.at(-1).time}`:""}`}/>
<Row l="آخر درجات" v={last?`حفظ ${last.memorization}/10 | مراجعة ${last.review}/10 | تربوية ${last.behavior}/10 | أحكام ${last.ahkam??"—"}/10`:"لسه"}/>
{gr.slice(0,5).map(e=>(<p key={e.id} style={{fontSize:14}}>{e.date} | حفظ {e.memorization} | مراجعة {e.review} {e.notes}</p>))}
<button className="g" onClick={()=>set("editStudent",form.editStudent===s.id?0:s.id)}>قسم التعديل</button>
<button className="d" onClick={()=>confirm(`حذف ${s.name}؟`)&&del("students",s.id)}>حذف الطالب</button>{quickWa(s)}
{form.editStudent===s.id&&<div style={{background:"#fffaf0",border:"1px solid #c9b98a",borderRadius:16,padding:13,marginTop:10}}>
<h4>تعديل بيانات {s.name}، من غير إضافة طالب جديد</h4>
{[["name","الاسم"],["phone","رقم ولي الأمر"],["age","العمر","number"],["juz","الأجزاء","number"],["address","محل السكن"],["guardianJob","شغل ولي الأمر"]].map(([k,l,t])=>(
<input key={k} className="i" type={t||"text"} placeholder={l} value={form[`e_${k}_${s.id}`]??s[k]??""} onChange={e=>set(`e_${k}_${s.id}`,e.target.value)}/>))}
<div style={{position:"relative"}}><input className="i" style={{paddingLeft:92}} type={showPass[`ePass_${s.id}`]?"text":"password"} placeholder="كلمة المرور"
value={form[`ePass_${s.id}`]??s.password} onChange={e=>set(`ePass_${s.id}`,e.target.value)}/>
<button type="button" onClick={()=>setShowPass(v=>({...v,[`ePass_${s.id}`]:!v[`ePass_${s.id}`]}))}
style={{position:"absolute",left:7,top:9,height:40,padding:"0 12px",borderRadius:999,border:"1px solid #c9b98a",background:"#fdf6e9",cursor:"pointer",fontWeight:"bold"}}>{showPass[`ePass_${s.id}`]?"🙈 إخفاء":"👁️ إظهار"}</button></div>
<select className="i" value={form[`eGroup_${s.id}`]??s.groupId} onChange={e=>set(`eGroup_${s.id}`,+e.target.value)}>
{vGroups.map(x=>(<option key={x.id} value={x.id}>{x.name}</option>))}</select>
<button className="b" style={{width:"100%",padding:12}} onClick={()=>{
upd("students",s.id,{name:form[`e_name_${s.id}`]??s.name,phone:form[`e_phone_${s.id}`]??s.phone,age:+form[`e_age_${s.id}`]||s.age,juz:Math.min(30,+form[`e_juz_${s.id}`]||s.juz),address:form[`e_address_${s.id}`]??s.address,guardianJob:form[`e_guardianJob_${s.id}`]??s.guardianJob,password:form[`ePass_${s.id}`]??s.password,groupId:+form[`eGroup_${s.id}`]||s.groupId});
set("editStudent",0);setMsg(`اتعدلت بيانات ${s.name} بس ۞`)}}>حفظ التعديل بس</button></div>}
</div>)})}</div>)}

{isAdmin&&menu==="teacherDb"&&(<div><h2>▣ قاعدة بيانات المعلمين</h2>
<p style={{fontSize:14}}>للمدير بس: إضافة وقسم تعديل وحذف</p>
{pdfBtn("قاعدة بيانات المعلمين",["الاسم","التليفون","السكن","المؤهل","شغلانة تانية","الإجازة","المجموعات","الطلاب","حضور","غياب","إجازات"],
db.teachers.map(t=>{const gs=db.groups.filter(g=>g.teacherId===t.id),r=tAttU.filter(a=>a.teacherId===t.id);
return[title(t),t.phone,t.residence,t.qualification,t.otherJob,t.certified==="مجاز"?t.ijaza||"مجاز":"غير مجاز",gs.map(g=>g.name).join("، "),approved.filter(s=>gs.some(g=>g.id===s.groupId)).length,r.filter(a=>a.status==="حاضر").length,r.filter(a=>a.status==="غائب").length,r.filter(a=>a.status==="إجازة").length]}))}
<div className="c"><h3>➕ إضافة معلم</h3>{inp("tName","اسم المعلم")}{inp("tPhone","رقم التليفون","tel")}
<select className="i" value={form.tGender||"ذكر"} onChange={e=>set("tGender",e.target.value)}><option>ذكر</option><option>أنثى</option></select>
{pass("tPassword","كلمة السر")}
<button className="b" style={{width:"100%",padding:12}} onClick={()=>{if(!form.tName)return setMsg("اكتب الاسم");
add("teachers",{name:norm(form.tName),phone:form.tPhone||"",password:form.tPassword||"1234",gender:form.tGender||"ذكر",certified:"غير مجاز",residence:"",qualification:"",otherJob:"",nationalId:"",ijaza:""});set("tName","");setMsg("اتضاف المعلم ۞")}}>إضافة المعلم</button></div>
{inp("tSearch","ابحث باسم المعلم")}
{db.teachers.filter(t=>!form.tSearch||t.name.includes(form.tSearch)).map(t=>{
const gs=db.groups.filter(g=>g.teacherId===t.id),r=tAttU.filter(a=>a.teacherId===t.id),deps=r.filter(a=>a.departureTime);
return(<div key={t.id} className="c">
<div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap"}}><h3>{title(t)}</h3><span className="badge">{t.certified||"غير مجاز"}</span></div>
<Row l="التليفون" v={t.phone}/><Row l="السكن" v={t.residence}/><Row l="المؤهل" v={t.qualification}/>
<Row l="شغلانة تانية" v={t.otherJob}/><Row l="الرقم القومي" v={mask(t.nationalId)}/>
<Row l="الإجازة" v={t.certified==="مجاز"?t.ijaza||"مجاز":"غير مجاز"}/>
<Row l="المجموعات" v={gs.map(g=>`${g.name} (${g.days.map(d=>DAYS[d]).join(" و")} ${g.time||""})`).join(" | ")}/>
<Row l="عدد طلابه" v={approved.filter(s=>gs.some(g=>g.id===s.groupId)).length}/>
<Row l="الحضور" v={r.filter(a=>a.status==="حاضر").length}/><Row l="الغياب" v={r.filter(a=>a.status==="غائب").length}/>
<Row l="الإجازات" v={r.filter(a=>a.status==="إجازة").length}/>
<Row l="الانصراف" v={`${deps.length}${deps.at(-1)?` | آخر: ${deps.at(-1).date} ${deps.at(-1).departureTime}`:""}`}/>
<p style={{fontWeight:"bold"}}>النهارده {todayText}، مرة واحدة بس</p>
<div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:7}}>
{["حاضر","غائب","إجازة"].map(st=>(<button key={st} className={st==="حاضر"?"b":st==="غائب"?"d":"g"} style={{margin:0,padding:10}}
onClick={()=>{upsert("teacherAttendance",{teacherId:t.id,date:todayText},{status:st,arrivalTime:st==="حاضر"?nowT():""});setMsg(`${title(t)}: ${st} مرة واحدة`)}}>{st}</button>))}
<button className="g" style={{margin:0,padding:10}} onClick={()=>{upsert("teacherAttendance",{teacherId:t.id,date:todayText},{status:"حاضر",departureTime:nowT()});setMsg(`انصراف ${title(t)}`)}}>انصراف</button></div>
{r.slice().reverse().slice(0,5).map(a=>(<p key={a.id} style={{fontSize:14}}>{a.date} | {a.status} {a.arrivalTime} {a.departureTime}</p>))}
<button className="g" onClick={()=>set("editTeacher",form.editTeacher===t.id?0:t.id)}>قسم التعديل</button>
<button className="d" onClick={()=>confirm(`حذف ${title(t)}؟`)&&del("teachers",t.id)}>حذف المعلم</button>
{form.editTeacher===t.id&&<div style={{background:"#fffaf0",border:"1px solid #c9b98a",borderRadius:16,padding:13,marginTop:10}}>
<h4>تعديل بيانات {title(t)}، من غير إضافة معلم جديد</h4>
<input className="i" placeholder="الاسم" value={form[`etName_${t.id}`]??t.name} onChange={e=>set(`etName_${t.id}`,e.target.value)}/>
<input className="i" placeholder="التليفون" value={form[`etPhone_${t.id}`]??t.phone} onChange={e=>set(`etPhone_${t.id}`,e.target.value)}/>
<div style={{position:"relative"}}><input className="i" style={{paddingLeft:92}} type={showPass[`etPass_${t.id}`]?"text":"password"} placeholder="كلمة السر"
value={form[`etPass_${t.id}`]??t.password} onChange={e=>set(`etPass_${t.id}`,e.target.value)}/>
<button type="button" onClick={()=>setShowPass(v=>({...v,[`etPass_${t.id}`]:!v[`etPass_${t.id}`]}))}
style={{position:"absolute",left:7,top:9,height:40,padding:"0 12px",borderRadius:999,border:"1px solid #c9b98a",background:"#fdf6e9",cursor:"pointer",fontWeight:"bold"}}>{showPass[`etPass_${t.id}`]?"🙈 إخفاء":"👁️ إظهار"}</button></div>
{tFields(`t_${t.id}_`,t)}
<button className="b" style={{width:"100%",padding:12}} onClick={()=>{
upd("teachers",t.id,{name:form[`etName_${t.id}`]??t.name,phone:form[`etPhone_${t.id}`]??t.phone,password:form[`etPass_${t.id}`]??t.password,...tData(`t_${t.id}_`,t)});
set("editTeacher",0);setMsg(`اتعدلت بيانات ${title(t)} بس ۞`)}}>حفظ التعديل بس</button></div>}
</div>)})}</div>)}

{!isAdmin&&myT&&menu==="myProfile"&&(<div className="c"><h3>✦ بياناتي الشخصية</h3>
<p>{title(myT)} | {myT.phone}</p>{tFields("my_",myT)}
<button className="b" style={{width:"100%",padding:12}} onClick={()=>{upd("teachers",myT.id,tData("my_",myT));setMsg("اتحفظت بياناتك ۞")}}>حفظ بياناتي</button>
<h4>مجموعاتي</h4>{vGroups.map(g=>(<p key={g.id}>۞ <b>{g.name}</b> | {g.days.map(d=>DAYS[d]).join(" و")} {g.time} | {approved.filter(s=>s.groupId===g.id).length} طالب</p>))}
<h4>حضوري وانصرافي، مرة واحدة في اليوم</h4>
<button className="b" onClick={()=>{upsert("teacherAttendance",{teacherId:myT.id,date:todayText},{status:"حاضر",arrivalTime:nowT()});setMsg("اتسجل حضورك ۞")}}>تسجيل حضور</button>
<button className="g" onClick={()=>{upsert("teacherAttendance",{teacherId:myT.id,date:todayText},{status:"حاضر",departureTime:nowT()});setMsg("اتسجل انصرافك ۞")}}>تسجيل انصراف</button>
{tAttU.filter(a=>a.teacherId===myT.id).slice().reverse().slice(0,7).map(a=>(<p key={a.id} style={{fontSize:14}}>{a.date} | {a.status} {a.arrivalTime} {a.departureTime}</p>))}</div>)}

{menu==="visits"&&<Crud col="visits" head="◷ مواعيد الزيارات" can={isAdmin}
fields={[["title","العنوان"],["organizer","الجهة","text",["مدرسة النور","رعاية الحفظة","جهة أخرى"]],["visitor","الزائر"],["visitDate","اليوم والتاريخ"],["visitTime","الساعة"],["place","المكان"],["purpose","الهدف"],["target","لمين","text",["الكل","المعلمين",...db.groups.map(g=>g.name)]]]}
extra={row=>({groupId:targetGroup(row.target)?.id||0,target:targetGroup(row.target)?"مجموعة":row.target})}/>}
{menu==="events"&&<Crud col="events" head="✦ الرحلات والحفلات" can={canEv}
fields={[["type","النوع","text",["رحلة","حفلة"]],["title","الاسم"],["organizer","الجهة","text",["مدرسة النور","رعاية الحفظة","جهة أخرى"]],["eventDate","اليوم والتاريخ"],["eventTime","الساعة"],["place","المكان والتجمع"],["fee","الاشتراك"],["seats","عدد الأماكن","number"],["notes","ملاحظات"],["target","لمين","text",["الكل",...db.groups.map(g=>g.name)]]]}
extra={row=>({groupId:targetGroup(row.target)?.id||0,target:targetGroup(row.target)?"مجموعة":"الكل"})}/>}

{menu==="session"&&(<div className="c"><h3>◉ الحضور والتسميع، مرة واحدة في اليوم</h3>
{gSel("sessionGroup",vGroups)}<input className="i" type="date" value={sDateISO} onChange={e=>set("sessionDate",e.target.value)}/>
<div style={{background:"#fdf6e9",borderRadius:14,padding:11,textAlign:"center"}}><b>{sDateText}</b>
{sg&&<div style={{fontSize:14}}>{isSessionDay?`يوم حلقة ${sg.name} ${sg.time||""}، كل طالب مرة واحدة وأي دوسة تانية تعديل`:`مش يوم حلقة ${sg.name}، أيامها ${sg.days.map(d=>DAYS[d]).join(" و")}، ومش هيتسجل حضور ولا انصراف ولا درجات`}</div>}</div>
{gDates.map(d=>(<button key={iso(d)} className={iso(d)===sDateISO?"g":"b"} onClick={()=>set("sessionDate",iso(d))}>{dText(d)}</button>))}
{sg&&<div><label style={{margin:6}}><input type="checkbox" checked={sg.hasAhkam!==false} onChange={e=>upd("groups",sg.id,{hasAhkam:e.target.checked})}/> أحكام</label>
<label style={{margin:6}}><input type="checkbox" checked={sg.hasTarbawi!==false} onChange={e=>upd("groups",sg.id,{hasTarbawi:e.target.checked})}/> تربوي</label></div>}
{pdfBtn(`حضور ${sg?.name||""} ${sDateText}`,["الطالب","الحضور","السورة","التقدير","حفظ","مراجعة","تربوية","أحكام"],
sStudents.map(s=>{const a=attU.find(x=>x.studentId===s.id&&x.date===sDateText),r=recU.find(x=>x.studentId===s.id&&x.date===sDateText),g=evalU.find(x=>x.studentId===s.id&&x.date===sDateText);
return[s.name,a?.status,r?.surah,r?.grade,g?.memorization,g?.review,g?.behavior,g?.ahkam]}))}
{sStudents.map(s=>{const a=attU.find(x=>x.studentId===s.id&&x.date===sDateText),
dep=depU.find(x=>x.studentId===s.id&&x.date===sDateText),
gr=evalU.find(x=>x.studentId===s.id&&x.date===sDateText);
return(<div key={s.id} style={{border:"1px solid #e3ddcf",borderRadius:16,padding:13,marginTop:12}}>
<b style={{fontSize:18}}>{s.name}</b> <span style={{fontSize:13}}>{s.age} سنة | {rank(s)} | {s.juz} جزء</span>
{a&&<span className="badge">{a.status}</span>}{dep&&<span className="badge">انصرف {dep.time}</span>}
{gr&&<span className="badge">حفظ {gr.memorization}/10 مراجعة {gr.review}/10</span>}
<div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:7,margin:"9px 0"}}>
{["حاضر","غائب","معتذر"].map(st=>(<button key={st} disabled={!isSessionDay} className={st==="حاضر"?"b":st==="غائب"?"d":"g"} style={{margin:0,padding:11,opacity:isSessionDay?1:.45}}
onClick={()=>{upsert("attendance",{studentId:s.id,date:sDateText},{groupId:sgId,status:st,time:nowT()});
setMsg(`${s.name}: ${st}، سجل واحد بس ولو دوست تاني هيتعدل`)}}>{st}</button>))}
<button disabled={!isSessionDay} className="g" style={{margin:0,padding:11,opacity:isSessionDay?1:.45}}
onClick={()=>{upsert("departures",{studentId:s.id,date:sDateText},{groupId:sgId,time:nowT()});setMsg(`انصراف ${s.name} مرة واحدة`)}}>انصراف</button></div>
<div className="g2">
<select className="i" value={form[`surah_${s.id}`]||SURAHS[0]} onChange={e=>set(`surah_${s.id}`,e.target.value)}>{SURAHS.map(x=><option key={x}>{x}</option>)}</select>
<select className="i" value={form[`grade_${s.id}`]||"ممتاز"} onChange={e=>set(`grade_${s.id}`,e.target.value)}>{["يحتاج إعادة","جيد","جيد جدا","ممتاز"].map(x=><option key={x}>{x}</option>)}</select>
<input className="i" placeholder="الحفظ /10" type="number" value={form[`mem_${s.id}`]||""} onChange={e=>set(`mem_${s.id}`,e.target.value)}/>
<input className="i" placeholder="المراجعة /10" type="number" value={form[`rev_${s.id}`]||""} onChange={e=>set(`rev_${s.id}`,e.target.value)}/>
{sg?.hasTarbawi!==false&&<input className="i" placeholder="التربوية /10" type="number" value={form[`beh_${s.id}`]||""} onChange={e=>set(`beh_${s.id}`,e.target.value)}/>}
{sg?.hasAhkam!==false&&<input className="i" placeholder="الأحكام /10" type="number" value={form[`ahk_${s.id}`]||""} onChange={e=>set(`ahk_${s.id}`,e.target.value)}/>}</div>
<input className="i" placeholder="ملاحظة" value={form[`note_${s.id}`]||""} onChange={e=>set(`note_${s.id}`,e.target.value)}/>
<button disabled={!isSessionDay} className="b" style={{width:"100%",padding:12,opacity:isSessionDay?1:.45}} onClick={()=>{
upsert("recitations",{studentId:s.id,date:sDateText},{groupId:sgId,surah:form[`surah_${s.id}`]||SURAHS[0],grade:form[`grade_${s.id}`]||"ممتاز",notes:form[`note_${s.id}`]||""});
upsert("evaluations",{studentId:s.id,date:sDateText},{memorization:Math.min(10,+form[`mem_${s.id}`]||0),review:Math.min(10,+form[`rev_${s.id}`]||0),behavior:Math.min(10,form[`beh_${s.id}`]===undefined?10:+form[`beh_${s.id}`]),ahkam:Math.min(10,+form[`ahk_${s.id}`]||0),notes:form[`note_${s.id}`]||""});
setMsg(`اتسجل ${s.name} مرة واحدة، والتعديل على نفس اليوم`)}}>حفظ التسميع والدرجات مرة واحدة</button>{quickWa(s)}</div>)})}</div>)}

{menu==="requests"&&(<div className="c"><h3>✉ طلبات الانضمام</h3>
{(isAdmin?pending:pending.filter(s=>vGroups.some(g=>g.id===s.groupId))).map(s=>(
<div key={s.id} style={{borderBottom:"1px solid #e5d9b8",padding:"10px 0"}}>
<p><b>{s.name}</b> | {s.phone} | {s.age} سنة | {s.juz} جزء</p>{gSel(`req_${s.id}`,vGroups)}
<button className="b" onClick={()=>upd("students",s.id,{status:"approved",groupId:+form[`req_${s.id}`]||s.groupId})}>قبول</button>
<button className="d" onClick={()=>upd("students",s.id,{status:"rejected"})}>رفض</button></div>))}
{!pending.length&&<p>مفيش طلبات ۞</p>}</div>)}

{menu==="students"&&(<div className="c"><h3>☰ {isAdmin?"إدارة الطلاب":"طلاب مجموعتي"}</h3>
{inp("newName","اسم طالب")}{inp("newPhone","رقم ولي الأمر","tel")}
<div className="g2"><div>{inp("newAge","العمر","number")}</div><div>{inp("newJuz","الأجزاء","number")}</div></div>
{inp("newAddress","السكن")}{inp("newGuardianJob","شغل ولي الأمر")}{gSel("newGroupId",vGroups)}{pass("newPassword","كلمة المرور")}
<button className="b" style={{width:"100%",padding:12}} onClick={()=>addStudent("new")}>إضافة طالب</button><hr/>
{pdfBtn("إدارة الطلاب",["الاسم","العمر","التليفون","المجموعة","المعلم","الأجزاء","الحالة"],(isAdmin?db.students:vStudents).map(s=>[s.name,s.age,s.phone,gOf(s.groupId)?.name,title(tOf(gOf(s.groupId)?.teacherId)),s.juz,s.status]))}
{inp("search","ابحث بالاسم أو التليفون")}
{(isAdmin?db.students:vStudents).filter(s=>!form.search||s.name.includes(form.search)||s.phone.includes(form.search)).map(s=>(
<div key={s.id} style={{borderBottom:"1px solid #e5d9b8",padding:"10px 0"}}>
<input className="i" value={form[`en_${s.id}`]??s.name} onChange={e=>set(`en_${s.id}`,e.target.value)}/>
<p style={{fontSize:14}}>{s.age} سنة | {s.phone} | {gOf(s.groupId)?.name} | {title(tOf(gOf(s.groupId)?.teacherId))} | {s.juz} جزء</p>
{gSel(`move_${s.id}`,vGroups)}
<button className="b" onClick={()=>upd("students",s.id,{name:form[`en_${s.id}`]??s.name,groupId:+form[`move_${s.id}`]||s.groupId,status:"approved"})}>حفظ ونقل</button>
<button className="b" onClick={()=>upd("students",s.id,{juz:Math.min(30,s.juz+1)})}>جزء حفظ</button>
<button className="g" onClick={()=>setMenu("studentDb")}>قسم التعديل</button>
{quickWa(s)}<button className="d" onClick={()=>confirm(`حذف ${s.name}؟`)&&del("students",s.id)}>حذف</button></div>))}</div>)}

{menu==="certificates"&&(<div className="c"><h3>۩ الشهادات</h3>
<p style={{fontSize:14}}>{isAdmin?"شهادات الكل":"شهادات طلابك بس"} | إضافة وقسم تعديل وحذف وPDF</p>
{sSel("certStudent")}{sel("certType",["شهادة تكريم","شهادة تقدير","شهادة تفوق","شهادة إتمام جزء","شهادة ختم القرآن","شهادة حسن سلوك","شهادة انتظام"])}
{inp("certReason","سبب التكريم")}
{certS&&<><Cert s={certS} g={certG} tn={title(tOf(certG?.teacherId))} type={certType} reason={certReason}/>
<button className="b" style={{width:"100%",padding:12}} onClick={()=>save("certificates",{studentId:certS.id,type:certType,reason:certReason,groupId:certS.groupId},"اتسجلت الشهادة ۩")}>حفظ الشهادة</button>
<button className="g" style={{width:"100%",padding:12}} onClick={()=>printCert(certS,certType,certReason)}>طباعة PDF</button>
<a href={wa(certS.phone,`نبارك للطالب ${certS.name} حصوله على ${certType} ۞`)} target="_blank" rel="noreferrer"><button className="b">واتساب ولي الأمر</button></a></>}
<hr/>{pdfBtn("الشهادات",["الطالب","المجموعة","النوع","السبب","التاريخ"],db.certificates.filter(c=>isAdmin||vStudents.some(s=>s.id===c.studentId)).map(c=>[sOf(c.studentId)?.name,gOf(c.groupId)?.name,c.type,c.reason,c.date]))}
{db.certificates.filter(c=>isAdmin||vStudents.some(s=>s.id===c.studentId)).slice().reverse().map(c=>(
<div key={c.id} style={{borderBottom:"1px solid #e5d9b8",padding:"9px 0"}}>
<p><b>{c.type}</b> | {sOf(c.studentId)?.name} | {c.date}</p><p style={{fontSize:14}}>{c.reason}</p>
<button className="g" onClick={()=>edit("certificates",c,{certStudent:c.studentId,certType:c.type,certReason:c.reason})}>تعديل</button>
<button className="d" onClick={()=>del("certificates",c.id)}>حذف</button>
<button className="b" onClick={()=>sOf(c.studentId)&&printCert(sOf(c.studentId),c.type,c.reason)}>PDF</button></div>))}</div>)}

{menu==="homework"&&(<div className="c"><h3>❦ الواجب</h3>{sSel()}
<div className="g2"><div>{inp("hwMem","الحفظ الجديد")}</div><div>{inp("hwRev","المراجعة")}</div></div>{inp("hwNotes","ملاحظة")}
<button className="b" style={{width:"100%",padding:12}} onClick={()=>{add("homework",{studentId:tId(),memorization:form.hwMem||"",review:form.hwRev||"",notes:form.hwNotes||""});setMsg("اتنزل الواجب ۞")}}>تنزيل الواجب</button>
{db.homework.filter(h=>vStudents.some(s=>s.id===h.studentId)).slice().reverse().slice(0,10).map(h=>(
<p key={h.id} style={{fontSize:14}}>{h.date} | {sOf(h.studentId)?.name} | {h.memorization} | {h.review}
<button className="d" onClick={()=>del("homework",h.id)}>حذف</button></p>))}</div>)}

{menu==="voice"&&<Crud col="voiceNotes" head="◎ ريكوردات بمدة ظهور"
fields={[["kind","النوع","text",["قراءة الجديد","تصحيح أخطاء","مراجعة","موعظة"]],["title","العنوان"],["link","التسجيل الصوتي","record"],["target","لمين","text",["الكل",...vGroups.map(g=>g.name),...vStudents.map(s=>s.name)]]]}
extra={row=>{const st=vStudents.find(s=>s.name===row.target);return{groupId:targetGroup(row.target)?.id||0,studentId:st?.id||0}}}/>}
{menu==="quiz"&&<Crud col="quiz" head="؟ المسابقات، العامة للمدير والخاصة لمعلم المجموعة" can={canQuiz}
fields={[["scope","النوع","text",[...(isAdmin?["عام"]:[]),...vGroups.map(g=>String(g.id))]],["question","السؤال"],["option1","اختيار 1"],["option2","اختيار 2"],["option3","اختيار 3"],["answer","الإجابة الصح"],["points","النقط","number"]]}/>}
{menu==="board"&&<Crud col="board" head="✒ السبورة بمدة ظهور"
fields={[["title","عنوان الدرس"],["body","الشرح"],["link","لينك"],["target","لمين","text",["الكل",...vGroups.map(g=>g.name)]]]}
extra={row=>({groupId:targetGroup(row.target)?.id||0})}/>}
{menu==="announcements"&&<Crud col="announcements" head="۩ إعلانات وامتحانات" can={canAnn}
fields={[["kind","النوع","text",["إعلان","امتحان حفظ","امتحان مراجعة","امتحان أحكام"]],["title","العنوان"],["body","التفاصيل"],["examDate","الموعد"],["target","لمين","text",["الكل","المعلمين",...vGroups.map(g=>g.name)]]]}
extra={row=>({groupId:targetGroup(row.target)?.id||0,target:targetGroup(row.target)?"مجموعة":row.target})}/>}

{menu==="messages"&&(<div className="c"><h3>✉ الرسائل</h3>{sSel()}{inp("tMsg","رسالة للطالب")}
<button className="b" onClick={()=>{if(form.tMsg)add("messages",{sender:"teacher",studentId:tId(),groupId:sOf(tId())?.groupId||0,body:form.tMsg});set("tMsg","")}}>إرسال</button>
{db.messages.slice().reverse().map(m=>(<p key={m.id}><b>{m.sender==="student"?sOf(m.studentId)?.name:"المعلم"}:</b> {m.body}
<button className="d" onClick={()=>del("messages",m.id)}>حذف</button></p>))}</div>)}

{isAdmin&&menu==="documents"&&(<div className="c"><h3>▣ مستندات الأحكام والتربوي</h3>
{inp("docTitle","العنوان")}{sel("docKind",["أحكام","تربوي"])}
<input className="i" type="file" onChange={e=>{const f=e.target.files?.[0];if(!f)return;
if(f.size>3*1024*1024)return setMsg("الملف كبير، آخره 3 ميجا");
const r=new FileReader();r.onload=()=>{add("documents",{title:form.docTitle||f.name,kind:form.docKind||"أحكام",fileName:f.name,dataUrl:r.result});setMsg("اترفع المستند ۞")};r.readAsDataURL(f)}}/>
{db.documents.map(d=>(<p key={d.id}><b>{d.kind}: {d.title}</b> ({d.date}) <a href={d.dataUrl} download={d.fileName}>فتح / تنزيل</a>
<button className="d" onClick={()=>del("documents",d.id)}>حذف</button></p>))}</div>)}

{isAdmin&&menu==="manage"&&(<>
<div className="c"><h3>⚙ سماح المعلمين</h3>
{[["events","الرحلات والحفلات"],["announcements","الإعلانات والامتحانات"],["quiz","المسابقات"]].map(([k,l])=>(
<label key={k} style={{display:"block",padding:8,fontWeight:"bold"}}>
<input type="checkbox" checked={db.permissions?.[k]!==false}
onChange={e=>setDb(d=>({...d,permissions:{...d.permissions,[k]:e.target.checked}}))}/> {l}</label>))}</div>
<div className="c"><h3>☰ المجموعات، إضافة وقسم تعديل وحذف</h3>{inp("groupName","اسم المجموعة")}
<select className="i" value={form.groupTeacher||db.teachers[0]?.id||""} onChange={e=>set("groupTeacher",+e.target.value)}>
{db.teachers.map(t=>(<option key={t.id} value={t.id}>{title(t)}</option>))}</select>
{inp("groupTime","الميعاد")}
<div>{DAYS.map((d,i)=>(<label key={d} style={{margin:6,display:"inline-block"}}>
<input type="checkbox" checked={(form.groupDays||[]).includes(i)}
onChange={e=>set("groupDays",e.target.checked?[...(form.groupDays||[]),i]:(form.groupDays||[]).filter(x=>x!==i))}/> {d}</label>))}</div>
<button className="g" style={{width:"100%",padding:12}} onClick={()=>{
if(!form.groupName||!(form.groupDays||[]).length)return setMsg("اكتب الاسم واختر الأيام");
save("groups",{name:form.groupName,teacherId:+form.groupTeacher||db.teachers[0]?.id||0,time:form.groupTime||"",days:form.groupDays,hasAhkam:true,hasTarbawi:true},"اتضافت المجموعة ۞")}}>
{form.editCol==="groups"?"حفظ تعديل المجموعة":"إضافة المجموعة"}</button>
{db.groups.map(g=>(<p key={g.id}><b>{g.name}</b> | {title(tOf(g.teacherId))} | {g.days.map(d=>DAYS[d]).join(" و")} {g.time} | {approved.filter(s=>s.groupId===g.id).length} طالب
<button className="g" onClick={()=>edit("groups",g,{groupName:g.name,groupTeacher:g.teacherId,groupTime:g.time,groupDays:g.days})}>تعديل</button>
<button className="d" onClick={()=>confirm(`حذف ${g.name}؟`)&&del("groups",g.id)}>حذف</button></p>))}</div></>)}

{isAdmin&&menu==="meet"&&(<div className="c"><h3>▣ أونلاين وكلمة سر المدير</h3>
{inp("meetInput","لينك الحلقة الأونلاين")}
<button className="b" onClick={()=>{setDb(d=>({...d,meetLink:form.meetInput||""}));setMsg("اتحفظ اللينك ۞")}}>حفظ اللينك</button>
{db.meetLink&&<p><a href={db.meetLink} target="_blank" rel="noreferrer">{db.meetLink}</a></p>}
{pass("newAdminPass","كلمة سر مدير جديدة")}
<button className="g" onClick={()=>{if((form.newAdminPass||"").length<4)return setMsg("4 حروف على الأقل");
setDb(d=>({...d,adminPassword:form.newAdminPass}));setMsg("اتغيرت كلمة السر ۞")}}>تغيير كلمة السر</button></div>)}
</>}
{tab==="messages"&&<div className="c"><h2>✉ الرسائل</h2>
{db.messages.slice().reverse().map(m=>(<p key={m.id}><b>{m.sender==="student"?sOf(m.studentId)?.name:"المعلم"}:</b> {m.body}</p>))}</div>}
{tab==="mushaf"&&mushaf}{tab==="adhkar"&&adhkar}
{tab==="more"&&<div className="c"><h2>❖ المزيد</h2>{QUOTES.map(t=><p key={t}>{t}</p>)}
<button className="d" onClick={()=>setSession(null)}>خروج</button></div>}
{nav}</main>);
}
