"use client";
import{useEffect,useState}from"react";
const AP="98765",DAYS=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"],MON=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"],
SUR="الفاتحة البقرة آل-عمران النساء المائدة الأنعام الأعراف الأنفال التوبة يونس هود يوسف الرعد إبراهيم الحجر النحل الإسراء الكهف مريم طه الأنبياء الحج المؤمنون النور الفرقان الشعراء النمل القصص العنكبوت الروم لقمان السجدة الأحزاب سبأ فاطر يس الصافات ص الزمر غافر فصلت الشورى الزخرف الدخان الجاثية الأحقاف محمد الفتح الحجرات ق الذاريات الطور النجم القمر الرحمن الواقعة الحديد المجادلة الحشر الممتحنة الصف الجمعة المنافقون التغابن الطلاق التحريم الملك القلم الحاقة المعارج نوح الجن المزمل المدثر القيامة الإنسان المرسلات النبأ النازعات عبس التكوير الانفطار المطففين الانشقاق البروج الطارق الأعلى الغاشية الفجر البلد الشمس الليل الضحى الشرح التين العلق القدر البينة الزلزلة العاديات القارعة التكاثر العصر الهمزة الفيل قريش الماعون الكوثر الكافرون النصر المسد الإخلاص الفلق الناس".split(" ").map(s=>s.replace("-"," ")),
REC={"الحصري":"https://server13.mp3quran.net/husr/","المنشاوي":"https://server10.mp3quran.net/minsh/","عبد الباسط":"https://server7.mp3quran.net/basit/","مصطفى إسماعيل":"https://server8.mp3quran.net/mustafa/","البنا":"https://server8.mp3quran.net/banna/","السديس":"https://server11.mp3quran.net/sds/","المعيقلي":"https://server12.mp3quran.net/maher/","الغامدي":"https://server7.mp3quran.net/s_gmd/","العفاسي":"https://server8.mp3quran.net/afs/"},
QUOTES=["قال ﷺ: «خيركم من تعلم القرآن وعلمه» ۞","قال ﷺ: «الماهر بالقرآن مع السفرة الكرام البررة» ۞","﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾ ۞","﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾ ۞"],
ADHKAR=[["سبحان الله",33],["الحمد لله",33],["الله أكبر",33],["لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير",10],["أستغفر الله العظيم وأتوب إليه",100],["اللهم صل وسلم على نبينا محمد",10]],
EMPTY={teachers:[],groups:[],students:[],attendance:[],departures:[],teacherAttendance:[],recitations:[],evaluations:[],homework:[],messages:[],board:[],quiz:[],answers:[],voiceNotes:[],announcements:[],documents:[],visits:[],events:[],eventSignups:[],certificates:[],adminPassword:"",meetLink:"",permissions:{events:true,announcements:true,quiz:true},archive:null,resetLog:[]},
today=new Date(),iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`,todayISO=iso(today),
dText=d=>`${DAYS[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}`,todayText=dText(today),
nowT=()=>new Date().toLocaleTimeString("ar-EG",{hour:"numeric",minute:"2-digit"}),
wa=(p,t)=>{let d=String(p||"").replace(/\D/g,"");if(d[0]==="0")d="20"+d.slice(1);return`https://wa.me/${d}?text=${encodeURIComponent(t)}`},
aLink=u=>{const m=String(u||"").match(/\/d\/([\w-]+)/);return m?`https://drive.google.com/uc?export=download&id=${m[1]}`:u},
norm=n=>String(n||"").trim().replace(/\s+/g," "),mask=id=>id?`••••••••••${String(id).slice(-4)}`:"مش متسجل",
title=t=>!t?"":(t.gender==="أنثى"?"فضيلة الشيخة ":"فضيلة الشيخ ")+t.name,shown=x=>!x.expiresAt||x.expiresAt>=todayISO,
rank=s=>s.juz>=30?"۞ خاتم القرآن":s.juz>=25?"❖ حافظ متقن":s.juz>=20?"✦ نجم الحلقة":s.juz>=15?"✧ رفيق حفظ":s.juz>=10?"❀ طالب متميز":s.juz>=5?"❁ طالب مجتهد":s.juz>=1?"✿ بطل صاعد":"❧ بطل صغير",
dedupe=(a,k)=>{const m=new Map();a.forEach(x=>m.set(k(x),x));return[...m.values()]},
reg=(s,db)=>{const r=dedupe(db.attendance,a=>a.studentId+"|"+a.date).filter(a=>a.studentId===s.id),p=r.filter(a=>a.status==="حاضر").length,a=r.filter(x=>x.status==="غائب").length,e=r.filter(x=>x.status==="معتذر").length,rate=r.length?Math.round(p/r.length*100):null;return{present:p,absent:a,excused:e,rate,regular:rate===null||rate>=80}};
function pdf(t,h,rows){const w=open("","_blank");if(!w)return alert("اسمح بفتح النوافذ");
w.document.write(`<html dir="rtl"><head><title>${t}</title><style>@page{size:A4;margin:12mm}body{font-family:Georgia,serif;color:#0f3d33}.head{display:flex;gap:14px;border-bottom:3px double #b8860b;padding-bottom:10px}.head img{width:64px;height:64px;border-radius:50%;border:2px solid #b8860b;object-fit:cover}h2{text-align:center}table{width:100%;border-collapse:collapse}th{background:#0f3d33;color:#f6e7bd;padding:9px;border:1px solid #b8860b}td{padding:8px;border:1px solid #c9b98a;text-align:center}</style></head><body><div class="head"><img src="${location.origin}/12345.PNG"><img src="${location.origin}/26765.PNG"><div><h1>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</h1><div>جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم | ${todayText}</div></div></div><h2>۞ ${t} ۞</h2><table><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c??"—"}</td>`).join("")}</tr>`).join("")}</table><script>Promise.all([...document.images].map(i=>i.complete?1:new Promise(r=>{i.onload=r;i.onerror=r}))).then(()=>setTimeout(()=>print(),300))<\/script></body></html>`);w.document.close()}
const CSS=`*{box-sizing:border-box}p{margin:6px 0}.pg{direction:rtl;font-family:Georgia,serif;font-size:16px;line-height:1.65;color:#1e2b26;min-height:100vh;padding:12px 12px 92px;background:linear-gradient(180deg,#f8f4ea,#eef4ee);max-width:760px;margin:auto}
.hero{background:linear-gradient(160deg,#0f3d33,#1a6350,#0f3d33);color:#fdf6e9;padding:14px 16px 18px;border-radius:64px 64px 24px 24px;text-align:center;margin-bottom:12px;border:2px solid #b8860b}
.c{background:#fff;border:1px solid #e6dfcd;border-radius:20px;padding:16px;margin-bottom:12px}
.i{width:100%;padding:11px 14px;margin:5px 0 10px;border-radius:4px 16px 4px 16px;border:1px solid #c9b98a;font-size:16px;background:#fffaf0;font-family:inherit}
.b,.g,.d{border-radius:4px 16px 4px 16px;padding:9px 16px;font-size:15px;font-weight:bold;cursor:pointer;margin:3px;font-family:inherit}
.b{background:#0f3d33;color:#f6e7bd;border:1px solid #b8860b}.g{background:#e8c25e;color:#0f3d33;border:1px solid #7c5a06}.d{background:#a63d40;color:#fdf6e9;border:1px solid #5f1212}
.nav{position:fixed;bottom:0;right:0;left:0;background:#0f3d33;display:flex;justify-content:space-around;padding:8px;z-index:20;border-top:3px solid #b8860b}
.nb,.no{border:0;font-weight:bold;cursor:pointer;padding:7px 8px;border-radius:12px;font-family:inherit}.nb{background:transparent;color:#fdf6e9}.no{background:#e8c25e;color:#0f3d33}
.badge{display:inline-block;background:#fdf6e9;border:1px solid #c9b98a;border-radius:999px;padding:4px 12px;margin:3px;font-weight:bold;font-size:14px}
.chip,.chipo{flex:0 0 auto;border-radius:999px;padding:9px 16px;font-weight:bold;cursor:pointer;font-family:inherit}
.chip{background:#fff;color:#0f3d33;border:1px solid #c9b98a}.chipo{background:#e8c25e;color:#0f3d33;border:1px solid #7c5a06}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:10}.row{display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-bottom:1px solid #f0e8d2}
.ms{display:flex;gap:8px;overflow-x:auto;padding-bottom:8px}.ms::-webkit-scrollbar{display:none}
@keyframes spin{to{transform:perspective(500px) rotateY(360deg)}}.spin{animation:spin 1.4s 1;cursor:pointer}.logo{cursor:pointer}`;
const Row=({l,v})=>(<div className="row"><b style={{color:"#5b6b62"}}>{l}</b><b>{v||"—"}</b></div>);

export default function Home(){
const[db,setDb]=useState(EMPTY),[loaded,setLoaded]=useState(false),[session,setSession]=useState(null),[tab,setTab]=useState("home"),[menu,setMenu]=useState("dashboard"),[form,setForm]=useState({}),[msg,setMsg]=useState(""),[dhikr,setDhikr]=useState({}),[mission,setMission]=useState({}),[showPass,setShowPass]=useState({}),[prayer,setPrayer]=useState(null),[spin,setSpin]=useState("");
useEffect(()=>{try{const s=localStorage.getItem("alnoor_db");if(s){const p=JSON.parse(s);setDb({...EMPTY,...p,permissions:{...EMPTY.permissions,...(p.permissions||{})}})}
const ss=localStorage.getItem("alnoor_session");if(ss)setSession(JSON.parse(ss));
const sm=localStorage.getItem("alnoor_mission_"+todayText);if(sm)setMission(JSON.parse(sm))}catch{}setLoaded(true)},[]);
useEffect(()=>{fetch("https://api.aladhan.com/v1/timingsByCity?city=Minya&country=Egypt&method=5").then(r=>r.json()).then(d=>setPrayer(d.data.timings)).catch(()=>{})},[]);
useEffect(()=>{if(loaded)localStorage.setItem("alnoor_db",JSON.stringify(db))},[db,loaded]);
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
edit=(col,item,fields)=>{setForm(o=>({...o,editCol:col,editId:item.id,...fields}));scrollTo({top:0,behavior:"smooth"})},
ACT=["attendance","departures","teacherAttendance","recitations","evaluations","answers","messages","homework"],
resetDashboard=()=>{if(!confirm("تصفير لوحة التحكم؟ الأرقام صفر والطلاب والمعلمين والمجموعات هيفضلوا وتقدر تسترجع"))return;
setDb(d=>{const arch={},cl={};ACT.forEach(k=>{arch[k]=d[k];cl[k]=[]});
return{...d,...cl,archive:{at:todayText+" "+nowT(),data:arch},resetLog:[...(d.resetLog||[]),{id:Date.now(),action:"تصفير لوحة التحكم",date:todayText,time:nowT()}]}});
setMsg("اتصفرت لوحة التحكم، كل حاجة صفر ۞")},
restoreDashboard=()=>{if(!db.archive)return setMsg("مفيش تصفير قبل كده");if(!confirm("استرجاع آخر تصفير؟"))return;
setDb(d=>{const m={};ACT.forEach(k=>{const old=d.archive.data[k]||[],ids=new Set(old.map(x=>x.id));m[k]=[...old,...d[k].filter(x=>!ids.has(x.id))]});
return{...d,...m,archive:null,resetLog:[...(d.resetLog||[]),{id:Date.now(),action:"استرجاع التصفير",date:todayText,time:nowT()}]}});
setMsg("رجعت البيانات ۞")},
auditDashboard=()=>{let removed=0;setDb(d=>{
const clean={attendance:dedupe(d.attendance,a=>a.studentId+"|"+a.date),departures:dedupe(d.departures,a=>a.studentId+"|"+a.date),
teacherAttendance:dedupe(d.teacherAttendance,a=>a.teacherId+"|"+a.date),recitations:dedupe(d.recitations,a=>a.studentId+"|"+a.date),
evaluations:dedupe(d.evaluations,a=>a.studentId+"|"+a.date),answers:dedupe(d.answers,a=>a.studentId+"|"+a.questionId),
eventSignups:dedupe(d.eventSignups,a=>a.eventId+"|"+a.studentId),homework:d.homework};
Object.keys(clean).forEach(k=>removed+=d[k].length-clean[k].length);
["attendance","recitations","departures"].forEach(k=>clean[k]=clean[k].map(a=>({...a,groupId:d.students.find(s=>s.id===a.studentId)?.groupId??a.groupId})));
const sIds=new Set(d.students.map(s=>s.id)),tIds=new Set(d.teachers.map(t=>t.id));
["attendance","departures","recitations","evaluations","answers","homework"].forEach(k=>{const b=clean[k].length;clean[k]=clean[k].filter(x=>sIds.has(x.studentId));removed+=b-clean[k].length});
const b=clean.teacherAttendance.length;clean.teacherAttendance=clean.teacherAttendance.filter(x=>tIds.has(x.teacherId));removed+=b-clean.teacherAttendance.length;
return{...d,...clean,resetLog:[...(d.resetLog||[]),{id:Date.now(),action:"تدقيق وتصحيح 100%، اتشال "+removed+" مكرر أو غلط",date:todayText,time:nowT()}]}});
setMsg("اتدققت البيانات واتصححت 100% ۞")},
approved=db.students.filter(s=>s.status==="approved"),pending=db.students.filter(s=>s.status==="pending"),
gOf=id=>db.groups.find(g=>g.id===id),tOf=id=>db.teachers.find(t=>t.id===id),sOf=id=>db.students.find(s=>s.id===id),
me=session?.type==="student"?sOf(session.id):null,myT=session?.type==="teacher"?tOf(session.id):null,isAdmin=session?.type==="admin",
vGroups=isAdmin?db.groups:db.groups.filter(g=>g.teacherId===session?.id),
vStudents=isAdmin?approved:approved.filter(s=>vGroups.some(g=>g.id===s.groupId)),
canEv=isAdmin||db.permissions?.events!==false,canAnn=isAdmin||db.permissions?.announcements!==false,canQuiz=isAdmin||db.permissions?.quiz!==false,
anns=db.announcements.filter(shown).filter(a=>session&&(isAdmin||a.target==="الكل"||(me&&a.groupId===me.groupId)||(myT&&(a.target==="المعلمين"||vGroups.some(g=>g.id===a.groupId))))).slice().reverse(),
attU=dedupe(db.attendance,a=>a.studentId+"|"+a.date),recU=dedupe(db.recitations,a=>a.studentId+"|"+a.date),
evalU=dedupe(db.evaluations,a=>a.studentId+"|"+a.date),tAttU=dedupe(db.teacherAttendance,a=>a.teacherId+"|"+a.date),
depU=dedupe(db.departures,a=>a.studentId+"|"+a.date),ansU=dedupe(db.answers,a=>a.studentId+"|"+a.questionId);
function register(){if(!form.name||!form.phone||!form.password||form.password.length<4)return setMsg("اكتب الاسم والتليفون وكلمة سر 4 حروف على الأقل");
if(db.students.some(s=>s.phone===form.phone.trim()))return setMsg("رقم التليفون مسجل قبل كده");
add("students",{name:norm(form.name),phone:form.phone.trim(),age:+form.age||12,address:form.address||"",guardianJob:form.guardianJob||"",juz:+form.juz||0,password:form.password,groupId:+form.groupId||db.groups[0]?.id||0,status:"pending"});setMsg("وصل طلبك للمشرف")}
function addStudent(p){const n=form[p+"Name"],ph=form[p+"Phone"],pw=form[p+"Password"];
if(!n||!ph||!pw)return setMsg("اكتب الاسم والتليفون وكلمة المرور");
if(db.students.some(s=>s.phone===ph.trim()))return setMsg("رقم التليفون مسجل قبل كده");
add("students",{name:norm(n),phone:ph.trim(),age:+form[p+"Age"]||12,address:form[p+"Address"]||"",guardianJob:form[p+"GuardianJob"]||"",juz:+form[p+"Juz"]||0,groupId:+form[p+"GroupId"]||vGroups[0]?.id||0,password:pw,status:"approved"});setMsg("اتضاف "+norm(n)+" ۞")}
function login(){const type=form.loginType||"طالب",n=norm(form.loginName);
if(type==="مدير"){if(form.loginPassword!==(db.adminPassword||AP))return setMsg("كلمة سر المدير غلط");setSession({type:"admin",id:0})}
else if(type==="معلم"){const f=db.teachers.find(t=>norm(t.name)===n&&t.phone===form.loginPhone&&t.password===form.loginPassword);if(!f)return setMsg("البيانات غلط");setSession({type:"teacher",id:f.id})}
else{const f=db.students.find(s=>norm(s.name)===n&&s.phone===form.loginPhone&&s.password===form.loginPassword);
if(!f)return setMsg("البيانات غلط");if(f.status==="pending")return setMsg("طلبك عند المشرف");
if(f.status==="rejected")return setMsg("المشرف موافقش");setSession({type:"student",id:f.id})}
setTab("home");setMenu("dashboard");setMsg("")}
function printCert(s,type,reason){const g=gOf(s.groupId),w=open("","_blank");if(!w)return alert("اسمح بفتح النوافذ");
const sup=form.certSupervisor||"",dir=form.certDirector||"";
w.document.write(`<html dir="rtl"><head><title>${type}</title><style>@page{size:A4 landscape;margin:10mm}body{font-family:Georgia,serif;color:#0f3d33}.c{border:6px double #b8860b;border-radius:20px;padding:24px;text-align:center;background:#fdf6e9}.l{display:flex;justify-content:space-between}.logo{text-align:center;font-weight:bold;font-size:13px}.logo img{width:96px;height:96px;border-radius:50%;border:3px solid #b8860b;object-fit:cover;background:#fff}h1{font-size:42px;color:#17594a}.n{display:inline-block;min-width:60%;font-size:36px;font-weight:bold;color:#b8860b;border-bottom:3px solid #b8860b}.s{display:flex;gap:24px;margin-top:50px}.sig{flex:1}.name{height:30px;font-weight:bold}.line{border-top:2px solid #17594a;margin-top:34px;padding-top:6px;font-weight:bold}</style></head><body><div class="c">
<div class="l"><div class="logo"><img src="${location.origin}/12345.PNG"><div>مدرسة النور</div></div>
<div class="logo"><img src="${location.origin}/26765.PNG"><div>جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم</div></div></div>
<h2>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</h2><p>بالتعاون مع جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم</p>
<h1>۞ ${type} ۞</h1><p>تتشرف إدارة المدرسة بمنح هذه الشهادة إلى الطالب</p>
<div class="n">${s.name}</div><p style="font-size:20px">${reason}</p>
<p>${g?g.name+" | ":""}حفظ ${s.juz} جزء | ${rank(s)} | ${todayText}</p>
<div class="s"><div class="sig"><div class="name">${sup}</div><div class="line">المشرف العام</div><div>الإمضاء</div></div>
<div class="sig"><div class="name">${dir}</div><div class="line">مدير المدرسة</div><div>الإمضاء</div></div>
<div class="sig"><div class="name">${title(tOf(g?.teacherId))}</div><div class="line">معلم المجموعة</div><div>الإمضاء</div></div></div></div>
<script>Promise.all([...document.images].map(i=>i.complete?1:new Promise(r=>{i.onload=r;i.onerror=r}))).then(()=>setTimeout(()=>print(),300))<\/script></body></html>`);w.document.close()}
const inp=(k,ph,type="text")=>(<input className="i" type={type} placeholder={ph} value={form[k]||""} onChange={e=>set(k,e.target.value)}/>),
expiry=k=>(<div><b>يظهر لحد امتى؟ فاضي يعني على طول</b><input className="i" type="date" value={form[k]||""} onChange={e=>set(k,e.target.value)}/></div>),
pass=(k,ph)=>(<div style={{position:"relative"}}><input className="i" style={{paddingLeft:92}} type={showPass[k]?"text":"password"} placeholder={ph} value={form[k]||""} onChange={e=>set(k,e.target.value)}/>
<button type="button" onClick={()=>setShowPass(v=>({...v,[k]:!v[k]}))} style={{position:"absolute",left:7,top:9,height:40,padding:"0 12px",borderRadius:999,border:"1px solid #c9b98a",background:"#fdf6e9",cursor:"pointer",fontWeight:"bold"}}>{showPass[k]?"🙈 إخفاء":"👁️ إظهار"}</button></div>),
sel=(k,opts)=>(<select className="i" value={form[k]||opts[0]} onChange={e=>set(k,e.target.value)}>{opts.map(o=><option key={o} value={o}>{o}</option>)}</select>),
gSel=(k="groupId",groups=db.groups)=>(<select className="i" value={form[k]||groups[0]?.id||""} onChange={e=>set(k,+e.target.value)}>{groups.map(g=><option key={g.id} value={g.id}>{g.name} ({g.days.map(d=>DAYS[d]).join(" و")}) {g.time||""}</option>)}</select>),
sSel=(k="targetStudent")=>(<select className="i" value={form[k]||vStudents[0]?.id||""} onChange={e=>set(k,+e.target.value)}>{vStudents.map(s=><option key={s.id} value={s.id}>{s.name} ({gOf(s.groupId)?.name||""})</option>)}</select>),
pdfBtn=(t,h,r)=>(<button className="g" onClick={()=>pdf(t,h,r)}>طباعة / PDF</button>),
quickWa=s=>(<div>{[["مقصر في الحفظ","مقصر في الحفظ"],["مقصر في المراجعة","مقصر في المراجعة"],["كثير الغياب","غيابه كتر"],["مقصر في الأحكام","محتاج يركز في الأحكام"]].map(([l,t])=>(
<a key={l} href={wa(s.phone,"السلام عليكم، الطالب "+s.name+" "+t)} target="_blank" rel="noreferrer"><button className="g">واتساب: {l}</button></a>))}</div>),
docsCard=g=>(<div className="c"><h3>▣ مستندات الأحكام والتربوي</h3>
{db.documents.filter(d=>!g||(d.kind==="أحكام"&&g.hasAhkam!==false)||(d.kind==="تربوي"&&g.hasTarbawi!==false)).slice().reverse().map(d=>(
<p key={d.id}><b>{d.kind}: {d.title}</b> ({d.date}) <a href={d.dataUrl} download={d.fileName}><button className="b">فتح / تنزيل</button></a>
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
{fields.map(([k,l,type,opts])=>opts?sel(col+"_"+k,opts):inp(col+"_"+k,l,type||"text"))}{expiry(col+"_exp")}
<button className="g" style={{width:"100%",padding:12}} onClick={()=>{const row={expiresAt:form[col+"_exp"]||""};
fields.forEach(([k,l,type])=>row[k]=type==="number"?+form[col+"_"+k]||0:form[col+"_"+k]||"");
if(extra)Object.assign(row,extra(row));save(col,row,"اتحفظ ۞")}}>حفظ</button></div>}
{list.map(x=>(<div key={x.id} className="c">{fields.map(([k,l])=>x[k]?<Row key={k} l={l} v={String(x[k])}/>:null)}
<Row l="تظهر لحد" v={x.expiresAt||"على طول"}/>{!shown(x)&&<span className="badge">انتهى ظهورها</span>}
{can&&<><button className="g" onClick={()=>{const f={};fields.forEach(([k])=>f[col+"_"+k]=x[k]??"");f[col+"_exp"]=x.expiresAt||"";edit(col,x,f)}}>تعديل</button>
<button className="d" onClick={()=>del(col,x.id)}>حذف</button></>}</div>))}
{!list.length&&<div className="c">لسه مفيش حاجة</div>}</div>)}
if(!loaded)return<main className="pg"><style>{CSS}</style>جاري التحميل... ۞</main>;
const header=(<><style>{CSS}</style><div className="hero">
<div style={{display:"flex",gap:10}}>{[["/12345.PNG","مدرسة النور"],["/26765.PNG","جمعية تنمية المجتمع"]].map(([src,l])=>(
<div key={src} style={{textAlign:"center"}}><img className={spin===src?"spin":"logo"} src={src} alt={l} width="56" height="56"
onClick={()=>{setSpin("");setTimeout(()=>setSpin(src),30)}} style={{borderRadius:"50%",border:"2px solid #b8860b",background:"#fff",objectFit:"cover"}}
onError={e=>e.currentTarget.style.display="none"}/><p style={{fontSize:10,margin:0}}>{l}</p></div>))}</div>
<p style={{color:"#e8c25e",letterSpacing:4}}>۞ ❖ ۞</p><h1 style={{fontSize:22}}>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</h1>
<p style={{fontSize:14}}>بالتعاون مع جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم</p>
<p>﴿خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ﴾</p><b>◷ {todayText}</b></div>
{prayer&&<div className="c" style={{textAlign:"center"}}><h3>۞ مواقيت الصلاة | المنيا</h3>
{[["الفجر","Fajr"],["الشروق","Sunrise"],["الظهر","Dhuhr"],["العصر","Asr"],["المغرب","Maghrib"],["العشاء","Isha"]].map(([ar,en])=>(
<span key={en} className="badge">{ar} {prayer[en]}</span>))}</div>}
{anns.slice(0,3).map(a=>(<div key={a.id} className="c" style={{background:"#fdf6e9",border:"2px solid #b8860b",textAlign:"center"}}>
<h3>۩ {a.kind?a.kind+": ":"إعلان: "}{a.title}</h3><p>{a.body}</p>{a.examDate&&<b>◷ {a.examDate}</b>}
<p style={{fontSize:13}}>{a.target==="الكل"?"للمدرسة كلها":a.target==="المعلمين"?"للمعلمين":gOf(a.groupId)?.name||""} | {a.date}</p></div>))}
<div className="c" style={{textAlign:"center",background:"#fdf6e9"}}>۞ {QUOTES[today.getDate()%QUOTES.length]}</div>
{session&&<div className="c" style={{textAlign:"center"}}>
<b>{db.groups.filter(g=>g.days.includes(today.getDay())).length?"حلقات النهارده: "+db.groups.filter(g=>g.days.includes(today.getDay())).map(g=>g.name+" "+(g.time||"")).join("، "):"مفيش حلقات النهارده"}</b>
<div>{db.groups.map(g=><span key={g.id} className="badge">{g.name}: {g.days.map(d=>DAYS[d]).join(" و")} {g.time||""}</span>)}</div></div>}
{msg&&<div className="c" style={{textAlign:"center",fontWeight:"bold"}}>{msg}</div>}</>),
nav=session&&(<nav className="nav">{[["home","⌂ الرئيسية"],["messages","✉ الرسائل"],["mushaf","۞ المصحف"],["adhkar","❀ الأذكار"],["more","❖ المزيد"]].map(([k,l])=>(
<button key={k} className={tab===k?"no":"nb"} onClick={()=>setTab(k)}>{l}</button>))}</nav>),
mushaf=(<div className="c"><h2>۞ المصحف والتلاوات</h2>{sel("reciter",Object.keys(REC))}{sel("listenSurah",SUR)}
<audio controls style={{width:"100%"}} src={REC[form.reciter||"الحصري"]+String(SUR.indexOf(form.listenSurah||SUR[0])+1).padStart(3,"0")+".mp3"}/></div>),
adhkar=(<div className="c"><h2>❀ الأذكار</h2>{ADHKAR.map(([t,c],i)=>{const done=dhikr[i]||0;return(
<div key={i} style={{borderBottom:"1px solid #e5d9b8",padding:10}}><p>{t}</p>
<button className={done>=c?"g":"b"} onClick={()=>setDhikr(x=>({...x,[i]:Math.min(c,done+1)}))}>{done>=c?"تم بحمد الله ۞":"عد: "+done+"/"+c}</button></div>)})}</div>),
visitsCard=st=>(<div className="c"><h3>◷ مواعيد الزيارات</h3>
{db.visits.filter(shown).filter(v=>!st||v.target==="الكل"||v.groupId===st.groupId).slice().reverse().map(v=>(
<p key={v.id}><b>{v.title}</b> <span className="badge">{v.organizer}</span><br/>{v.visitor} | {v.visitDate} {v.visitTime} | {v.place} | {v.purpose}</p>))}
{!db.visits.filter(shown).length&&<p>لسه مفيش زيارات</p>}</div>),
eventsCard=st=>(<div className="c"><h3>✦ الرحلات والحفلات</h3>
{db.events.filter(shown).filter(ev=>!st||ev.target==="الكل"||ev.groupId===st.groupId).slice().reverse().map(ev=>{
const su=db.eventSignups.filter(x=>x.eventId===ev.id),joined=st&&su.some(x=>x.studentId===st.id),full=ev.seats&&su.length>=ev.seats;
return(<div key={ev.id} style={{border:"1px solid #e3ddcf",borderRadius:16,padding:13,marginTop:10}}>
<p><b>{ev.type}: {ev.title}</b> <span className="badge">{ev.organizer}</span></p>
<p style={{fontSize:14}}>{ev.eventDate} {ev.eventTime} | {ev.place} | {ev.fee||"بدون اشتراك"} | المسجلين {su.length}{ev.seats?"/"+ev.seats:""} {ev.notes}</p>
{st&&<button className={joined||full?"g":"b"} disabled={joined||full} onClick={()=>{upsert("eventSignups",{eventId:ev.id,studentId:st.id},{name:st.name});setMsg("اتسجلت ۞")}}>{joined?"انت مسجل ۞":full?"الأماكن كملت":"سجل اسمي"}</button>}
</div>)})}{!db.events.filter(shown).length&&<p>لسه مفيش رحلات ولا حفلات</p>}</div>);
if(!session)return(<main className="pg">{header}
<div className="c"><h2>۩ تسجيل الدخول</h2>{sel("loginType",["طالب","معلم","مدير"])}
{(form.loginType||"طالب")!=="مدير"&&inp("loginName",(form.loginType||"طالب")==="معلم"?"اسم المعلم":"اسم الطالب")}
{(form.loginType||"طالب")!=="مدير"&&inp("loginPhone","رقم التليفون","tel")}{pass("loginPassword","كلمة المرور")}
<button className="b" style={{width:"100%",padding:13}} onClick={login}>دخول ۞</button></div>
<div className="c"><h2>✦ تسجيل طالب جديد</h2>{inp("name","اسم الطالب الثلاثي")}{inp("phone","رقم ولي الأمر","tel")}
<div className="g2"><div>{inp("age","العمر","number")}</div><div>{inp("juz","حافظ كام جزء؟","number")}</div></div>
{inp("address","محل السكن")}{inp("guardianJob","شغل ولي الأمر")}
{db.groups.length>0&&gSel("groupId")}{pass("password","اعمل كلمة مرور")}
<button className="g" style={{width:"100%",padding:13}} onClick={register}>إرسال طلب الانضمام</button></div></main>);
if(me){const g=gOf(me.groupId),hw=db.homework.filter(h=>h.studentId===me.id).at(-1),
grades=evalU.filter(e=>e.studentId===me.id),lg=grades.at(-1),
pts=ansU.filter(a=>a.studentId===me.id).reduce((n,a)=>n+a.points,0),present=reg(me,db).present,
place=[...approved].sort((a,b)=>b.juz-a.juz).findIndex(s=>s.id===me.id)+1,
nextIn=g?.days.length?Math.min(...g.days.map(d=>(d-today.getDay()+7)%7)):null,
nextDate=nextIn===null?null:new Date(today.getFullYear(),today.getMonth(),today.getDate()+nextIn),
missions=[["listen","اسمع وردك وردد ورا الشيخ"],["memorize",hw?"احفظ: "+hw.memorization:"احفظ 5 آيات"],["review",hw?"راجع: "+hw.review:"راجع آخر سورة"],["adhkar","قول أذكارك"],["quiz","حل المسابقة لو موجودة"]],
lastDate=[...attU.filter(a=>a.groupId===me.groupId).map(a=>a.date),...recU.filter(r=>r.groupId===me.groupId).map(r=>r.date)].at(-1),
myAtt=attU.find(a=>a.studentId===me.id&&a.date===lastDate);
return(<main className="pg">{header}{tab==="home"&&<>
<div style={{borderRadius:"56px 56px 22px 22px",padding:20,marginBottom:12,color:"#fdf6e9",textAlign:"center",border:"2px solid #b8860b",background:"linear-gradient(150deg,#0f3d33,#1d6a55,#0f3d33)"}}>
<h2>أهلا ببطل القرآن {me.name}</h2><p>{rank(me)} ۞ {g?.name||""}</p>
<p>معلمك: {title(tOf(g?.teacherId))||"—"}</p><p>{nextDate?"حلقتك الجاية: "+dText(nextDate)+" "+(g?.time||""):"اسأل معلمك عن ميعادك"}</p>
<div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8}}>
{[[me.juz+"/30","أجزاء"],[pts,"نقطة"],[present,"حضور"],["#"+place,"ترتيبك"]].map(([v,l])=>(
<div key={l} style={{background:"rgba(253,246,233,.15)",borderRadius:14,padding:9}}><b>{v}</b><div style={{fontSize:12}}>{l}</div></div>))}</div>
<b>رحلتك للختمة: {Math.round(me.juz/30*100)}٪</b>
<div style={{background:"rgba(253,246,233,.25)",borderRadius:999,height:18,overflow:"hidden"}}><div style={{width:(me.juz/30*100)+"%",height:"100%",background:"#e8c25e"}}/></div>
{db.meetLink&&<a href={db.meetLink} target="_blank" rel="noreferrer"><button className="g">ادخل الحلقة الأونلاين</button></a>}</div>
<div className="c"><h3>✦ مهمة النهارده ({missions.filter(([k])=>mission[k]).length}/{missions.length})</h3>
{missions.map(([k,l])=>(<label key={k} style={{display:"block",padding:11,marginBottom:8,borderRadius:14,background:mission[k]?"#e6f0ea":"#fffaf0"}}>
<input type="checkbox" checked={!!mission[k]} onChange={e=>setMission(m=>({...m,[k]:e.target.checked}))}/> {l}</label>))}
<button className="b" onClick={()=>setTab("mushaf")}>المصحف</button><button className="g" onClick={()=>setTab("adhkar")}>الأذكار</button></div>
<div className="c"><h3>✧ درجاتي {lg?"| "+lg.date:""}</h3>
<p>حفظ {lg?.memorization??"—"}/10 | مراجعة {lg?.review??"—"}/10 | تربوية {lg?.behavior??"—"}/10 | أحكام {lg?.ahkam??"—"}/10</p>
{grades.slice().reverse().map(e=>(<p key={e.id} style={{fontSize:14}}>{e.date} | حفظ {e.memorization}/10 | مراجعة {e.review}/10 {e.notes}</p>))}</div>
{docsCard(g)}
<div className="c"><h3>◷ آخر حلقة</h3>{lastDate?<><p><b>{lastDate}</b> | حضورك: {myAtt?myAtt.status:"مش متسجل"}</p>
<p>زمايلك سمعوا: {[...new Set(recU.filter(r=>r.groupId===me.groupId&&r.date===lastDate).map(r=>r.surah))].join("، ")||"لسه"}</p>
{db.board.filter(shown).filter(b=>(b.groupId===me.groupId||b.groupId===0)&&b.date===lastDate).map(b=>(<p key={b.id}><b>السبورة: {b.title}</b> {b.body}</p>))}
</>:<p>لسه مفيش حلقة</p>}</div>
<div className="c"><h3>❦ وردي</h3>{hw?<p>حفظ: {hw.memorization} | مراجعة: {hw.review} {hw.notes}</p>:<p>كمل 5 آيات بإتقان</p>}</div>
<div className="c"><h3>◉ تسجيلات المعلم</h3>
{db.voiceNotes.filter(shown).filter(v=>v.studentId===me.id||v.groupId===0||v.groupId===me.groupId).slice().reverse().map(v=>(
<div key={v.id}><p><b>{v.kind}: {v.title}</b> ({v.date})</p><audio controls style={{width:"100%"}} src={aLink(v.link)}/></div>))}</div>
<div className="c"><h3>؟ المسابقات</h3>
{db.quiz.filter(shown).filter(q=>(!q.scope||q.scope==="عام"||+q.scope===me.groupId)&&!db.answers.some(a=>a.studentId===me.id&&a.questionId===q.id)).map(q=>(
<div key={q.id}><p><b>{q.question}</b> ({q.points} نقطة)</p>
{[q.option1,q.option2,q.option3].map(o=>(<button key={o} className="b" onClick={()=>{const ok=o===q.answer;upsert("answers",{studentId:me.id,questionId:q.id},{correct:ok,points:ok?q.points:0});setMsg(ok?"صح ۞":"الإجابة: "+q.answer)}}>{o}</button>))}</div>))}</div>
{visitsCard(me)}{eventsCard(me)}
<div className="c"><h3>۩ لوحة التكريم</h3>
{[...approved].sort((a,b)=>b.juz-a.juz).slice(0,10).map((s,i)=>(<p key={s.id}>{i+1}. {s.name}: {s.juz} جزء {rank(s)}</p>))}</div>
</>}
{tab==="messages"&&(<div className="c"><h2>✉ الرسائل</h2>
{db.board.filter(shown).filter(b=>b.groupId===0||b.groupId===me.groupId).slice().reverse().map(b=>(<p key={b.id}><b>❦ {b.title}</b> {b.body}</p>))}
{db.messages.filter(m=>m.studentId===me.id||m.groupId===0||m.groupId===me.groupId).slice().reverse().map(m=>(
<p key={m.id}><b>{m.sender==="student"?"أنا":"المعلم"}:</b> {m.body}</p>))}{inp("myMessage","ابعت رسالة للمعلم")}
<button className="b" onClick={()=>{if(form.myMessage)add("messages",{sender:"student",studentId:me.id,groupId:me.groupId,body:form.myMessage});set("myMessage","")}}>إرسال</button></div>)}
{tab==="mushaf"&&mushaf}{tab==="adhkar"&&adhkar}
{tab==="more"&&(<div className="c"><h2>❖ المزيد</h2><p>أيام حلقتك: {g?g.days.map(d=>DAYS[d]).join(" و")+" "+(g.time||""):""}</p>
{QUOTES.map(t=><p key={t}>{t}</p>)}<button className="d" onClick={()=>setSession(null)}>خروج</button></div>)}{nav}</main>)}
const tiles=[["dashboard","❖ لوحة التحكم"],["session","◉ الحضور والتسميع"],["studentDb","▣ قاعدة الطلاب"],
...(isAdmin?[["teacherDb","▣ قاعدة المعلمين"]]:[["myProfile","✦ بياناتي"]]),
["visits","◷ الزيارات"],["events","✦ رحلات وحفلات"],["requests","✉ الطلبات"+(pending.length?" ("+pending.length+")":"")],
["students",isAdmin?"☰ إدارة الطلاب":"☰ طلاب مجموعتي"],["certificates","۩ الشهادات"],["homework","❦ الواجب"],
["voice","◎ ريكوردات"],["quiz","؟ المسابقات"],["board","✒ السبورة"],["messages","✉ الرسائل"],["announcements","۩ إعلانات وامتحانات"],
...(isAdmin?[["documents","▣ مستندات"],["manage","⚙ معلمين ومجموعات"],["meet","▣ أونلاين"]]:[])],
sgId=+form.sessionGroup||vGroups[0]?.id||0,sg=gOf(sgId),sStudents=vStudents.filter(s=>s.groupId===sgId),
sISO=form.sessionDate||iso(today),sDate=new Date(sISO+"T12:00:00"),sText=dText(sDate),isDay=!!sg&&sg.days.includes(sDate.getDay()),
gDates=sg?Array.from({length:21},(_,i)=>new Date(today.getFullYear(),today.getMonth(),today.getDate()-7+i)).filter(d=>sg.days.includes(d.getDay())):[],
certS=sOf(+form.certStudent||vStudents[0]?.id||0),certG=certS?gOf(certS.groupId):null,
certType=form.certType||"شهادة تكريم",certReason=form.certReason||(certS?"لتميزه في حفظ القرآن الكريم، وقد أتم حفظ "+certS.juz+" جزء، سائلين الله أن يجعله من أهل القرآن وخاصته":""),
tg=name=>db.groups.find(g=>g.name===name);
return(<main className="pg">{header}{tab==="home"&&<>
<div className="c" style={{background:"#0f3d33"}}>
<div style={{display:"flex",alignItems:"center",gap:10,color:"#fdf6e9",marginBottom:10}}>
<img src="/12345.PNG" alt="" width="44" height="44" style={{borderRadius:"50%",border:"2px solid #b8860b",background:"#fff",objectFit:"cover"}} onError={e=>e.currentTarget.style.display="none"}/>
<img src="/26765.PNG" alt="" width="44" height="44" style={{borderRadius:"50%",border:"2px solid #b8860b",background:"#fff",objectFit:"cover"}} onError={e=>e.currentTarget.style.display="none"}/>
<div><b>حلقات النور</b><div style={{fontSize:13}}>{isAdmin?"المدير: كل المجموعات":title(myT)+": مجموعاتك بس"}</div></div>
<button className="d" style={{marginRight:"auto"}} onClick={()=>setSession(null)}>خروج</button></div>
<div className="ms">{tiles.map(([k,l])=>(<button key={k} className={menu===k?"chipo":"chip"} onClick={()=>{setMenu(k);setForm(f=>({...f,editCol:"",editId:0}))}}>{l}</button>))}</div></div>

{menu==="dashboard"&&(()=>{const series=Array.from({length:14},(_,i)=>{const d=new Date(today.getFullYear(),today.getMonth(),today.getDate()-13+i),t=dText(d);
return{label:d.getDate()+"/"+(d.getMonth()+1),total:attU.filter(a=>a.date===t).length+recU.filter(r=>r.date===t).length+evalU.filter(e=>e.date===t).length+ansU.filter(a=>a.date===t).length+db.messages.filter(m=>m.date===t).length}}),
maxY=Math.max(5,...series.map(x=>x.total)),
sRate=approved.length?Math.round(new Set([...attU.map(a=>a.studentId),...ansU.map(a=>a.studentId)]).size/approved.length*100):0,
tRate=db.teachers.length?Math.round(new Set(tAttU.map(a=>a.teacherId)).size/db.teachers.length*100):0,
gStats=(isAdmin?db.groups:vGroups).map(g=>{const ss=approved.filter(s=>s.groupId===g.id),ids=ss.map(s=>s.id),att=attU.filter(a=>ids.includes(a.studentId)),
present=att.filter(a=>a.status==="حاضر").length,absent=att.filter(a=>a.status==="غائب").length,excused=att.filter(a=>a.status==="معتذر").length,
rec=recU.filter(r=>ids.includes(r.studentId)).length,gr=evalU.filter(e=>ids.includes(e.studentId)),
avg=gr.length?Math.round(gr.reduce((n,e)=>n+e.memorization+e.review,0)/(gr.length*2)*10)/10:0,
hw=db.homework.filter(h=>ids.includes(h.studentId)).length;
return{g,n:ss.length,present,absent,excused,rec,avg,hw,score:present*2+rec*3+hw*2+Math.round(avg*5)-absent*2,rate:ss.length?Math.min(100,Math.round((present+rec+hw)/(ss.length*6)*100)):0}}).sort((a,b)=>b.score-a.score),
st=vStudents.map(s=>({s,...reg(s,db),points:ansU.filter(a=>a.studentId===s.id).reduce((n,a)=>n+a.points,0)})),
bar=(l,v)=>(<div><div style={{display:"flex",justifyContent:"space-between",fontWeight:"bold"}}><span>{l}</span><span>{v}٪</span></div>
<div style={{background:"#eee5cf",borderRadius:999,height:16,overflow:"hidden"}}><div style={{width:v+"%",height:"100%",background:"linear-gradient(90deg,#17594a,#e8c25e)"}}/></div></div>),
allDays=[...new Set([...attU.map(a=>a.date),...recU.map(r=>r.date),...evalU.map(e=>e.date),...tAttU.map(a=>a.date)])].slice(-14).reverse();
return(<><h2>❖ لوحة تحكم {isAdmin?"المدير":"المعلم"}، بيانات صحيحة 100%</h2>
{isAdmin&&<div className="c" style={{border:"2px solid #b8860b",background:"#fdf6e9"}}>
<h3>⚙ تصفير واسترجاع وتدقيق لوحة التحكم</h3>
<p style={{fontSize:14}}>التصفير بيخلي الحضور والغياب والتسميع والدرجات والنقط والرسائل والواجب صفر وبيحتفظ بنسخة للاسترجاع، والطلاب والمعلمين والمجموعات مش هيتمسوا.</p>
<button className="d" style={{padding:12}} onClick={resetDashboard}>تصفير لوحة التحكم</button>
<button className="g" style={{padding:12}} disabled={!db.archive} onClick={restoreDashboard}>{db.archive?"استرجاع آخر تصفير ("+db.archive.at+")":"مفيش استرجاع"}</button>
<button className="b" style={{padding:12}} onClick={auditDashboard}>تدقيق وتصحيح 100%</button>
{(db.resetLog||[]).slice().reverse().slice(0,5).map(x=>(<p key={x.id} style={{fontSize:14}}>◷ {x.action} | {x.date} {x.time}</p>))}</div>}
<div className="c"><h3>◷ متابعة يوم بيوم، اللي اتسجل فعلاً</h3>
{allDays.map(day=>{const att=attU.filter(a=>a.date===day);return(<p key={day} style={{fontSize:14,borderBottom:"1px solid #eee5cf"}}>
<b>{day}</b><br/>حاضر {att.filter(a=>a.status==="حاضر").length} | غائب {att.filter(a=>a.status==="غائب").length} | معتذر {att.filter(a=>a.status==="معتذر").length} | انصراف {depU.filter(x=>x.date===day).length} | تسميع {recU.filter(x=>x.date===day).length} | درجات {evalU.filter(x=>x.date===day).length} | معلمين {tAttU.filter(x=>x.date===day&&x.status==="حاضر").length} | رسائل {db.messages.filter(x=>x.date===day).length} | إجابات {ansU.filter(x=>x.date===day).length}</p>)})}
{!attU.length&&!recU.length&&<p>لسه مفيش حاجة، كل الأرقام صفر</p>}
{pdfBtn("متابعة يوم بيوم",["اليوم","حاضر","غائب","معتذر","انصراف","تسميع","درجات"],allDays.map(day=>{const att=attU.filter(a=>a.date===day);
return[day,att.filter(a=>a.status==="حاضر").length,att.filter(a=>a.status==="غائب").length,att.filter(a=>a.status==="معتذر").length,depU.filter(x=>x.date===day).length,recU.filter(x=>x.date===day).length,evalU.filter(x=>x.date===day).length]}))}</div>
<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
{[[vStudents.length,"الطلاب"],[attU.filter(a=>a.date===todayText&&a.status==="حاضر").length,"حاضرون اليوم"],
[recU.filter(r=>r.date===todayText).length,"تسميعات اليوم"],[Math.round((sRate+tRate)/2)+"٪","نسبة التفاعل"]].map(([v,l])=>(
<div key={l} className="c" style={{textAlign:"center"}}><div style={{fontSize:30,fontWeight:"bold"}}>{v}</div><b>{l}</b></div>))}</div>
<div className="c"><h3>◷ مؤشر التفاعل 14 يوم، سيني أيام وصادي حركات</h3>
<svg viewBox="0 0 340 185" style={{width:"100%",background:"#fffdf7",borderRadius:16}}>
<line x1="20" y1="25" x2="20" y2="150" stroke="#b8860b" strokeWidth="2"/><line x1="20" y1="150" x2="320" y2="150" stroke="#b8860b" strokeWidth="2"/>
<polyline points={series.map((x,i)=>(20+i*300/13)+","+(150-x.total/maxY*125)).join(" ")} fill="none" stroke="#17594a" strokeWidth="3"/>
{series.map((x,i)=>(<g key={i}><circle cx={20+i*300/13} cy={150-x.total/maxY*125} r="4" fill="#b8860b"/><text x={14+i*300/13} y="168" fontSize="8">{x.label}</text><text x={15+i*300/13} y={140-x.total/maxY*125} fontSize="9" fontWeight="bold">{x.total}</text></g>))}
</svg>{bar("اشتراك الطلاب",sRate)}{bar("اشتراك المعلمين",tRate)}</div>
{gStats[0]&&<div className="c" style={{textAlign:"center",background:"#fdf6e9"}}><h3>۩ أكتر مجموعة إنجازاً: {gStats[0].g.name}</h3>
<p>{title(tOf(gStats[0].g.teacherId))} | نقاط {gStats[0].score} | تفاعل {gStats[0].rate}٪ | متوسط {gStats[0].avg}/10</p></div>}
<div className="c"><h3>☰ المجموعات وتفاعلها</h3>
{gStats.map((x,i)=>(<div key={x.g.id} style={{borderBottom:"1px solid #eee",padding:9}}>
<p><b>{i+1}. {x.g.name}</b> | {title(tOf(x.g.teacherId))} | {x.n} طالب | نقاط {x.score}</p>{bar("التفاعل",x.rate)}
<p style={{fontSize:14}}>حاضر {x.present} | غائب {x.absent} | معتذر {x.excused} | تسميع {x.rec} | واجب {x.hw} | متوسط {x.avg}/10</p></div>))}
{pdfBtn("تفاعل المجموعات",["المجموعة","المعلم","الطلاب","التفاعل٪","النقاط","حاضر","غائب","معتذر"],gStats.map(x=>[x.g.name,title(tOf(x.g.teacherId)),x.n,x.rate,x.score,x.present,x.absent,x.excused]))}</div>
<div className="c"><h3>✓ الأكثر حضوراً</h3>{[...st].sort((a,b)=>b.present-a.present).slice(0,5).map(x=>(<p key={x.s.id}><b>{x.s.name}</b> | {gOf(x.s.groupId)?.name} | {x.present} مرة</p>))}</div>
<div className="c"><h3>! الأكثر غياباً</h3>
{[...st].sort((a,b)=>b.absent-a.absent).filter(x=>x.absent).slice(0,5).map(x=>(<div key={x.s.id}>
<p><b>{x.s.name}</b> | غاب {x.absent} | حضر {x.present}</p>
<a href={wa(x.s.phone,"السلام عليكم، الطالب "+x.s.name+" تغيب "+x.absent+" مرة")} target="_blank" rel="noreferrer"><button className="g">شكوى واتساب</button></a>
<a href={wa(x.s.phone,"إنذار من إدارة مدرسة النور: "+x.s.name+" غاب "+x.absent+" مرة")} target="_blank" rel="noreferrer"><button className="d">إنذار واتساب</button></a></div>))}</div>
<div className="c"><h3>۩ المجتهدون وأصحاب الأعذار</h3>
{[...st].sort((a,b)=>(b.s.juz*3+b.present+b.points)-(a.s.juz*3+a.present+a.points)).slice(0,5).map(x=>(
<p key={x.s.id}><b>{x.s.name}</b> | {x.s.juz} جزء | حضر {x.present} | معتذر {x.excused} | نقط {x.points}
<a href={wa(x.s.phone,"نبارك تميز "+x.s.name+" في مدرسة النور ۞")} target="_blank" rel="noreferrer"><button className="b">تكريم واتساب</button></a>
<button className="g" onClick={()=>{setMenu("certificates");set("certStudent",x.s.id)}}>شهادة</button></p>))}
{pdfBtn("أفضل الطلاب",["الاسم","المجموعة","الأجزاء","حضور","غياب","أعذار","نقط"],st.map(x=>[x.s.name,gOf(x.s.groupId)?.name,x.s.juz,x.present,x.absent,x.excused,x.points]))}</div>
{isAdmin&&<div className="c"><h3>✦ تفاعل المعلمين</h3>
{db.teachers.map(t=>{const r=tAttU.filter(a=>a.teacherId===t.id);
return(<p key={t.id}><b>{title(t)}</b> | حاضر {r.filter(a=>a.status==="حاضر").length} | غائب {r.filter(a=>a.status==="غائب").length} | إجازة {r.filter(a=>a.status==="إجازة").length}</p>)})}</div>}
{visitsCard(null)}{eventsCard(null)}{docsCard(null)</>)})()}

{menu==="studentDb"&&(<div><h2>▣ قاعدة بيانات الطلاب</h2>
{pdfBtn("قاعدة الطلاب",["الاسم","العمر","المجموعة","المعلم","الأيام","الميعاد","الأجزاء","التليفون","السكن","شغل ولي الأمر","حضور","غياب"],
vStudents.map(s=>{const g=gOf(s.groupId),r=reg(s,db);return[s.name,s.age,g?.name,title(tOf(g?.teacherId)),g?.days.map(d=>DAYS[d]).join(" و"),g?.time,s.juz,s.phone,s.address,s.guardianJob,r.present,r.absent]}))}
<div className="c"><h3>➕ إضافة طالب</h3>{inp("dbName","اسم الطالب")}{inp("dbPhone","رقم ولي الأمر","tel")}
<div className="g2"><div>{inp("dbAge","العمر","number")}</div><div>{inp("dbJuz","الأجزاء","number")}</div></div>
{inp("dbAddress","محل السكن")}{inp("dbGuardianJob","شغل ولي الأمر")}{gSel("dbGroupId",vGroups)}{pass("dbPassword","كلمة المرور")}
<button className="b" style={{width:"100%",padding:12}} onClick={()=>addStudent("db")}>إضافة الطالب</button></div>
{inp("dbSearch","ابحث بالطالب أو المجموعة أو المعلم")}
{vStudents.filter(s=>{const g=gOf(s.groupId),q=form.dbSearch||"";return!q||s.name.includes(q)||(g?.name||"").includes(q)||(tOf(g?.teacherId)?.name||"").includes(q)}).map(s=>{
const g=gOf(s.groupId),r=reg(s,db),deps=depU.filter(d=>d.studentId===s.id),gr=evalU.filter(e=>e.studentId===s.id).slice().reverse(),last=gr[0];
return(<div key={s.id} className="c"><h3>{s.name} <span className="badge">{rank(s)}</span><span className="badge">{r.regular?"منتظم ۞":"غير منتظم"}</span></h3>
<Row l="العمر والمجموعة والمعلم" v={s.age+" سنة | "+(g?.name||"")+" | "+title(tOf(g?.teacherId))}/>
<Row l="الأيام والميعاد" v={(g?.days.map(d=>DAYS[d]).join(" و")||"")+" "+(g?.time||"")}/>
<Row l="الأجزاء والتليفون" v={s.juz+" جزء | "+s.phone}/>
<Row l="السكن وشغل ولي الأمر" v={(s.address||"")+" | "+(s.guardianJob||"")}/>
<Row l="حضور وغياب وأعذار" v={r.present+(r.rate!==null?" ("+r.rate+"٪)":"")+" | "+r.absent+" | "+r.excused}/>
<Row l="الانصراف" v={deps.length+(deps.at(-1)?" | آخر: "+deps.at(-1).date+" "+deps.at(-1).time:"")}/>
<Row l="آخر درجات" v={last?"حفظ "+last.memorization+"/10 | مراجعة "+last.review+"/10 | تربوية "+last.behavior+"/10 | أحكام "+(last.ahkam??"—")+"/10":"لسه"}/>
{gr.slice(0,5).map(e=>(<p key={e.id} style={{fontSize:14}}>{e.date} | حفظ {e.memorization} | مراجعة {e.review} {e.notes}</p>))}
<button className="g" onClick={()=>set("editStudent",form.editStudent===s.id?0:s.id)}>قسم التعديل</button>
<button className="d" onClick={()=>confirm("حذف "+s.name+"؟")&&del("students",s.id)}>حذف الطالب</button>{quickWa(s)}
{form.editStudent===s.id&&<div style={{background:"#fffaf0",border:"1px solid #c9b98a",borderRadius:16,padding:13,marginTop:10}}>
<h4>تعديل بيانات {s.name}، من غير إضافة طالب جديد</h4>
{[["name","الاسم"],["phone","رقم ولي الأمر"],["age","العمر","number"],["juz","الأجزاء","number"],["address","محل السكن"],["guardianJob","شغل ولي الأمر"]].map(([k,l,t])=>(
<input key={k} className="i" type={t||"text"} placeholder={l} value={form["e_"+k+"_"+s.id]??s[k]??""} onChange={e=>set("e_"+k+"_"+s.id,e.target.value)}/>))}
<div style={{position:"relative"}}><input className="i" style={{paddingLeft:92}} type={showPass["ePass_"+s.id]?"text":"password"} placeholder="كلمة المرور"
value={form["ePass_"+s.id]??s.password} onChange={e=>set("ePass_"+s.id,e.target.value)}/>
<button type="button" onClick={()=>setShowPass(v=>({...v,["ePass_"+s.id]:!v["ePass_"+s.id]}))}
style={{position:"absolute",left:7,top:9,height:40,padding:"0 12px",borderRadius:999,border:"1px solid #c9b98a",background:"#fdf6e9",cursor:"pointer",fontWeight:"bold"}}>{showPass["ePass_"+s.id]?"🙈 إخفاء":"👁️ إظهار"}</button></div>
<select className="i" value={form["eGroup_"+s.id]??s.groupId} onChange={e=>set("eGroup_"+s.id,+e.target.value)}>
{vGroups.map(x=>(<option key={x.id} value={x.id}>{x.name}</option>))}</select>
<button className="b" style={{width:"100%",padding:12}} onClick={()=>{
upd("students",s.id,{name:form["e_name_"+s.id]??s.name,phone:form["e_phone_"+s.id]??s.phone,age:+form["e_age_"+s.id]||s.age,juz:Math.min(30,+form["e_juz_"+s.id]||s.juz),address:form["e_address_"+s.id]??s.address,guardianJob:form["e_guardianJob_"+s.id]??s.guardianJob,password:form["ePass_"+s.id]??s.password,groupId:+form["eGroup_"+s.id]||s.groupId});
set("editStudent",0);setMsg("اتعدلت البيانات بس ۞")}}>حفظ التعديل بس</button></div>}
</div>)})}</div>)}

{isAdmin&&menu==="teacherDb"&&(<div><h2>▣ قاعدة بيانات المعلمين، للمدير بس</h2>
{pdfBtn("قاعدة المعلمين",["الاسم","التليفون","السكن","المؤهل","شغلانة تانية","الإجازة","المجموعات","الطلاب","حضور","غياب","إجازات"],
db.teachers.map(t=>{const gs=db.groups.filter(g=>g.teacherId===t.id),r=tAttU.filter(a=>a.teacherId===t.id);
return[title(t),t.phone,t.residence,t.qualification,t.otherJob,t.certified==="مجاز"?t.ijaza||"مجاز":"غير مجاز",gs.map(g=>g.name).join("، "),approved.filter(s=>gs.some(g=>g.id===s.groupId)).length,r.filter(a=>a.status==="حاضر").length,r.filter(a=>a.status==="غائب").length,r.filter(a=>a.status==="إجازة").length]}))}
<div className="c"><h3>➕ إضافة معلم</h3>{inp("tName","اسم المعلم")}{inp("tPhone","رقم التليفون","tel")}
<select className="i" value={form.tGender||"ذكر"} onChange={e=>set("tGender",e.target.value)}><option>ذكر</option><option>أنثى</option></select>
{pass("tPassword","كلمة السر")}
<button className="b" style={{width:"100%",padding:12}} onClick={()=>{if(!form.tName)return setMsg("اكتب الاسم");
add("teachers",{name:norm(form.tName),phone:form.tPhone||"",password:form.tPassword||"1234",gender:form.tGender||"ذكر",certified:"غير مجاز",residence:"",qualification:"",otherJob:"",nationalId:"",ijaza:""});setMsg("اتضاف المعلم ۞")}}>إضافة المعلم</button></div>
{inp("tSearch","ابحث باسم المعلم")}
{db.teachers.filter(t=>!form.tSearch||t.name.includes(form.tSearch)).map(t=>{
const gs=db.groups.filter(g=>g.teacherId===t.id),r=tAttU.filter(a=>a.teacherId===t.id),deps=r.filter(a=>a.departureTime);
return(<div key={t.id} className="c"><h3>{title(t)} <span className="badge">{t.certified||"غير مجاز"}</span></h3>
<Row l="التليفون والسكن" v={t.phone+" | "+(t.residence||"")}/>
<Row l="المؤهل وشغلانة تانية" v={(t.qualification||"")+" | "+(t.otherJob||"")}/>
<Row l="الرقم القومي والإجازة" v={mask(t.nationalId)+" | "+(t.certified==="مجاز"?t.ijaza||"مجاز":"غير مجاز")}/>
<Row l="المجموعات وعدد طلابه" v={gs.map(g=>g.name).join("، ")+" | "+approved.filter(s=>gs.some(g=>g.id===s.groupId)).length}/>
<Row l="حضور وغياب وإجازة وانصراف" v={r.filter(a=>a.status==="حاضر").length+" | "+r.filter(a=>a.status==="غائب").length+" | "+r.filter(a=>a.status==="إجازة").length+" | "+deps.length}/>
<b>النهارده {todayText}، مرة واحدة بس</b>
<div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:7}}>
{["حاضر","غائب","إجازة"].map(st=>(<button key={st} className={st==="حاضر"?"b":st==="غائب"?"d":"g"} style={{margin:0,padding:10}}
onClick={()=>{upsert("teacherAttendance",{teacherId:t.id,date:todayText},{status:st,arrivalTime:st==="حاضر"?nowT():""});setMsg(title(t)+": "+st+" مرة واحدة")}}>{st}</button>))}
<button className="g" style={{margin:0,padding:10}} onClick={()=>upsert("teacherAttendance",{teacherId:t.id,date:todayText},{status:"حاضر",departureTime:nowT()})}>انصراف</button></div>
{r.slice().reverse().slice(0,5).map(a=>(<p key={a.id} style={{fontSize:14}}>{a.date} | {a.status} {a.arrivalTime} {a.departureTime}</p>))}
<button className="g" onClick={()=>set("editTeacher",form.editTeacher===t.id?0:t.id)}>قسم التعديل</button>
<button className="d" onClick={()=>confirm("حذف "+title(t)+"؟")&&del("teachers",t.id)}>حذف المعلم</button>
{form.editTeacher===t.id&&<div style={{background:"#fffaf0",border:"1px solid #c9b98a",borderRadius:16,padding:13,marginTop:10}}>
<h4>تعديل بيانات {title(t)}، من غير إضافة معلم جديد</h4>
<input className="i" placeholder="الاسم" value={form["etName_"+t.id]??t.name} onChange={e=>set("etName_"+t.id,e.target.value)}/>
<input className="i" placeholder="التليفون" value={form["etPhone_"+t.id]??t.phone} onChange={e=>set("etPhone_"+t.id,e.target.value)}/>
<div style={{position:"relative"}}><input className="i" style={{paddingLeft:92}} type={showPass["etPass_"+t.id]?"text":"password"} placeholder="كلمة السر"
value={form["etPass_"+t.id]??t.password} onChange={e=>set("etPass_"+t.id,e.target.value)}/>
<button type="button" onClick={()=>setShowPass(v=>({...v,["etPass_"+t.id]:!v["etPass_"+t.id]}))}
style={{position:"absolute",left:7,top:9,height:40,padding:"0 12px",borderRadius:999,border:"1px solid #c9b98a",background:"#fdf6e9",cursor:"pointer",fontWeight:"bold"}}>{showPass["etPass_"+t.id]?"🙈 إخفاء":"👁️ إظهار"}</button></div>
{tFields("t_"+t.id+"_",t)}
<button className="b" style={{width:"100%",padding:12}} onClick={()=>{
upd("teachers",t.id,{name:form["etName_"+t.id]??t.name,phone:form["etPhone_"+t.id]??t.phone,password:form["etPass_"+t.id]??t.password,...tData("t_"+t.id+"_",t)});
set("editTeacher",0);setMsg("اتعدلت البيانات بس ۞")}}>حفظ التعديل بس</button></div>}
</div>)})}</div>)}

{!isAdmin&&myT&&menu==="myProfile"&&(<div className="c"><h3>✦ بياناتي الشخصية</h3>
<p>{title(myT)} | {myT.phone}</p>{tFields("my_",myT)}
<button className="b" style={{width:"100%",padding:12}} onClick={()=>{upd("teachers",myT.id,tData("my_",myT));setMsg("اتحفظت بياناتك ۞")}}>حفظ بياناتي</button>
<h4>مجموعاتي</h4>{vGroups.map(g=>(<p key={g.id}>۞ <b>{g.name}</b> | {g.days.map(d=>DAYS[d]).join(" و")} {g.time} | {approved.filter(s=>s.groupId===g.id).length} طالب</p>))}
<h4>حضوري وانصرافي، مرة واحدة في اليوم</h4>
<button className="b" onClick={()=>upsert("teacherAttendance",{teacherId:myT.id,date:todayText},{status:"حاضر",arrivalTime:nowT()})}>تسجيل حضور</button>
<button className="g" onClick={()=>upsert("teacherAttendance",{teacherId:myT.id,date:todayText},{status:"حاضر",departureTime:nowT()})}>تسجيل انصراف</button>
{tAttU.filter(a=>a.teacherId===myT.id).slice().reverse().slice(0,7).map(a=>(<p key={a.id} style={{fontSize:14}}>{a.date} | {a.status} {a.arrivalTime} {a.departureTime}</p>))}</div>)}

{menu==="visits"&&<Crud col="visits" head="◷ مواعيد الزيارات" can={isAdmin}
fields={[["title","العنوان"],["organizer","الجهة","text",["مدرسة النور","رعاية الحفظة","جهة أخرى"]],["visitor","الزائر"],["visitDate","اليوم والتاريخ"],["visitTime","الساعة"],["place","المكان"],["purpose","الهدف"],["target","لمين","text",["الكل","المعلمين",...db.groups.map(g=>g.name)]]]}
extra={row=>({groupId:tg(row.target)?.id||0,target:tg(row.target)?"مجموعة":row.target})}/>}
{menu==="events"&&<Crud col="events" head="✦ الرحلات والحفلات" can={canEv}
fields={[["type","النوع","text",["رحلة","حفلة"]],["title","الاسم"],["organizer","الجهة","text",["مدرسة النور","رعاية الحفظة","جهة أخرى"]],["eventDate","اليوم والتاريخ"],["eventTime","الساعة"],["place","المكان والتجمع"],["fee","الاشتراك"],["seats","عدد الأماكن","number"],["notes","ملاحظات"],["target","لمين","text",["الكل",...db.groups.map(g=>g.name)]]]}
extra={row=>({groupId:tg(row.target)?.id||0,target:tg(row.target)?"مجموعة":"الكل"})}/>}

{menu==="session"&&(<div className="c"><h3>◉ الحضور والتسميع، مرة واحدة في اليوم</h3>
{gSel("sessionGroup",vGroups)}<input className="i" type="date" value={sISO} onChange={e=>set("sessionDate",e.target.value)}/>
<div style={{background:"#fdf6e9",borderRadius:14,padding:11,textAlign:"center"}}><b>{sText}</b>
{sg&&<div style={{fontSize:14}}>{isDay?"يوم حلقة "+sg.name+" "+(sg.time||"")+"، كل طالب مرة واحدة وأي دوسة تانية تعديل":"مش يوم حلقة "+sg.name+"، أيامها "+sg.days.map(d=>DAYS[d]).join(" و")+"، ومش هيتسجل حضور ولا درجات"}</div>}</div>
{gDates.map(d=>(<button key={iso(d)} className={iso(d)===sISO?"g":"b"} onClick={()=>set("sessionDate",iso(d))}>{dText(d)}</button>))}
{sg&&<div><label><input type="checkbox" checked={sg.hasAhkam!==false} onChange={e=>upd("groups",sg.id,{hasAhkam:e.target.checked})}/> أحكام</label>
<label style={{margin:8}}><input type="checkbox" checked={sg.hasTarbawi!==false} onChange={e=>upd("groups",sg.id,{hasTarbawi:e.target.checked})}/> تربوي</label></div>}
{pdfBtn("حضور "+(sg?.name||"")+" "+sText,["الطالب","الحضور","السورة","التقدير","حفظ","مراجعة","تربوية","أحكام"],
sStudents.map(s=>{const a=attU.find(x=>x.studentId===s.id&&x.date===sText),r=recU.find(x=>x.studentId===s.id&&x.date===sText),g=evalU.find(x=>x.studentId===s.id&&x.date===sText);
return[s.name,a?.status,r?.surah,r?.grade,g?.memorization,g?.review,g?.behavior,g?.ahkam]}))}
{sStudents.map(s=>{const a=attU.find(x=>x.studentId===s.id&&x.date===sText),dep=depU.find(x=>x.studentId===s.id&&x.date===sText),gr=evalU.find(x=>x.studentId===s.id&&x.date===sText);
return(<div key={s.id} style={{border:"1px solid #e3ddcf",borderRadius:16,padding:13,marginTop:12}}>
<b>{s.name}</b> <span style={{fontSize:13}}>{s.age} سنة | {rank(s)} | {s.juz} جزء</span>
{a&&<span className="badge">{a.status}</span>}{dep&&<span className="badge">انصرف {dep.time}</span>}
{gr&&<span className="badge">حفظ {gr.memorization}/10 مراجعة {gr.review}/10</span>}
<div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:7,margin:"9px 0"}}>
{["حاضر","غائب","معتذر"].map(st=>(<button key={st} disabled={!isDay} className={st==="حاضر"?"b":st==="غائب"?"d":"g"} style={{margin:0,padding:11,opacity:isDay?1:.45}}
onClick={()=>{upsert("attendance",{studentId:s.id,date:sText},{groupId:sgId,status:st,time:nowT()});setMsg(s.name+": "+st+"، سجل واحد بس")}}>{st}</button>))}
<button disabled={!isDay} className="g" style={{margin:0,padding:11,opacity:isDay?1:.45}}
onClick={()=>upsert("departures",{studentId:s.id,date:sText},{groupId:sgId,time:nowT()})}>انصراف</button></div>
<div className="g2">
<select className="i" value={form["surah_"+s.id]||SUR[0]} onChange={e=>set("surah_"+s.id,e.target.value)}>{SUR.map(x=><option key={x}>{x}</option>)}</select>
<select className="i" value={form["grade_"+s.id]||"ممتاز"} onChange={e=>set("grade_"+s.id,e.target.value)}>{["يحتاج إعادة","جيد","جيد جدا","ممتاز"].map(x=><option key={x}>{x}</option>)}</select>
<input className="i" placeholder="الحفظ /10" type="number" onChange={e=>set("mem_"+s.id,e.target.value)}/>
<input className="i" placeholder="المراجعة /10" type="number" onChange={e=>set("rev_"+s.id,e.target.value)}/>
{sg?.hasTarbawi!==false&&<input className="i" placeholder="التربوية /10" type="number" onChange={e=>set("beh_"+s.id,e.target.value)}/>}
{sg?.hasAhkam!==false&&<input className="i" placeholder="الأحكام /10" type="number" onChange={e=>set("ahk_"+s.id,e.target.value)}/>}</div>
<input className="i" placeholder="ملاحظة" onChange={e=>set("note_"+s.id,e.target.value)}/>
<button disabled={!isDay} className="b" style={{width:"100%",padding:12,opacity:isDay?1:.45}} onClick={()=>{
upsert("recitations",{studentId:s.id,date:sText},{groupId:sgId,surah:form["surah_"+s.id]||SUR[0],grade:form["grade_"+s.id]||"ممتاز",notes:form["note_"+s.id]||""});
upsert("evaluations",{studentId:s.id,date:sText},{memorization:Math.min(10,+form["mem_"+s.id]||0),review:Math.min(10,+form["rev_"+s.id]||0),behavior:Math.min(10,form["beh_"+s.id]===undefined?10:+form["beh_"+s.id]),ahkam:Math.min(10,+form["ahk_"+s.id]||0),notes:form["note_"+s.id]||""});
setMsg("اتسجل "+s.name+" مرة واحدة")}}>حفظ التسميع والدرجات مرة واحدة</button>{quickWa(s)}</div>)})}</div>)}

{menu==="requests"&&(<div className="c"><h3>✉ طلبات الانضمام</h3>
{(isAdmin?pending:pending.filter(s=>vGroups.some(g=>g.id===s.groupId))).map(s=>(
<div key={s.id}><p><b>{s.name}</b> | {s.phone} | {s.age} سنة | {s.juz} جزء</p>{gSel("req_"+s.id,vGroups)}
<button className="b" onClick={()=>upd("students",s.id,{status:"approved",groupId:+form["req_"+s.id]||s.groupId})}>قبول</button>
<button className="d" onClick={()=>upd("students",s.id,{status:"rejected"})}>رفض</button></div>))}
{!pending.length&&<p>مفيش طلبات ۞</p>}</div>)}

{menu==="students"&&(<div className="c"><h3>☰ {isAdmin?"إدارة الطلاب":"طلاب مجموعتي"}</h3>
{inp("newName","اسم طالب")}{inp("newPhone","رقم ولي الأمر","tel")}
<div className="g2"><div>{inp("newAge","العمر","number")}</div><div>{inp("newJuz","الأجزاء","number")}</div></div>
{inp("newAddress","السكن")}{inp("newGuardianJob","شغل ولي الأمر")}{gSel("newGroupId",vGroups)}{pass("newPassword","كلمة المرور")}
<button className="b" style={{width:"100%",padding:12}} onClick={()=>addStudent("new")}>إضافة طالب</button>
{pdfBtn("إدارة الطلاب",["الاسم","العمر","التليفون","المجموعة","المعلم","الأجزاء","الحالة"],(isAdmin?db.students:vStudents).map(s=>[s.name,s.age,s.phone,gOf(s.groupId)?.name,title(tOf(gOf(s.groupId)?.teacherId)),s.juz,s.status]))}
{inp("search","ابحث بالاسم أو التليفون")}
{(isAdmin?db.students:vStudents).filter(s=>!form.search||s.name.includes(form.search)||s.phone.includes(form.search)).map(s=>(
<div key={s.id} style={{borderBottom:"1px solid #eee",padding:9}}>
<input className="i" value={form["en_"+s.id]??s.name} onChange={e=>set("en_"+s.id,e.target.value)}/>
<p style={{fontSize:14}}>{s.age} سنة | {s.phone} | {gOf(s.groupId)?.name} | {title(tOf(gOf(s.groupId)?.teacherId))} | {s.juz} جزء</p>
{gSel("move_"+s.id,vGroups)}
<button className="b" onClick={()=>upd("students",s.id,{name:form["en_"+s.id]??s.name,groupId:+form["move_"+s.id]||s.groupId,status:"approved"})}>حفظ ونقل</button>
<button className="b" onClick={()=>upd("students",s.id,{juz:Math.min(30,s.juz+1)})}>جزء حفظ</button>
<button className="g" onClick={()=>setMenu("studentDb")}>قسم التعديل</button>
{quickWa(s)}<button className="d" onClick={()=>confirm("حذف "+s.name+"؟")&&del("students",s.id)}>حذف</button></div>))}</div>)}

{menu==="certificates"&&(<div className="c"><h3>۩ الشهادات، باللوجوهات والإمضاءات</h3>
{sSel("certStudent")}{sel("certType",["شهادة تكريم","شهادة تقدير","شهادة تفوق","شهادة إتمام جزء","شهادة ختم القرآن","شهادة حسن سلوك","شهادة انتظام"])}
{inp("certReason","سبب التكريم")}{inp("certSupervisor","اسم المشرف العام")}{inp("certDirector","اسم مدير المدرسة")}
{certS&&<><div style={{border:"4px double #b8860b",borderRadius:18,padding:18,textAlign:"center",background:"#fdf6e9"}}>
<div style={{display:"flex",justifyContent:"space-between"}}>
<div><img src="/12345.PNG" alt="مدرسة النور" width="72" height="72" style={{borderRadius:"50%",border:"3px solid #b8860b",objectFit:"cover",background:"#fff"}} onError={e=>e.currentTarget.style.display="none"}/><div style={{fontSize:11,fontWeight:"bold"}}>مدرسة النور</div></div>
<div><img src="/26765.PNG" alt="جمعية تنمية المجتمع" width="72" height="72" style={{borderRadius:"50%",border:"3px solid #b8860b",objectFit:"cover",background:"#fff"}} onError={e=>e.currentTarget.style.display="none"}/><div style={{fontSize:11,fontWeight:"bold"}}>جمعية تنمية المجتمع ورعاية الحفظة</div></div></div>
<h3>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</h3><h2>{certType}</h2>
<p style={{fontSize:26,fontWeight:"bold",color:"#b8860b"}}>{certS.name}</p><p>{certReason}</p>
<p>{certG?.name} | {certS.juz} جزء | {rank(certS)} | {todayText}</p>
<div style={{display:"flex",gap:12,marginTop:36}}>
{[["المشرف العام",form.certSupervisor||""],["مدير المدرسة",form.certDirector||""],["معلم المجموعة",title(tOf(certG?.teacherId))]].map(([r,n])=>(
<div key={r} style={{flex:1}}><div style={{height:28,fontWeight:"bold"}}>{n}</div>
<div style={{borderTop:"2px solid #17594a",fontWeight:"bold"}}>{r}</div><div style={{fontSize:12}}>الإمضاء</div></div>))}</div></div>
<button className="b" style={{width:"100%",padding:12}} onClick={()=>save("certificates",{studentId:certS.id,type:certType,reason:certReason,groupId:certS.groupId},"اتسجلت الشهادة ۩")}>حفظ الشهادة</button>
<button className="g" style={{width:"100%",padding:12}} onClick={()=>printCert(certS,certType,certReason)}>طباعة PDF باللوجوهات والإمضاءات</button>
<a href={wa(certS.phone,"نبارك للطالب "+certS.name+" حصوله على "+certType+" ۞")} target="_blank" rel="noreferrer"><button className="b">واتساب ولي الأمر</button></a></>}
{pdfBtn("الشهادات",["الطالب","المجموعة","النوع","السبب","التاريخ"],db.certificates.filter(c=>isAdmin||vStudents.some(s=>s.id===c.studentId)).map(c=>[sOf(c.studentId)?.name,gOf(c.groupId)?.name,c.type,c.reason,c.date]))}
{db.certificates.filter(c=>isAdmin||vStudents.some(s=>s.id===c.studentId)).slice().reverse().map(c=>(
<div key={c.id}><p><b>{c.type}</b> | {sOf(c.studentId)?.name} | {c.date}</p><p style={{fontSize:14}}>{c.reason}</p>
<button className="g" onClick={()=>edit("certificates",c,{certStudent:c.studentId,certType:c.type,certReason:c.reason})}>تعديل</button>
<button className="d" onClick={()=>del("certificates",c.id)}>حذف</button>
<button className="b" onClick={()=>sOf(c.studentId)&&printCert(sOf(c.studentId),c.type,c.reason)}>PDF</button></div>))}</div>)}

{menu==="homework"&&(<div className="c"><h3>❦ الواجب</h3>{sSel()}
<div className="g2"><div>{inp("hwMem","الحفظ الجديد")}</div><div>{inp("hwRev","المراجعة")}</div></div>{inp("hwNotes","ملاحظة")}
<button className="b" style={{width:"100%",padding:12}} onClick={()=>{add("homework",{studentId:+form.targetStudent||vStudents[0]?.id,memorization:form.hwMem||"",review:form.hwRev||"",notes:form.hwNotes||""});setMsg("اتنزل الواجب ۞")}}>تنزيل الواجب</button>
{db.homework.filter(h=>vStudents.some(s=>s.id===h.studentId)).slice().reverse().slice(0,10).map(h=>(
<p key={h.id} style={{fontSize:14}}>{h.date} | {sOf(h.studentId)?.name} | {h.memorization} | {h.review}
<button className="d" onClick={()=>del("homework",h.id)}>حذف</button></p>))}</div>)}

{menu==="voice"&&<Crud col="voiceNotes" head="◎ ريكوردات بمدة ظهور"
fields={[["kind","النوع","text",["قراءة الجديد","تصحيح أخطاء","مراجعة","موعظة"]],["title","العنوان"],["link","لينك Google Drive"],["target","لمين","text",["الكل",...vGroups.map(g=>g.name),...vStudents.map(s=>s.name)]]]}
extra={row=>{const st=vStudents.find(s=>s.name===row.target);return{groupId:tg(row.target)?.id||0,studentId:st?.id||0}}}/>}
{menu==="quiz"&&<Crud col="quiz" head="؟ المسابقات، العامة للمدير والخاصة لمعلم المجموعة" can={canQuiz}
fields={[["scope","النوع","text",[...(isAdmin?["عام"]:[]),...vGroups.map(g=>String(g.id))]],["question","السؤال"],["option1","اختيار 1"],["option2","اختيار 2"],["option3","اختيار 3"],["answer","الإجابة الصح"],["points","النقط","number"]]}/>}
{menu==="board"&&<Crud col="board" head="✒ السبورة بمدة ظهور"
fields={[["title","عنوان الدرس"],["body","الشرح"],["link","لينك"],["target","لمين","text",["الكل",...vGroups.map(g=>g.name)]]]}
extra={row=>({groupId:tg(row.target)?.id||0})}/>}
{menu==="announcements"&&<Crud col="announcements" head="۩ إعلانات وامتحانات" can={canAnn}
fields={[["kind","النوع","text",["إعلان","امتحان حفظ","امتحان مراجعة","امتحان أحكام"]],["title","العنوان"],["body","التفاصيل"],["examDate","الموعد"],["target","لمين","text",["الكل","المعلمين",...vGroups.map(g=>g.name)]]]}
extra={row=>({groupId:tg(row.target)?.id||0,target:tg(row.target)?"مجموعة":row.target})}/>}

{menu==="messages"&&(<div className="c"><h3>✉ الرسائل</h3>{sSel()}{inp("tMsg","رسالة للطالب")}
<button className="b" onClick={()=>{if(form.tMsg)add("messages",{sender:"teacher",studentId:+form.targetStudent||vStudents[0]?.id,groupId:sOf(+form.targetStudent)?.groupId||0,body:form.tMsg});set("tMsg","")}}>إرسال</button>
{db.messages.slice().reverse().map(m=>(<p key={m.id}><b>{m.sender==="student"?sOf(m.studentId)?.name:"المعلم"}:</b> {m.body}
<button className="d" onClick={()=>del("messages",m.id)}>حذف</button></p>))}</div>)}

{isAdmin&&menu==="documents"&&(<div className="c"><h3>▣ مستندات</h3>
{inp("docTitle","العنوان")}{sel("docKind",["أحكام","تربوي"])}
<input className="i" type="file" onChange={e=>{const f=e.target.files?.[0];if(!f)return;
if(f.size>3*1024*1024)return setMsg("الملف كبير");
const r=new FileReader();r.onload=()=>add("documents",{title:form.docTitle||f.name,kind:form.docKind||"أحكام",fileName:f.name,dataUrl:r.result});r.readAsDataURL(f)}}/>
{db.documents.map(d=>(<p key={d.id}><b>{d.kind}: {d.title}</b> <a href={d.dataUrl} download={d.fileName}>تنزيل</a>
<button className="d" onClick={()=>del("documents",d.id)}>حذف</button></p>))}</div>)}

{isAdmin&&menu==="manage"&&(<>
<div className="c"><h3>⚙ سماح المعلمين</h3>
{[["events","الرحلات والحفلات"],["announcements","الإعلانات والامتحانات"],["quiz","المسابقات"]].map(([k,l])=>(
<label key={k} style={{display:"block",padding:8,fontWeight:"bold"}}>
<input type="checkbox" checked={db.permissions?.[k]!==false}
onChange={e=>setDb(d=>({...d,permissions:{...d.permissions,[k]:e.target.checked}}))}/> {l}</label>))}</div>
<div className="c"><h3>☰ المجموعات</h3>{inp("groupName","اسم المجموعة")}
<select className="i" value={form.groupTeacher||db.teachers[0]?.id||""} onChange={e=>set("groupTeacher",+e.target.value)}>
{db.teachers.map(t=>(<option key={t.id} value={t.id}>{title(t)}</option>))}</select>
{inp("groupTime","الميعاد")}
<div>{DAYS.map((d,i)=>(<label key={d} style={{margin:6,display:"inline-block"}}>
<input type="checkbox" checked={(form.groupDays||[]).includes(i)}
onChange={e=>set("groupDays",e.target.checked?[...(form.groupDays||[]),i]:(form.groupDays||[]).filter(x=>x!==i))}/> {d}</label>))}</div>
<button className="g" style={{width:"100%"}} onClick={()=>{
if(!form.groupName||!(form.groupDays||[]).length)return setMsg("اكتب الاسم واختر الأيام");
save("groups",{name:form.groupName,teacherId:+form.groupTeacher||db.teachers[0]?.id||0,time:form.groupTime||"",days:form.groupDays,hasAhkam:true,hasTarbawi:true},"اتضافت المجموعة ۞")}}>حفظ المجموعة</button>
{db.groups.map(g=>(<p key={g.id}><b>{g.name}</b> | {title(tOf(g.teacherId))} | {g.days.map(d=>DAYS[d]).join(" و")} {g.time}
<button className="d" onClick={()=>confirm("حذف "+g.name+"؟")&&del("groups",g.id)}>حذف</button></p>))}</div></>)}

{isAdmin&&menu==="meet"&&(<div className="c"><h3>▣ أونلاين وكلمة سر المدير</h3>
{inp("meetInput","لينك الحلقة الأونلاين")}
<button className="b" onClick={()=>{setDb(d=>({...d,meetLink:form.meetInput||""}));setMsg("اتحفظ اللينك ۞")}}>حفظ اللينك</button>
{pass("newAdminPass","كلمة سر مدير جديدة")}
<button className="g" onClick={()=>{if((form.newAdminPass||"").length<4)return setMsg("4 حروف على الأقل");
setDb(d=>({...d,adminPassword:form.newAdminPass}));setMsg("اتغيرت كلمة السر ۞")}}>تغيير كلمة السر</button></div>)}
</>}
{tab==="messages"&&<div className="c"><h2>✉ الرسائل</h2>
{db.messages.slice().reverse().map(m=>(<p key={m.id}><b>{m.sender==="student"?sOf(m.studentId)?.name:"المعلم"}:</b> {m.body}</p>))}</div>}
{tab==="mushaf"&&mushaf}{tab==="adhkar"&&adhkar}
{tab==="more"&&<div className="c"><h2>❖ المزيد</h2><button className="d" onClick={()=>setSession(null)}>خروج</button></div>}
{nav}</main>);
}
