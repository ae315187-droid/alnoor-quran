"use client";
import{useEffect,useState}from"react";
// مدرسة النور لتحفيظ القرآن الكريم بالجارحي - جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم
const ADMIN_PASSWORD="98765";
const DAYS=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
const MONTHS=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
const SURAHS="الفاتحة البقرة آل-عمران النساء المائدة الأنعام الأعراف الأنفال التوبة يونس هود يوسف الرعد إبراهيم الحجر النحل الإسراء الكهف مريم طه الأنبياء الحج المؤمنون النور الفرقان الشعراء النمل القصص العنكبوت الروم لقمان السجدة الأحزاب سبأ فاطر يس الصافات ص الزمر غافر فصلت الشورى الزخرف الدخان الجاثية الأحقاف محمد الفتح الحجرات ق الذاريات الطور النجم القمر الرحمن الواقعة الحديد المجادلة الحشر الممتحنة الصف الجمعة المنافقون التغابن الطلاق التحريم الملك القلم الحاقة المعارج نوح الجن المزمل المدثر القيامة الإنسان المرسلات النبأ النازعات عبس التكوير الانفطار المطففين الانشقاق البروج الطارق الأعلى الغاشية الفجر البلد الشمس الليل الضحى الشرح التين العلق القدر البينة الزلزلة العاديات القارعة التكاثر العصر الهمزة الفيل قريش الماعون الكوثر الكافرون النصر المسد الإخلاص الفلق الناس".split(" ").map(s=>s.replace("-"," "));
const RECITERS={"الحصري":"https://server13.mp3quran.net/husr/","المنشاوي":"https://server10.mp3quran.net/minsh/","عبد الباسط":"https://server7.mp3quran.net/basit/","مصطفى إسماعيل":"https://server8.mp3quran.net/mustafa/","البنا":"https://server8.mp3quran.net/banna/","السديس":"https://server11.mp3quran.net/sds/","المعيقلي":"https://server12.mp3quran.net/maher/","الغامدي":"https://server7.mp3quran.net/s_gmd/","العفاسي":"https://server8.mp3quran.net/afs/"};
const QUOTES=["قال ﷺ: «خيركم من تعلم القرآن وعلمه» ۞","قال ﷺ: «الماهر بالقرآن مع السفرة الكرام البررة» ۞","قال ﷺ: «اقرؤوا القرآن فإنه يأتي يوم القيامة شفيعا لأصحابه» ۞","﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾ ۞","﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾ ۞"];
const ADHKAR=[["سبحان الله",33],["الحمد لله",33],["الله أكبر",33],["لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير",10],["أستغفر الله العظيم وأتوب إليه",100],["اللهم صل وسلم على نبينا محمد",10]];
const EMPTY={teachers:[],groups:[],students:[],attendance:[],departures:[],teacherAttendance:[],recitations:[],evaluations:[],homework:[],messages:[],board:[],quiz:[],answers:[],voiceNotes:[],announcements:[],documents:[],visits:[],events:[],eventSignups:[],certificates:[],adminPassword:"",meetLink:"",permissions:{events:true,announcements:true,quiz:true}};
const today=new Date(),iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`,todayISO=iso(today);
const dText=d=>`${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`,todayText=dText(today);
const nowT=()=>new Date().toLocaleTimeString("ar-EG",{hour:"numeric",minute:"2-digit"});
const wa=(p,t)=>{let d=String(p||"").replace(/\D/g,"");if(d[0]==="0")d="20"+d.slice(1);return`https://wa.me/${d}?text=${encodeURIComponent(t)}`};
const aLink=u=>{const m=String(u||"").match(/\/d\/([\w-]+)/);return m?`https://drive.google.com/uc?export=download&id=${m[1]}`:u};
const norm=n=>String(n||"").trim().replace(/\s+/g," "),mask=id=>id?`••••••••••${String(id).slice(-4)}`:"مش متسجل";
const title=t=>!t?"":(t.gender==="أنثى"?"فضيلة الشيخة ":"فضيلة الشيخ ")+t.name;
const shown=x=>!x.expiresAt||x.expiresAt>=todayISO;
const rank=s=>s.juz>=30?"۞ خاتم القرآن":s.juz>=25?"❖ حافظ متقن":s.juz>=20?"✦ نجم الحلقة":s.juz>=15?"✧ رفيق حفظ":s.juz>=10?"❀ طالب متميز":s.juz>=5?"❁ طالب مجتهد":s.juz>=1?"✿ بطل صاعد":"❧ بطل صغير";
const reg=(s,db)=>{const r=db.attendance.filter(a=>a.studentId===s.id),p=r.filter(a=>a.status==="حاضر").length,a=r.filter(x=>x.status==="غائب").length,e=r.filter(x=>x.status==="معتذر").length,rate=r.length?Math.round(p/r.length*100):null;return{present:p,absent:a,excused:e,rate,regular:rate===null||rate>=80}};
function pdf(t,h,rows){const w=window.open("","_blank");if(!w)return alert("اسمح بفتح النوافذ");
w.document.write(`<html dir="rtl"><head><title>${t}</title><style>@page{size:A4;margin:12mm}body{font-family:Georgia,serif;color:#0f3d33}.head{display:flex;align-items:center;gap:14px;border-bottom:3px double #b8860b;padding-bottom:10px}.head img{width:64px;height:64px;border-radius:50%;border:2px solid #b8860b;object-fit:cover}h2{text-align:center;color:#17594a}table{width:100%;border-collapse:collapse}th{background:#0f3d33;color:#f6e7bd;padding:9px;border:1px solid #b8860b}td{padding:8px;border:1px solid #c9b98a;text-align:center}tr:nth-child(even) td{background:#fdf6e9}</style></head><body><div class="head"><img src="${location.origin}/12345.PNG"><img src="${location.origin}/26765.PNG"><div><h1>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</h1><div>جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم | ${todayText}</div></div></div><h2>۞ ${t} ۞</h2><table><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c??"—"}</td>`).join("")}</tr>`).join("")}</table><p style="text-align:center">۞ خيركم من تعلم القرآن وعلمه ۞</p><script>onload=()=>setTimeout(()=>print(),400)<\/script></body></html>`);w.document.close()}
const GOLD="#b8860b",CREAM="#fdf6e9",GREEN="#0f3d33";
const btn=(bg,c,b,s)=>({background:bg,color:c,border:`1px solid ${b}`,borderRadius:"4px 16px 4px 16px",padding:"9px 16px",fontSize:15,fontWeight:"bold",cursor:"pointer",margin:3,boxShadow:`0 4px 0 ${s}`,fontFamily:"inherit"});
const S={page:{direction:"rtl",fontFamily:"Georgia,serif",fontSize:16,lineHeight:1.65,color:"#1e2b26",minHeight:"100vh",padding:"12px 12px 92px",background:"linear-gradient(180deg,#f8f4ea,#eef4ee)",maxWidth:760,margin:"0 auto"},
hero:{background:"linear-gradient(160deg,#0f3d33,#1a6350 65%,#0f3d33)",color:CREAM,padding:"14px 16px 18px",borderRadius:"64px 64px 24px 24px",textAlign:"center",marginBottom:12,border:`2px solid ${GOLD}`},
card:{background:"#fff",border:"1px solid #e6dfcd",borderRadius:20,padding:16,marginBottom:12,boxShadow:"0 6px 18px rgba(15,61,51,.08)"},
input:{width:"100%",padding:"11px 14px",margin:"5px 0 10px",borderRadius:"4px 16px 4px 16px",border:"1px solid #c9b98a",fontSize:16,boxSizing:"border-box",background:"#fffaf0",fontFamily:"inherit"},
button:btn("linear-gradient(180deg,#1a6350,#0f3d33)","#f6e7bd",GOLD,"#08251f"),
gold:{...btn("linear-gradient(180deg,#e8c25e,#b8860b)",GREEN,"#7c5a06","#7c5a06"),borderRadius:"16px 4px 16px 4px"},
danger:btn("linear-gradient(180deg,#a63d40,#7f1d1d)",CREAM,"#5f1212","#450a0a"),
nav:{position:"fixed",bottom:0,right:0,left:0,background:"linear-gradient(180deg,#1a6350,#0f3d33)",display:"flex",justifyContent:"space-around",padding:"8px 4px",zIndex:20,borderTop:`3px solid ${GOLD}`},
navBtn:{background:"transparent",color:CREAM,border:0,fontSize:14,fontWeight:"bold",cursor:"pointer",padding:"7px 8px",borderRadius:12,fontFamily:"inherit"},
navOn:{background:"linear-gradient(180deg,#e8c25e,#b8860b)",color:GREEN,border:0,fontSize:14,fontWeight:"bold",cursor:"pointer",padding:"7px 8px",borderRadius:12,fontFamily:"inherit"},
badge:{display:"inline-block",background:CREAM,border:"1px solid #c9b98a",borderRadius:999,padding:"4px 12px",margin:3,fontWeight:"bold",fontSize:14},
chip:{flex:"0 0 auto",background:"#fff",color:GREEN,border:"1px solid #c9b98a",borderRadius:999,padding:"9px 16px",fontSize:15,fontWeight:"bold",cursor:"pointer",fontFamily:"inherit"},
chipOn:{flex:"0 0 auto",background:"linear-gradient(180deg,#e8c25e,#b8860b)",color:GREEN,border:"1px solid #7c5a06",borderRadius:999,padding:"9px 16px",fontSize:15,fontWeight:"bold",cursor:"pointer",fontFamily:"inherit"},
grid2:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}};
const Row=({l,v})=>(<div style={{display:"flex",justifyContent:"space-between",gap:10,padding:"7px 0",borderBottom:"1px solid #f0e8d2"}}><span style={{color:"#5b6b62",fontWeight:"bold"}}>{l}</span><span style={{fontWeight:"bold"}}>{v||"—"}</span></div>);
const Grade=({l,v,c})=>(<div style={{textAlign:"center",borderRadius:16,padding:12,background:c}}><div style={{fontSize:28,fontWeight:"bold"}}>{v??"—"}</div><b>{l}</b><div style={{fontSize:12}}>من 10</div></div>);
function Cert({s,g,tn,type,reason}){const logo={width:72,height:72,borderRadius:"50%",border:"3px solid #b8860b",objectFit:"cover",background:"#fff"};
return(<div style={{borderRadius:22,padding:8,marginBottom:10,background:"linear-gradient(135deg,#b8860b,#f6e7bd,#17594a,#b8860b)"}}>
<div style={{border:"3px double #b8860b",borderRadius:18,padding:16,textAlign:"center",color:GREEN,background:"linear-gradient(160deg,#fffdf4,#fdf6e9,#eef5ee)"}}>
<div style={{display:"flex",gap:12}}>{[["/12345.PNG","مدرسة النور"],["/26765.PNG","جمعية تنمية المجتمع"]].map(([src,l])=>(
<div key={src}><img src={src} alt={l} style={logo} onError={e=>e.currentTarget.style.display="none"}/><div style={{fontSize:11,fontWeight:"bold"}}>{l}</div></div>))}</div>
<p style={{color:GOLD,letterSpacing:4}}>✦ ۞ ✦</p><h3>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</h3>
<p style={{fontSize:13}}>بالتعاون مع جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم</p>
<h2 style={{fontSize:30,color:"#17594a"}}>۞ {type} ۞</h2><p>تتشرف إدارة المدرسة بمنح هذه الشهادة إلى الطالب</p>
<div style={{display:"inline-block",minWidth:"65%",borderBottom:"3px solid #b8860b"}}><span style={{fontSize:27,fontWeight:"bold",color:GOLD}}>{s.name}</span></div>
<p>{reason}</p><p style={{fontSize:13}}>{g?`المجموعة: ${g.name} | `:""}حفظ {s.juz} جزء | {rank(s)} | {todayText}</p>
<div style={{display:"flex",gap:8,marginTop:34}}>{[["المشرف العام",""],["معلم الحلقة",tn||""],["مدير المدرسة",""]].map(([r,n])=>(
<div key={r} style={{flex:1}}><div style={{height:28,fontWeight:"bold"}}>{n}</div><div style={{borderTop:"2px solid #17594a",fontWeight:"bold"}}>{r}</div></div>))}</div>
</div></div>)}

export default function Home(){
const[db,setDb]=useState(EMPTY),[loaded,setLoaded]=useState(false),[session,setSession]=useState(null),[tab,setTab]=useState("home"),[menu,setMenu]=useState("dashboard"),[form,setForm]=useState({}),[msg,setMsg]=useState(""),[dhikr,setDhikr]=useState({}),[mission,setMission]=useState({}),[showPass,setShowPass]=useState({}),[prayer,setPrayer]=useState(null),[spin,setSpin]=useState("");
useEffect(()=>{try{const s=localStorage.getItem("alnoor_db");if(s){const p=JSON.parse(s);setDb({...EMPTY,...p,permissions:{...EMPTY.permissions,...(p.permissions||{})}})}
const ss=localStorage.getItem("alnoor_session");if(ss)setSession(JSON.parse(ss));
const sm=localStorage.getItem("alnoor_mission_"+todayText);if(sm)setMission(JSON.parse(sm))}catch{}setLoaded(true)},[]);
useEffect(()=>{fetch("https://api.aladhan.com/v1/timingsByCity?city=Minya&country=Egypt&method=5").then(r=>r.json()).then(d=>setPrayer(d.data.timings)).catch(()=>{})},[]);
useEffect(()=>{if(loaded)localStorage.setItem("alnoor_db",JSON.stringify(db))},[db,loaded]);
useEffect(()=>{if(loaded)session?localStorage.setItem("alnoor_session",JSON.stringify(session)):localStorage.removeItem("alnoor_session")},[session,loaded]);
useEffect(()=>{if(loaded)localStorage.setItem("alnoor_mission_"+todayText,JSON.stringify(mission))},[mission,loaded]);
const set=(k,v)=>setForm(f=>({...f,[k]:v}));
const add=(t,row)=>setDb(d=>({...d,[t]:[...d[t],{id:d[t].length?Math.max(...d[t].map(x=>x.id))+1:1,date:todayText,...row}]}));
const upd=(t,id,ch)=>setDb(d=>({...d,[t]:d[t].map(x=>x.id===id?{...x,...ch}:x)}));
const del=(t,id)=>setDb(d=>({...d,[t]:d[t].filter(x=>x.id!==id)}));
const save=(col,row,m)=>{if(form.editCol===col&&form.editId){upd(col,form.editId,row);setMsg("اتعدل بنجاح ۞")}else{add(col,row);setMsg(m)}setForm(f=>({...f,editCol:"",editId:0}))};
const edit=(col,item,fields)=>{setForm(o=>({...o,editCol:col,editId:item.id,...fields}));setMsg("عدل ودوس حفظ");scrollTo({top:0,behavior:"smooth"})};
const approved=db.students.filter(s=>s.status==="approved"),pending=db.students.filter(s=>s.status==="pending");
const gOf=id=>db.groups.find(g=>g.id===id),tOf=id=>db.teachers.find(t=>t.id===id),sOf=id=>db.students.find(s=>s.id===id);
const me=session?.type==="student"?sOf(session.id):null,myT=session?.type==="teacher"?tOf(session.id):null,isAdmin=session?.type==="admin";
const vGroups=isAdmin?db.groups:db.groups.filter(g=>g.teacherId===session?.id);
const vStudents=isAdmin?approved:approved.filter(s=>vGroups.some(g=>g.id===s.groupId));
const canEv=isAdmin||db.permissions?.events!==false,canAnn=isAdmin||db.permissions?.announcements!==false,canQuiz=isAdmin||db.permissions?.quiz!==false;
const canQ=q=>isAdmin||(q.scope&&q.scope!=="عام"&&vGroups.some(g=>g.id===Number(q.scope)));
const anns=db.announcements.filter(shown).filter(a=>session&&(isAdmin||a.target==="الكل"||(me&&a.groupId===me.groupId)||(myT&&(a.target==="المعلمين"||vGroups.some(g=>g.id===a.groupId))))).slice().reverse();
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
const inp=(k,ph,type="text")=>(<input style={S.input} type={type} placeholder={ph} value={form[k]||""} onChange={e=>set(k,e.target.value)}/>);
const expiry=k=>(<div><label style={{fontWeight:"bold"}}>يظهر لحد امتى؟ سيبه فاضي لو على طول</label><input style={S.input} type="date" value={form[k]||""} onChange={e=>set(k,e.target.value)}/></div>);
const pass=(k,ph)=>(<div style={{position:"relative"}}><input style={{...S.input,paddingLeft:52}} type={showPass[k]?"text":"password"} placeholder={ph} value={form[k]||""} onChange={e=>set(k,e.target.value)}/>
<button type="button" onClick={()=>setShowPass(v=>({...v,[k]:!v[k]}))} style={{position:"absolute",left:7,top:9,width:40,height:40,borderRadius:"50%",border:"1px solid #c9b98a",background:CREAM,cursor:"pointer"}}>{showPass[k]?"🙈":"👁️"}</button></div>);
const sel=(k,opts)=>(<select style={S.input} value={form[k]||opts[0]} onChange={e=>set(k,e.target.value)}>{opts.map(o=><option key={o} value={o}>{o}</option>)}</select>);
const gSel=(k="groupId",groups=db.groups)=>(<select style={S.input} value={form[k]||groups[0]?.id||""} onChange={e=>set(k,+e.target.value)}>{groups.map(g=><option key={g.id} value={g.id}>{g.name} ({g.days.map(d=>DAYS[d]).join(" و")}) {g.time||""}</option>)}</select>);
const sSel=(k="targetStudent")=>(<select style={S.input} value={form[k]||vStudents[0]?.id||""} onChange={e=>set(k,+e.target.value)}>{vStudents.map(s=><option key={s.id} value={s.id}>{s.name} ({gOf(s.groupId)?.name||""})</option>)}</select>);
const tId=()=>+form.targetStudent||vStudents[0]?.id||0;
const pdfBtn=(t,h,r)=>(<button style={S.gold} onClick={()=>pdf(t,h,r)}>طباعة / تنزيل PDF</button>);
const quickWa=s=>(<div>{[["مقصر في الحفظ",`السلام عليكم، الطالب ${s.name} مقصر في الحفظ في مدرسة النور`],["مقصر في المراجعة",`السلام عليكم، الطالب ${s.name} مقصر في المراجعة`],["كثير الغياب",`السلام عليكم، الطالب ${s.name} غيابه كتر عن حلقات مدرسة النور`],["مقصر في الأحكام",`السلام عليكم، الطالب ${s.name} محتاج يركز في أحكام التجويد`]].map(([l,t])=>(
<a key={l} href={wa(s.phone,t)} target="_blank" rel="noreferrer"><button style={S.gold}>واتساب: {l}</button></a>))}</div>);
const docsCard=g=>(<div style={S.card}><h3>▣ مستندات الأحكام والتربوي</h3>
{db.documents.filter(d=>!g||(d.kind==="أحكام"&&g.hasAhkam!==false)||(d.kind==="تربوي"&&g.hasTarbawi!==false)).slice().reverse().map(d=>(
<p key={d.id}><b>{d.kind}: {d.title}</b> ({d.date}) <a href={d.dataUrl} download={d.fileName} target="_blank" rel="noreferrer"><button style={S.button}>فتح / تنزيل</button></a>
{isAdmin&&<button style={S.danger} onClick={()=>del("documents",d.id)}>حذف</button>}</p>))}
{!db.documents.length&&<p>المدير لسه مرفعش مستندات</p>}</div>);
const tFields=(p,t)=>(<div>
<select style={S.input} value={form[p+"Gender"]??t?.gender??"ذكر"} onChange={e=>set(p+"Gender",e.target.value)}><option>ذكر</option><option>أنثى</option></select>
{[["Residence","محل السكن"],["Qualification","المؤهل الدراسي"],["OtherJob","شغلانة تانية"]].map(([k,ph])=>(
<input key={k} style={S.input} placeholder={ph} value={form[p+k]??t?.[k[0].toLowerCase()+k.slice(1)]??""} onChange={e=>set(p+k,e.target.value)}/>))}
<input style={S.input} placeholder="الرقم القومي" value={form[p+"NationalId"]??t?.nationalId??""} onChange={e=>set(p+"NationalId",e.target.value.replace(/\D/g,"").slice(0,14))}/>
<select style={S.input} value={form[p+"Certified"]??t?.certified??"غير مجاز"} onChange={e=>set(p+"Certified",e.target.value)}><option>مجاز</option><option>غير مجاز</option></select>
<input style={S.input} placeholder="بيانات الإجازة" value={form[p+"Ijaza"]??t?.ijaza??""} onChange={e=>set(p+"Ijaza",e.target.value)}/></div>);
const tData=(p,t)=>({gender:form[p+"Gender"]??t?.gender??"ذكر",residence:form[p+"Residence"]??t?.residence??"",qualification:form[p+"Qualification"]??t?.qualification??"",otherJob:form[p+"OtherJob"]??t?.otherJob??"",nationalId:form[p+"NationalId"]??t?.nationalId??"",certified:form[p+"Certified"]??t?.certified??"غير مجاز",ijaza:form[p+"Ijaza"]??t?.ijaza??""});
const orgOf=(k,o)=>form[k]==="جهة أخرى"?(form[o]||"جهة أخرى"):(form[k]||"مدرسة النور");
if(!loaded)return<main style={S.page}>جاري التحميل... ۞</main>;
const header=(<>
<style>{`*{box-sizing:border-box}h1{font-size:22px}h2{font-size:20px}h3{font-size:17px}p{margin:6px 0}input:focus,select:focus{outline:none;border-color:#b8860b!important;box-shadow:0 0 0 3px rgba(184,134,11,.22)}@keyframes spin{0%{transform:perspective(500px) rotateY(0)}50%{transform:perspective(500px) rotateY(180deg) scale(1.05)}100%{transform:perspective(500px) rotateY(360deg)}}@keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}@keyframes shine{0%{background-position:200% center}100%{background-position:-200% center}}.spin{animation:spin 1.4s ease-in-out 1;cursor:pointer}.logo{cursor:pointer}.logo:active{transform:scale(.94)}.floaty{animation:floaty 3s ease-in-out infinite}.ms::-webkit-scrollbar{display:none}.ms{scrollbar-width:none}`}</style>
<div style={S.hero}>
<div style={{display:"flex",justifyContent:"flex-start",gap:10}}>
{[["/12345.PNG","مدرسة النور"],["/26765.PNG","جمعية تنمية المجتمع"]].map(([src,l])=>(
<div key={src} style={{textAlign:"center"}}>
<img className={spin===src?"spin":"logo"} src={src} alt={l} width="56" height="56"
onClick={()=>{setSpin("");setTimeout(()=>setSpin(src),30)}}
style={{borderRadius:"50%",border:`2px solid ${GOLD}`,background:"#fff",objectFit:"cover"}}
onError={e=>e.currentTarget.style.display="none"}/>
<p style={{fontSize:10,margin:0,color:"#f6e7bd"}}>{l}</p></div>))}</div>
<p style={{color:"#e8c25e",letterSpacing:4}}>۞ ❖ ۞</p>
<h1 style={{color:"#f6e7bd"}}>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</h1>
<p style={{fontSize:14}}>بالتعاون مع جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم</p>
<p>﴿خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ﴾</p><p style={{fontWeight:"bold"}}>◷ {todayText}</p></div>
{prayer&&<div style={{...S.card,textAlign:"center",padding:12}}><h3>۞ مواقيت الصلاة | محافظة المنيا</h3>
{[["الفجر","Fajr"],["الشروق","Sunrise"],["الظهر","Dhuhr"],["العصر","Asr"],["المغرب","Maghrib"],["العشاء","Isha"]].map(([ar,en])=>(
<span key={en} style={S.badge}>{ar} {prayer[en]}</span>))}</div>}
{anns.slice(0,3).map(a=>(<div key={a.id} style={{...S.card,background:"linear-gradient(135deg,#fdf6e9,#f6e7bd)",border:`2px solid ${GOLD}`,textAlign:"center"}}>
<h3>۩ {a.examType?a.examType+": ":"إعلان: "}{a.title}</h3><p>{a.body}</p>
{a.examDate&&<p style={{fontWeight:"bold"}}>◷ الموعد: {a.examDate}</p>}
<p style={{fontSize:13,color:"#5b6b62"}}>{a.target==="الكل"?"للمدرسة كلها":a.target==="المعلمين"?"للمعلمين":gOf(a.groupId)?.name||""} | {a.date}</p></div>))}
<div style={{...S.card,textAlign:"center",background:CREAM,padding:12}}>۞ {QUOTES[today.getDate()%QUOTES.length]}</div>
{session&&<div style={{...S.card,textAlign:"center",padding:12}}>
<p style={{fontWeight:"bold"}}>{db.groups.filter(g=>g.days.includes(today.getDay())).length?`حلقات النهارده: ${db.groups.filter(g=>g.days.includes(today.getDay())).map(g=>`${g.name} ${g.time||""}`).join("، ")}`:"مفيش حلقات النهارده"}</p>
{db.groups.map(g=><span key={g.id} style={S.badge}>{g.name}: {g.days.map(d=>DAYS[d]).join(" و")} {g.time||""}</span>)}</div>}
{msg&&<div style={{...S.card,textAlign:"center",padding:12,fontWeight:"bold"}}>{msg}</div>}</>);
const nav=session&&(<nav style={S.nav}>{[["home","⌂ الرئيسية"],["messages","✉ الرسائل"],["mushaf","۞ المصحف"],["adhkar","❀ الأذكار"],["more","❖ المزيد"]].map(([k,l])=>(
<button key={k} style={tab===k?S.navOn:S.navBtn} onClick={()=>setTab(k)}>{l}</button>))}</nav>);
const mushaf=(<div style={S.card}><h2>۞ المصحف والتلاوات</h2>{sel("reciter",Object.keys(RECITERS))}{sel("listenSurah",SURAHS)}
<audio controls style={{width:"100%"}} src={`${RECITERS[form.reciter||"الحصري"]}${String(SURAHS.indexOf(form.listenSurah||SURAHS[0])+1).padStart(3,"0")}.mp3`}/></div>);
const adhkar=(<div style={S.card}><h2>❀ الأذكار</h2>{ADHKAR.map(([t,c],i)=>{const done=dhikr[i]||0;return(
<div key={i} style={{borderBottom:"1px solid #e5d9b8",padding:"10px 0"}}><p>{t}</p>
<button style={done>=c?S.gold:S.button} onClick={()=>setDhikr(x=>({...x,[i]:Math.min(c,done+1)}))}>{done>=c?"تم بحمد الله ۞":`عد: ${done}/${c}`}</button></div>)})}</div>);
const visitsCard=st=>(<div style={S.card}><h3>◷ مواعيد الزيارات</h3>
{db.visits.filter(shown).filter(v=>!st||v.target==="الكل"||v.groupId===st.groupId).slice().reverse().map(v=>(
<div key={v.id} style={{borderBottom:"1px solid #f0e8d2",padding:"8px 0"}}><p><b>{v.title}</b> <span style={S.badge}>{v.organizer}</span></p>
<p style={{fontSize:14}}>{v.visitor} | {v.visitDate} {v.visitTime} | {v.place}</p><p style={{fontSize:14}}>{v.purpose}</p></div>))}
{!db.visits.filter(shown).length&&<p>لسه مفيش زيارات</p>}</div>);
const eventsCard=st=>(<div style={S.card}><h3>✦ الرحلات والحفلات</h3>
{db.events.filter(shown).filter(ev=>!st||ev.target==="الكل"||ev.groupId===st.groupId).slice().reverse().map(ev=>{
const su=db.eventSignups.filter(x=>x.eventId===ev.id),joined=st&&su.some(x=>x.studentId===st.id),full=ev.seats&&su.length>=ev.seats;
return(<div key={ev.id} style={{border:"1px solid #e3ddcf",borderRadius:16,padding:13,marginTop:10}}>
<p><b>{ev.type}: {ev.title}</b> <span style={S.badge}>{ev.organizer}</span></p>
<p style={{fontSize:14}}>{ev.eventDate} {ev.eventTime} | {ev.place} | {ev.fee||"بدون اشتراك"} | المسجلين {su.length}{ev.seats?`/${ev.seats}`:""}</p>
{ev.notes&&<p style={{fontSize:14}}>{ev.notes}</p>}
{st&&<button style={joined||full?S.gold:S.button} disabled={joined||full} onClick={()=>{add("eventSignups",{eventId:ev.id,studentId:st.id,name:st.name});setMsg(`اتسجلت في ${ev.title} ۞`)}}>{joined?"انت مسجل ۞":full?"الأماكن كملت":"سجل اسمي"}</button>}
</div>)})}
{!db.events.filter(shown).length&&<p>لسه مفيش رحلات ولا حفلات</p>}</div>);

if(!session)return(<main style={S.page}>{header}
<div style={S.card}><h2>۩ تسجيل الدخول</h2>{sel("loginType",["طالب","معلم","مدير"])}
{(form.loginType||"طالب")!=="مدير"&&inp("loginName",(form.loginType||"طالب")==="معلم"?"اسم المعلم":"اسم الطالب")}
{(form.loginType||"طالب")!=="مدير"&&inp("loginPhone","رقم التليفون","tel")}
{pass("loginPassword","كلمة المرور")}
<button style={{...S.button,width:"100%",padding:13}} onClick={login}>دخول ۞</button></div>
<div style={S.card}><h2>✦ تسجيل طالب جديد</h2>{inp("name","اسم الطالب الثلاثي")}{inp("phone","رقم ولي الأمر","tel")}
<div style={S.grid2}><div>{inp("age","العمر","number")}</div><div>{inp("juz","حافظ كام جزء؟","number")}</div></div>
{inp("address","محل السكن")}{inp("guardianJob","شغل ولي الأمر")}
{db.groups.length>0&&gSel("groupId")}{pass("password","اعمل كلمة مرور")}
<button style={{...S.gold,width:"100%",padding:13}} onClick={register}>إرسال طلب الانضمام</button></div></main>);

if(me){const g=gOf(me.groupId),hw=db.homework.filter(h=>h.studentId===me.id).at(-1),
grades=db.evaluations.filter(e=>e.studentId===me.id),lg=grades.at(-1),
pts=db.answers.filter(a=>a.studentId===me.id).reduce((n,a)=>n+a.points,0),
present=db.attendance.filter(a=>a.studentId===me.id&&a.status==="حاضر").length,
place=[...approved].sort((a,b)=>b.juz-a.juz).findIndex(s=>s.id===me.id)+1,
nextIn=g?.days.length?Math.min(...g.days.map(d=>(d-today.getDay()+7)%7)):null,
nextDate=nextIn===null?null:new Date(today.getFullYear(),today.getMonth(),today.getDate()+nextIn),
missions=[["listen","اسمع وردك وردد ورا الشيخ"],["memorize",hw?`احفظ: ${hw.memorization}`:"احفظ 5 آيات"],["review",hw?`راجع: ${hw.review}`:"راجع آخر سورة"],["adhkar","قول أذكارك"],["quiz","حل المسابقة لو موجودة"]],
lastDate=[...db.attendance.filter(a=>a.groupId===me.groupId).map(a=>a.date),...db.recitations.filter(r=>r.groupId===me.groupId).map(r=>r.date)].at(-1),
myAtt=db.attendance.filter(a=>a.studentId===me.id&&a.date===lastDate).at(-1);
return(<main style={S.page}>{header}
{tab==="home"&&<>
<div style={{borderRadius:"56px 56px 22px 22px",padding:20,marginBottom:12,color:CREAM,textAlign:"center",border:`2px solid ${GOLD}`,background:"linear-gradient(150deg,#0f3d33,#1d6a55,#0f3d33)"}}>
<div className="floaty" style={{width:72,height:72,margin:"0 auto",borderRadius:"50% 50% 50% 12px",background:"linear-gradient(135deg,#e8c25e,#b8860b)",color:GREEN,display:"flex",alignItems:"center",justifyContent:"center",fontSize:34,fontWeight:"bold"}}>{me.name.trim()[0]}</div>
<h2>أهلا ببطل القرآن {me.name}</h2><p style={{color:"#f6e7bd"}}>{rank(me)} ۞ {g?.name||""}</p>
<p>معلمك: {title(tOf(g?.teacherId))||"—"}</p>
<p>{nextDate?`حلقتك الجاية: ${dText(nextDate)} ${g?.time||""}`:"اسأل معلمك عن ميعادك"}</p>
<div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8}}>
{[[`${me.juz}/30`,"أجزاء"],[pts,"نقطة"],[present,"حضور"],[`#${place}`,"ترتيبك"]].map(([v,l])=>(
<div key={l} style={{background:"rgba(253,246,233,.15)",borderRadius:14,padding:9}}><div style={{fontSize:19,fontWeight:"bold",color:"#f6e7bd"}}>{v}</div><div style={{fontSize:12}}>{l}</div></div>))}</div>
<p style={{fontWeight:"bold"}}>رحلتك للختمة: {Math.round(me.juz/30*100)}٪</p>
<div style={{background:"rgba(253,246,233,.25)",borderRadius:999,height:18,overflow:"hidden"}}><div style={{width:`${me.juz/30*100}%`,height:"100%",background:"linear-gradient(90deg,#b8860b,#f6e7bd,#b8860b)",backgroundSize:"200% auto",animation:"shine 3s linear infinite"}}/></div>
{db.meetLink&&<a href={db.meetLink} target="_blank" rel="noreferrer"><button style={S.gold}>ادخل الحلقة الأونلاين</button></a>}</div>
<div style={S.card}><h3>✦ مهمة النهارده ({missions.filter(([k])=>mission[k]).length}/{missions.length})</h3>
{missions.map(([k,l])=>(<label key={k} style={{display:"block",padding:"11px 13px",marginBottom:8,borderRadius:14,background:mission[k]?"#e6f0ea":"#fffaf0",textDecoration:mission[k]?"line-through":"none"}}>
<input type="checkbox" checked={!!mission[k]} onChange={e=>setMission(m=>({...m,[k]:e.target.checked}))}/> {l}</label>))}
<button style={S.button} onClick={()=>setTab("mushaf")}>المصحف</button><button style={S.gold} onClick={()=>setTab("adhkar")}>الأذكار</button></div>
<div style={S.card}><h3>✧ درجاتي {lg?`| ${lg.date}`:""}</h3>
<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))",gap:10}}>
<Grade l="الحفظ" v={lg?.memorization} c="#e6f0ea"/><Grade l="المراجعة" v={lg?.review} c="#fdf6e9"/>
{g?.hasTarbawi!==false&&<Grade l="التربوية" v={lg?.behavior} c="#f6e8ec"/>}
{g?.hasAhkam!==false&&<Grade l="الأحكام" v={lg?.ahkam} c="#e8eef2"/>}</div>
{grades.slice().reverse().map(e=>(<p key={e.id} style={{fontSize:14,borderBottom:"1px solid #eee5cf"}}>{e.date} | حفظ {e.memorization}/10 | مراجعة {e.review}/10 {e.notes}</p>))}</div>
{docsCard(g)}
<div style={S.card}><h3>◷ آخر حلقة</h3>{lastDate?<>
<p><b>{lastDate}</b> | حضورك: {myAtt?myAtt.status:"مش متسجل"}</p>
<p>زمايلك سمعوا: {[...new Set(db.recitations.filter(r=>r.groupId===me.groupId&&r.date===lastDate).map(r=>r.surah))].join("، ")||"لسه"}</p>
{db.board.filter(shown).filter(b=>(b.groupId===me.groupId||b.groupId===0)&&b.date===lastDate).map(b=>(<div key={b.id}><p><b>السبورة: {b.title}</b></p><p>{b.body}</p></div>))}
</>:<p>لسه مفيش حلقة</p>}</div>
<div style={S.card}><h3>❦ وردي</h3>{hw?<><p><b>الحفظ:</b> {hw.memorization}</p><p><b>المراجعة:</b> {hw.review}</p><p>{hw.notes}</p></>:<p>كمل 5 آيات بإتقان</p>}</div>
<div style={S.card}><h3>◉ تسجيلات المعلم</h3>
{db.voiceNotes.filter(shown).filter(v=>v.studentId===me.id||v.groupId===0||v.groupId===me.groupId).slice().reverse().map(v=>(
<div key={v.id}><p><b>{v.kind}: {v.title}</b> ({v.date})</p><audio controls style={{width:"100%"}} src={aLink(v.link)}/></div>))}</div>
<div style={S.card}><h3>؟ المسابقات</h3>
{db.quiz.filter(shown).filter(q=>(!q.scope||q.scope==="عام"||+q.scope===me.groupId)&&!db.answers.some(a=>a.studentId===me.id&&a.questionId===q.id)).map(q=>(
<div key={q.id}><p><b>{q.question}</b> ({q.points} نقطة) {!q.scope||q.scope==="عام"?"| عامة":`| خاصة: ${gOf(+q.scope)?.name||""}`}</p>
{[q.option1,q.option2,q.option3].map(o=>(<button key={o} style={S.button} onClick={()=>{const ok=o===q.answer;add("answers",{studentId:me.id,questionId:q.id,correct:ok,points:ok?q.points:0});setMsg(ok?`صح، كسبت ${q.points} ۞`:`مش صح، الإجابة: ${q.answer}`)}}>{o}</button>))}</div>))}</div>
{visitsCard(me)}{eventsCard(me)}
<div style={S.card}><h3>۩ لوحة التكريم</h3>
{[...approved].sort((a,b)=>b.juz-a.juz).slice(0,10).map((s,i)=>(<p key={s.id} style={s.id===me.id?{background:CREAM,borderRadius:11,padding:"5px 9px",fontWeight:"bold"}:{}}>{i+1}. {s.name}: {s.juz} جزء {rank(s)}</p>))}</div>
</>}
{tab==="messages"&&(<div style={S.card}><h2>✉ الرسائل</h2>
{db.board.filter(shown).filter(b=>b.groupId===0||b.groupId===me.groupId).slice().reverse().map(b=>(<div key={b.id}><h4>❦ {b.title}</h4><p>{b.body}</p></div>))}
{db.messages.filter(m=>m.studentId===me.id||m.groupId===0||m.groupId===me.groupId).slice().reverse().map(m=>(
<p key={m.id}><b>{m.sender==="student"?"أنا":"المعلم"}:</b> {m.body}</p>))}
{inp("myMessage","ابعت رسالة للمعلم")}
<button style={S.button} onClick={()=>{if(form.myMessage)add("messages",{sender:"student",studentId:me.id,groupId:me.groupId,body:form.myMessage});set("myMessage","")}}>إرسال</button></div>)}
{tab==="mushaf"&&mushaf}{tab==="adhkar"&&adhkar}
{tab==="more"&&(<div style={S.card}><h2>❖ المزيد</h2><p>أيام حلقتك: {g?`${g.days.map(d=>DAYS[d]).join(" و")} ${g.time||""}`:""}</p>
{QUOTES.map(t=><p key={t}>{t}</p>)}<button style={S.danger} onClick={()=>setSession(null)}>خروج</button></div>)}
{nav}</main>)}

const tiles=[["dashboard","❖ لوحة التحكم"],["session","◉ الحضور والتسميع"],["studentDb","▣ قاعدة بيانات الطلاب"],
...(isAdmin?[["teacherDb","▣ قاعدة بيانات المعلمين"]]:[["myProfile","✦ بياناتي الشخصية"]]),
["visits","◷ الزيارات"],["events","✦ الرحلات والحفلات"],["requests",`✉ الطلبات ${pending.length?`(${pending.length})`:""}`],
["students",isAdmin?"☰ إدارة الطلاب":"☰ طلاب مجموعتي"],["certificates","۩ الشهادات"],["homework","❦ الواجب"],
["voice","◎ ريكوردات"],["quiz","؟ المسابقات"],["board","✒ السبورة"],["messages","✉ الرسائل"],["announcements","۩ إعلانات وامتحانات"],
...(isAdmin?[["documents","▣ مستندات"],["manage","⚙ معلمين ومجموعات"],["meet","▣ أونلاين"]]:[])];
const sgId=+form.sessionGroup||vGroups[0]?.id||0,sg=gOf(sgId),sStudents=vStudents.filter(s=>s.groupId===sgId),
sDateISO=form.sessionDate||iso(today),sDate=new Date(sDateISO+"T12:00:00"),sDateText=dText(sDate),
gDates=sg?Array.from({length:21},(_,i)=>new Date(today.getFullYear(),today.getMonth(),today.getDate()-7+i)).filter(d=>sg.days.includes(d.getDay())):[],
certS=sOf(+form.certStudent||vStudents[0]?.id||0),certG=certS?gOf(certS.groupId):null,
certType=form.certType||"شهادة تكريم",certReason=form.certReason||(certS?`لتميزه في حفظ القرآن الكريم، وقد أتم حفظ ${certS.juz} جزء، سائلين الله أن يجعله من أهل القرآن وخاصته`:"");

return(<main style={S.page}>{header}
{tab==="home"&&<>
<div style={{...S.card,padding:"12px 10px",background:"linear-gradient(160deg,#0f3d33,#1a6350)",border:`1px solid ${GOLD}`}}>
<div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
<img src="/12345.PNG" alt="" width="44" height="44" style={{borderRadius:"50%",border:`2px solid ${GOLD}`,background:"#fff",objectFit:"cover"}} onError={e=>e.currentTarget.style.display="none"}/>
<img src="/26765.PNG" alt="" width="44" height="44" style={{borderRadius:"50%",border:`2px solid ${GOLD}`,background:"#fff",objectFit:"cover"}} onError={e=>e.currentTarget.style.display="none"}/>
<div style={{color:CREAM}}><b style={{fontSize:18}}>حلقات النور</b>
<div style={{fontSize:13}}>{isAdmin?"المدير: كل المجموعات":`${title(myT)}: مجموعاتك بس`}</div></div>
<button style={{...S.danger,marginRight:"auto"}} onClick={()=>setSession(null)}>خروج</button></div>
<div className="ms" style={{display:"flex",gap:8,overflowX:"auto",paddingBottom:8}}>
{tiles.map(([k,l])=>(<button key={k} style={menu===k?S.chipOn:S.chip} onClick={()=>{setMenu(k);setForm(f=>({...f,editCol:"",editId:0}))}}>{l}</button>))}</div></div>

{menu==="dashboard"&&(()=>{ 
const days14=Array.from({length:14},(_,i)=>new Date(today.getFullYear(),today.getMonth(),today.getDate()-13+i));
const series=days14.map(d=>{const t=dText(d),total=db.attendance.filter(a=>a.date===t).length+db.recitations.filter(r=>r.date===t).length+db.evaluations.filter(e=>e.date===t).length+db.answers.filter(a=>a.date===t).length+db.messages.filter(m=>m.date===t).length;
return{label:`${d.getDate()}/${d.getMonth()+1}`,total}});
const maxY=Math.max(5,...series.map(x=>x.total)),pts=series.map((x,i)=>`${20+i*(300/13)},${150-x.total/maxY*125}`).join(" ");
const activeS=new Set([...db.attendance.map(a=>a.studentId),...db.answers.map(a=>a.studentId)]).size;
const activeT=new Set(db.teacherAttendance.map(a=>a.teacherId)).size;
const sRate=approved.length?Math.round(activeS/approved.length*100):0,tRate=db.teachers.length?Math.round(activeT/db.teachers.length*100):0;
const gStats=(isAdmin?db.groups:vGroups).map(g=>{const ss=approved.filter(s=>s.groupId===g.id),ids=ss.map(s=>s.id),att=db.attendance.filter(a=>a.groupId===g.id),
present=att.filter(a=>a.status==="حاضر").length,absent=att.filter(a=>a.status==="غائب").length,excused=att.filter(a=>a.status==="معتذر").length,
rec=db.recitations.filter(r=>r.groupId===g.id).length,gr=db.evaluations.filter(e=>ids.includes(e.studentId)),
avg=gr.length?Math.round(gr.reduce((n,e)=>n+e.memorization+e.review,0)/(gr.length*2)*10)/10:0,
qp=db.answers.filter(a=>ids.includes(a.studentId)).reduce((n,a)=>n+a.points,0),
hw=db.homework.filter(h=>ids.includes(h.studentId)).length,bd=db.board.filter(b=>b.groupId===g.id).length,vc=db.voiceNotes.filter(v=>v.groupId===g.id).length;
return{g,n:ss.length,present,absent,excused,rec,avg,qp,hw,bd,vc,score:present*2+rec*3+hw*2+bd*2+vc*2+qp+Math.round(avg*5)-absent*2,rate:ss.length?Math.min(100,Math.round((present+rec+hw)/(ss.length*6)*100)):0}}).sort((a,b)=>b.score-a.score);
const stStats=vStudents.map(s=>{const r=reg(s,db);return{s,...r,points:db.answers.filter(a=>a.studentId===s.id).reduce((n,a)=>n+a.points,0)}});
const mostP=[...stStats].sort((a,b)=>b.present-a.present).slice(0,5),mostA=[...stStats].sort((a,b)=>b.absent-a.absent).filter(x=>x.absent).slice(0,5),
mostE=[...stStats].sort((a,b)=>b.excused-a.excused).filter(x=>x.excused).slice(0,5),
diligent=[...stStats].sort((a,b)=>(b.s.juz*3+b.present+b.points)-(a.s.juz*3+a.present+a.points)).slice(0,5);
const bar=(l,v,c)=>(<div style={{margin:"8px 0"}}><div style={{display:"flex",justifyContent:"space-between",fontWeight:"bold"}}><span>{l}</span><span>{v}٪</span></div>
<div style={{background:"#eee5cf",borderRadius:999,height:16,overflow:"hidden"}}><div style={{width:v+"%",height:"100%",background:c}}/></div></div>);
return(<>
<h2>❖ لوحة تحكم {isAdmin?"المدير":"المعلم"} التفاعلية</h2>
<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>
{[["☰",vStudents.length,"الطلاب",pending.length?`${pending.length} طلب`:"لا طلبات"],["✓",db.attendance.filter(a=>a.date===todayText&&a.status==="حاضر").length,"حاضرون اليوم",`غائب ${db.attendance.filter(a=>a.date===todayText&&a.status==="غائب").length}`],
["۞",db.recitations.filter(r=>r.date===todayText).length,"تسميعات اليوم",`الإجمالي ${db.recitations.length}`],["✦",Math.round((sRate+tRate)/2)+"٪","نسبة التفاعل",`${series.reduce((n,x)=>n+x.total,0)} حركة / 14 يوم`]].map(([i,v,l,n])=>(
<div key={l} style={{...S.card,marginBottom:0,textAlign:"center"}}><div>{i}</div><div style={{fontSize:30,fontWeight:"bold"}}>{v}</div><b>{l}</b><div style={{fontSize:12}}>{n}</div></div>))}</div>
<div style={S.card}><h3>◷ مؤشر التفاعل آخر 14 يوم</h3>
<p style={{fontSize:13,color:"#5b6b62"}}>السيني: الأيام | الصادي: الحركات</p>
<svg viewBox="0 0 340 185" style={{width:"100%",background:"#fffdf7",border:"1px solid #e6dfcd",borderRadius:16}}>
{[0,1,2,3,4].map(i=>(<g key={i}><line x1="20" y1={150-i*31} x2="320" y2={150-i*31} stroke="#eee5cf"/><text x="2" y={154-i*31} fontSize="9">{Math.round(maxY*i/4)}</text></g>))}
<line x1="20" y1="25" x2="20" y2="150" stroke={GOLD} strokeWidth="2"/><line x1="20" y1="150" x2="320" y2="150" stroke={GOLD} strokeWidth="2"/>
<polyline points={pts} fill="none" stroke="#17594a" strokeWidth="3"/>
{series.map((x,i)=>(<g key={i}><circle cx={20+i*300/13} cy={150-x.total/maxY*125} r="4" fill={GOLD}/><text x={14+i*300/13} y="168" fontSize="8">{x.label}</text><text x={15+i*300/13} y={140-x.total/maxY*125} fontSize="9" fontWeight="bold">{x.total}</text></g>))}
</svg>
{bar("اشتراك الطلاب",sRate,"linear-gradient(90deg,#17594a,#2e9e7b)")}
{bar("اشتراك المعلمين",tRate,"linear-gradient(90deg,#b8860b,#e8c25e)")}
<p style={{fontSize:14}}>طلاب نشطين {activeS}/{approved.length} | معلمين نشطين {activeT}/{db.teachers.length}</p></div>
{gStats[0]&&<div style={{...S.card,textAlign:"center",background:"linear-gradient(135deg,#fdf6e9,#f6e7bd)",border:`2px solid ${GOLD}`}}>
<h3>۩ أكتر مجموعة إنجازاً</h3><p style={{fontSize:24,fontWeight:"bold",color:"#17594a"}}>{gStats[0].g.name}</p>
<p>{title(tOf(gStats[0].g.teacherId))} | نقاط {gStats[0].score} | تفاعل {gStats[0].rate}٪ | متوسط {gStats[0].avg}/10</p></div>}
<div style={S.card}><h3>☰ المجموعات وتفاعلها</h3>
{gStats.map((x,i)=>(<div key={x.g.id} style={{borderBottom:"1px solid #eee5cf",padding:"10px 0"}}>
<p><b>{i+1}. {x.g.name}</b> | {title(tOf(x.g.teacherId))} | {x.n} طالب | نقاط {x.score}</p>
{bar("مؤشر التفاعل",x.rate,"linear-gradient(90deg,#17594a,#e8c25e)")}
<p style={{fontSize:14}}>حاضر {x.present} | غائب {x.absent} | معتذر {x.excused} | تسميع {x.rec} | واجب {x.hw} | سبورة {x.bd} | ريكورد {x.vc} | متوسط {x.avg}/10</p></div>))}
{pdfBtn("تفاعل المجموعات",["الترتيب","المجموعة","المعلم","الطلاب","التفاعل٪","النقاط","حاضر","غائب","معتذر","تسميع","المتوسط"],gStats.map((x,i)=>[i+1,x.g.name,title(tOf(x.g.teacherId)),x.n,x.rate,x.score,x.present,x.absent,x.excused,x.rec,x.avg]))}</div>
<div style={S.card}><h3>✓ الأكثر حضوراً</h3>{mostP.map(x=>(<p key={x.s.id}><b>{x.s.name}</b> | {gOf(x.s.groupId)?.name} | {x.present} مرة</p>))}</div>
<div style={S.card}><h3>! الأكثر غياباً</h3>
{mostA.map(x=>(<div key={x.s.id} style={{borderBottom:"1px solid #eee5cf",padding:"9px 0"}}>
<p><b>{x.s.name}</b> | غاب {x.absent} | حضر {x.present}</p>
<a href={wa(x.s.phone,`السلام عليكم، الطالب ${x.s.name} تغيب عن حلقات مدرسة النور ${x.absent} مرة، نرجو المتابعة`)} target="_blank" rel="noreferrer"><button style={S.gold}>شكوى واتساب</button></a>
<a href={wa(x.s.phone,`إنذار من إدارة مدرسة النور: الطالب ${x.s.name} كثير الغياب، غاب ${x.absent} مرة. نرجو التواصل والالتزام بالحضور`)} target="_blank" rel="noreferrer"><button style={S.danger}>إنذار واتساب</button></a></div>))}
{!mostA.length&&<p>مفيش غياب ۞</p>}</div>
<div style={S.card}><h3>◷ أصحاب الأعذار</h3>{mostE.map(x=>(<p key={x.s.id}><b>{x.s.name}</b> | معتذر {x.excused} مرة</p>))}{!mostE.length&&<p>مفيش أعذار</p>}</div>
<div style={S.card}><h3>۩ المجتهدون</h3>
{diligent.map((x,i)=>(<div key={x.s.id} style={{borderBottom:"1px solid #eee5cf",padding:"9px 0"}}>
<p>{i+1}. <b>{x.s.name}</b> | {x.s.juz} جزء | حضر {x.present} | نقط {x.points} | {rank(x.s)}</p>
<a href={wa(x.s.phone,`نبارك تميز الطالب ${x.s.name} في مدرسة النور، حفظ ${x.s.juz} جزء ۞`)} target="_blank" rel="noreferrer"><button style={S.button}>تكريم واتساب</button></a>
<button style={S.gold} onClick={()=>{setMenu("certificates");set("certStudent",x.s.id)}}>شهادة تكريم</button></div>))}
{pdfBtn("أفضل الطلاب",["الترتيب","الاسم","المجموعة","الأجزاء","الحضور","الغياب","الأعذار","النقط"],diligent.map((x,i)=>[i+1,x.s.name,gOf(x.s.groupId)?.name,x.s.juz,x.present,x.absent,x.excused,x.points]))}</div>
{isAdmin&&<div style={S.card}><h3>✦ تفاعل المعلمين</h3>
{db.teachers.map(t=>{const r=db.teacherAttendance.filter(a=>a.teacherId===t.id),gs=db.groups.filter(g=>g.teacherId===t.id);
return(<p key={t.id}><b>{title(t)}</b> | حاضر {r.filter(a=>a.status==="حاضر").length} | غائب {r.filter(a=>a.status==="غائب").length} | إجازة {r.filter(a=>a.status==="إجازة").length} | سبورة {db.board.filter(b=>gs.some(g=>g.id===b.groupId)).length} | ريكورد {db.voiceNotes.filter(v=>gs.some(g=>g.id===v.groupId)).length}</p>)})}</div>}
{visitsCard(null)}{eventsCard(null)}{docsCard(null)}
</>)})()}

{menu==="studentDb"&&(<div><h2>▣ قاعدة بيانات الطلاب</h2>
<p style={{fontSize:14,color:"#5b6b62"}}>{isAdmin?"كل الطلاب":"طلاب مجموعاتك بس"} | إضافة وتعديل وحذف</p>
{pdfBtn("قاعدة بيانات الطلاب",["الاسم","العمر","المجموعة","المعلم","الأيام","الميعاد","الأجزاء","التليفون","السكن","شغل ولي الأمر","حضور","غياب"],
vStudents.map(s=>{const g=gOf(s.groupId),r=reg(s,db);return[s.name,s.age,g?.name,title(tOf(g?.teacherId)),g?.days.map(d=>DAYS[d]).join(" و"),g?.time,s.juz,s.phone,s.address,s.guardianJob,r.present,r.absent]}))}
<div style={S.card}><h3>➕ إضافة طالب</h3>{inp("dbName","اسم الطالب")}{inp("dbPhone","رقم ولي الأمر","tel")}
<div style={S.grid2}><div>{inp("dbAge","العمر","number")}</div><div>{inp("dbJuz","الأجزاء","number")}</div></div>
{inp("dbAddress","محل السكن")}{inp("dbGuardianJob","شغل ولي الأمر")}{gSel("dbGroupId",vGroups)}{pass("dbPassword","كلمة المرور")}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>addStudent("db")}>إضافة الطالب</button></div>
{inp("dbSearch","ابحث بالطالب أو المجموعة أو المعلم")}
{vStudents.filter(s=>{const g=gOf(s.groupId),q=form.dbSearch||"";return!q||s.name.includes(q)||(g?.name||"").includes(q)||(tOf(g?.teacherId)?.name||"").includes(q)}).map(s=>{
const g=gOf(s.groupId),r=reg(s,db),deps=db.departures.filter(d=>d.studentId===s.id),gr=db.evaluations.filter(e=>e.studentId===s.id).slice().reverse(),last=gr[0];
return(<div key={s.id} style={S.card}>
<div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap"}}><h3>{s.name}</h3><span style={S.badge}>{rank(s)}</span><span style={S.badge}>{r.regular?"منتظم ۞":"غير منتظم"}</span></div>
<Row l="العمر" v={`${s.age||"—"} سنة`}/><Row l="المجموعة" v={g?.name}/><Row l="المعلم" v={title(tOf(g?.teacherId))}/>
<Row l="الأيام" v={g?.days.map(d=>DAYS[d]).join(" و")}/><Row l="الميعاد" v={g?.time}/>
<Row l="الأجزاء" v={`${s.juz} جزء`}/><Row l="رقم ولي الأمر" v={s.phone}/><Row l="السكن" v={s.address}/><Row l="شغل ولي الأمر" v={s.guardianJob}/>
<Row l="الحضور" v={`${r.present}${r.rate!==null?` (${r.rate}٪)`:""}`}/><Row l="الغياب" v={r.absent}/><Row l="الأعذار" v={r.excused}/>
<Row l="الانصراف" v={`${deps.length}${deps.at(-1)?` | آخر: ${deps.at(-1).date} ${deps.at(-1).time}`:""}`}/>
<Row l="آخر درجات" v={last?`حفظ ${last.memorization}/10 | مراجعة ${last.review}/10 | تربوية ${last.behavior}/10 | أحكام ${last.ahkam??"—"}/10`:"لسه"}/>
{gr.slice(0,5).map(e=>(<p key={e.id} style={{fontSize:14}}>{e.date} | حفظ {e.memorization} | مراجعة {e.review} {e.notes}</p>))}
<input style={S.input} value={form[`n_${s.id}`]??s.name} onChange={e=>set(`n_${s.id}`,e.target.value)}/>
<select style={S.input} value={form[`g_${s.id}`]??s.groupId} onChange={e=>set(`g_${s.id}`,+e.target.value)}>
{vGroups.map(x=>(<option key={x.id} value={x.id}>{x.name}</option>))}</select>
<div style={S.grid2}><input style={S.input} type="number" value={form[`a_${s.id}`]??s.age??""} onChange={e=>set(`a_${s.id}`,e.target.value)}/>
<input style={S.input} value={form[`ad_${s.id}`]??s.address??""} onChange={e=>set(`ad_${s.id}`,e.target.value)}/></div>
<button style={S.button} onClick={()=>{upd("students",s.id,{name:form[`n_${s.id}`]??s.name,groupId:+form[`g_${s.id}`]||s.groupId,age:+form[`a_${s.id}`]||s.age,address:form[`ad_${s.id}`]??s.address});setMsg(`اتحفظ ${s.name} ۞`)}}>حفظ</button>
<button style={S.danger} onClick={()=>confirm(`حذف ${s.name}؟`)&&del("students",s.id)}>حذف الطالب</button>
{quickWa(s)}</div>)})}</div>)}

{isAdmin&&menu==="teacherDb"&&(<div><h2>▣ قاعدة بيانات المعلمين</h2>
<p style={{fontSize:14,color:"#5b6b62"}}>للمدير بس: إضافة وتعديل وحذف</p>
{pdfBtn("قاعدة بيانات المعلمين",["الاسم","التليفون","السكن","المؤهل","شغلانة تانية","الإجازة","المجموعات","الطلاب","حضور","غياب","إجازات"],
db.teachers.map(t=>{const gs=db.groups.filter(g=>g.teacherId===t.id),r=db.teacherAttendance.filter(a=>a.teacherId===t.id);
return[title(t),t.phone,t.residence,t.qualification,t.otherJob,t.certified==="مجاز"?t.ijaza||"مجاز":"غير مجاز",gs.map(g=>g.name).join("، "),approved.filter(s=>gs.some(g=>g.id===s.groupId)).length,r.filter(a=>a.status==="حاضر").length,r.filter(a=>a.status==="غائب").length,r.filter(a=>a.status==="إجازة").length]}))}
<div style={S.card}><h3>➕ إضافة معلم</h3>{inp("tName","اسم المعلم")}{inp("tPhone","رقم التليفون","tel")}
<select style={S.input} value={form.tGender||"ذكر"} onChange={e=>set("tGender",e.target.value)}><option>ذكر</option><option>أنثى</option></select>
{pass("tPassword","كلمة السر")}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{if(!form.tName)return setMsg("اكتب الاسم");
add("teachers",{name:norm(form.tName),phone:form.tPhone||"",password:form.tPassword||"1234",gender:form.tGender||"ذكر",certified:"غير مجاز",residence:"",qualification:"",otherJob:"",nationalId:"",ijaza:""});set("tName","");setMsg("اتضاف المعلم ۞")}}>إضافة المعلم</button></div>
{inp("tSearch","ابحث باسم المعلم")}
{db.teachers.filter(t=>!form.tSearch||t.name.includes(form.tSearch)).map(t=>{
const gs=db.groups.filter(g=>g.teacherId===t.id),r=db.teacherAttendance.filter(a=>a.teacherId===t.id),deps=r.filter(a=>a.departureTime);
return(<div key={t.id} style={S.card}>
<div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap"}}><h3>{title(t)}</h3><span style={S.badge}>{t.certified||"غير مجاز"}</span></div>
<Row l="التليفون" v={t.phone}/><Row l="السكن" v={t.residence}/><Row l="المؤهل" v={t.qualification}/>
<Row l="شغلانة تانية" v={t.otherJob}/><Row l="الرقم القومي" v={mask(t.nationalId)}/>
<Row l="الإجازة" v={t.certified==="مجاز"?t.ijaza||"مجاز":"غير مجاز"}/>
<Row l="المجموعات" v={gs.map(g=>`${g.name} (${g.days.map(d=>DAYS[d]).join(" و")} ${g.time||""})`).join(" | ")}/>
<Row l="عدد طلابه" v={approved.filter(s=>gs.some(g=>g.id===s.groupId)).length}/>
<Row l="الحضور" v={r.filter(a=>a.status==="حاضر").length}/><Row l="الغياب" v={r.filter(a=>a.status==="غائب").length}/>
<Row l="الإجازات" v={r.filter(a=>a.status==="إجازة").length}/>
<Row l="الانصراف" v={`${deps.length}${deps.at(-1)?` | آخر: ${deps.at(-1).date} ${deps.at(-1).departureTime}`:""}`}/>
<p style={{fontWeight:"bold"}}>النهارده {todayText}</p>
<div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:7}}>
{["حاضر","غائب","إجازة"].map(st=>(<button key={st} style={{...(st==="حاضر"?S.button:st==="غائب"?S.danger:S.gold),margin:0,padding:10}}
onClick={()=>{add("teacherAttendance",{teacherId:t.id,status:st,arrivalTime:st==="حاضر"?nowT():""});setMsg(`${title(t)}: ${st}`)}}>{st}</button>))}
<button style={{...S.gold,margin:0,padding:10}} onClick={()=>{add("teacherAttendance",{teacherId:t.id,status:"حاضر",departureTime:nowT()});setMsg(`انصراف ${title(t)}`)}}>انصراف</button></div>
{r.slice().reverse().slice(0,5).map(a=>(<p key={a.id} style={{fontSize:14}}>{a.date} | {a.status} {a.arrivalTime} {a.departureTime}</p>))}
<input style={S.input} value={form[`tn_${t.id}`]??t.name} onChange={e=>set(`tn_${t.id}`,e.target.value)}/>
{tFields(`t_${t.id}_`,t)}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{upd("teachers",t.id,{name:form[`tn_${t.id}`]??t.name,...tData(`t_${t.id}_`,t)});setMsg(`اتحفظ ${title(t)} ۞`)}}>حفظ بيانات المعلم</button>
<button style={{...S.danger,width:"100%",padding:12}} onClick={()=>confirm(`حذف ${title(t)}؟`)&&del("teachers",t.id)}>حذف المعلم</button>
</div>)})}</div>)}

{!isAdmin&&myT&&menu==="myProfile"&&(<div style={S.card}><h3>✦ بياناتي الشخصية</h3>
<p>{title(myT)} | {myT.phone}</p>{tFields("my_",myT)}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{upd("teachers",myT.id,tData("my_",myT));setMsg("اتحفظت بياناتك ۞")}}>حفظ بياناتي</button>
<h4>مجموعاتي</h4>{vGroups.map(g=>(<p key={g.id}>۞ <b>{g.name}</b> | {g.days.map(d=>DAYS[d]).join(" و")} {g.time} | {approved.filter(s=>s.groupId===g.id).length} طالب</p>))}
<h4>حضوري وانصرافي</h4>
<button style={S.button} onClick={()=>{add("teacherAttendance",{teacherId:myT.id,status:"حاضر",arrivalTime:nowT()});setMsg("اتسجل حضورك ۞")}}>تسجيل حضور</button>
<button style={S.gold} onClick={()=>{add("teacherAttendance",{teacherId:myT.id,status:"حاضر",departureTime:nowT()});setMsg("اتسجل انصرافك ۞")}}>تسجيل انصراف</button>
{db.teacherAttendance.filter(a=>a.teacherId===myT.id).slice().reverse().slice(0,7).map(a=>(<p key={a.id} style={{fontSize:14}}>{a.date} | {a.status} {a.arrivalTime} {a.departureTime}</p>))}</div>)}

{menu==="visits"&&(<div><h2>◷ مواعيد الزيارات</h2>
<p style={{fontSize:14,color:"#5b6b62"}}>المدير يحدد المدة ويعدل ويحذف، وتظهر للكل</p>
{pdfBtn("مواعيد الزيارات",["العنوان","الجهة","الزائر","التاريخ","الساعة","المكان","الهدف","لمين","تظهر لحد"],db.visits.map(v=>[v.title,v.organizer,v.visitor,v.visitDate,v.visitTime,v.place,v.purpose,v.target==="مجموعة"?gOf(v.groupId)?.name:v.target,v.expiresAt||"على طول"]))}
{isAdmin&&<div style={S.card}><h3>{form.editCol==="visits"?"تعديل زيارة":"إضافة زيارة"}</h3>
{sel("vOrg",["مدرسة النور","رعاية الحفظة","جهة أخرى"])}{form.vOrg==="جهة أخرى"&&inp("vOrgOther","اسم الجهة")}
{inp("vTitle","عنوان الزيارة")}{inp("vVisitor","الزائر")}
<div style={S.grid2}><div>{inp("vDate","اليوم والتاريخ")}</div><div>{inp("vTime","الساعة")}</div></div>
{inp("vPlace","المكان")}{inp("vPurpose","الهدف")}
{sel("vTarget",["الكل","المعلمين",...db.groups.map(g=>g.name)])}{expiry("vExp")}
<button style={{...S.gold,width:"100%",padding:12}} onClick={()=>{const g=db.groups.find(x=>x.name===form.vTarget);
save("visits",{organizer:orgOf("vOrg","vOrgOther"),title:form.vTitle||"",visitor:form.vVisitor||"",visitDate:form.vDate||"",visitTime:form.vTime||"",place:form.vPlace||"",purpose:form.vPurpose||"",target:g?"مجموعة":form.vTarget||"الكل",groupId:g?.id||0,expiresAt:form.vExp||""},"اتسجلت الزيارة ◷")}}>حفظ الزيارة</button></div>}
{db.visits.slice().reverse().map(v=>(<div key={v.id} style={S.card}>
<h3>{v.title} <span style={S.badge}>{v.organizer}</span>{!shown(v)&&<span style={S.badge}>انتهى ظهورها</span>}</h3>
<Row l="الزائر" v={v.visitor}/><Row l="التاريخ" v={v.visitDate}/><Row l="الساعة" v={v.visitTime}/>
<Row l="المكان" v={v.place}/><Row l="الهدف" v={v.purpose}/>
<Row l="لمين" v={v.target==="مجموعة"?gOf(v.groupId)?.name:v.target}/><Row l="تظهر لحد" v={v.expiresAt||"على طول"}/>
{isAdmin&&<><button style={S.gold} onClick={()=>edit("visits",v,{vTitle:v.title,vVisitor:v.visitor,vDate:v.visitDate,vTime:v.visitTime,vPlace:v.place,vPurpose:v.purpose,vExp:v.expiresAt,vTarget:v.target==="مجموعة"?gOf(v.groupId)?.name:v.target})}>تعديل</button>
<button style={S.danger} onClick={()=>del("visits",v.id)}>حذف</button></>}</div>))}</div>)}

{menu==="events"&&(<div><h2>✦ الرحلات والحفلات</h2>
<p style={{fontSize:14,color:"#5b6b62"}}>المدير والمعلمون بسماحه: إضافة وتعديل وحذف ومدة ظهور</p>
{pdfBtn("الرحلات والحفلات",["النوع","الاسم","الجهة","التاريخ","الساعة","المكان","الاشتراك","لمين","المسجلين","تظهر لحد"],db.events.map(ev=>[ev.type,ev.title,ev.organizer,ev.eventDate,ev.eventTime,ev.place,ev.fee||"بدون",ev.target==="مجموعة"?gOf(ev.groupId)?.name:"الكل",db.eventSignups.filter(x=>x.eventId===ev.id).length,ev.expiresAt||"على طول"]))}
{canEv&&<div style={S.card}><h3>{form.editCol==="events"?"تعديل":"إضافة رحلة أو حفلة"}</h3>
{sel("evType",["رحلة","حفلة"])}{sel("evOrg",["مدرسة النور","رعاية الحفظة","جهة أخرى"])}
{form.evOrg==="جهة أخرى"&&inp("evOrgOther","اسم الجهة")}{inp("evTitle","الاسم")}
<div style={S.grid2}><div>{inp("evDate","اليوم والتاريخ")}</div><div>{inp("evTime","الساعة")}</div></div>
{inp("evPlace","المكان والتجمع")}
<div style={S.grid2}><div>{inp("evFee","الاشتراك")}</div><div>{inp("evSeats","عدد الأماكن","number")}</div></div>
{inp("evNotes","ملاحظات")}{sel("evTarget",["الكل",...db.groups.map(g=>g.name)])}{expiry("evExp")}
<button style={{...S.gold,width:"100%",padding:12}} onClick={()=>{const g=db.groups.find(x=>x.name===form.evTarget);
save("events",{type:form.evType||"رحلة",organizer:orgOf("evOrg","evOrgOther"),title:form.evTitle||"",eventDate:form.evDate||"",eventTime:form.evTime||"",place:form.evPlace||"",fee:form.evFee||"",seats:+form.evSeats||0,notes:form.evNotes||"",target:g?"مجموعة":"الكل",groupId:g?.id||0,expiresAt:form.evExp||""},"اتضافت ✦")}}>حفظ</button></div>}
{db.events.slice().reverse().map(ev=>{const su=db.eventSignups.filter(x=>x.eventId===ev.id);return(
<div key={ev.id} style={S.card}><h3>{ev.type}: {ev.title} <span style={S.badge}>{ev.organizer}</span>{!shown(ev)&&<span style={S.badge}>انتهى ظهورها</span>}</h3>
<Row l="التاريخ" v={ev.eventDate}/><Row l="الساعة" v={ev.eventTime}/><Row l="المكان" v={ev.place}/>
<Row l="الاشتراك" v={ev.fee||"بدون"}/><Row l="لمين" v={ev.target==="مجموعة"?gOf(ev.groupId)?.name:"الكل"}/>
<Row l="المسجلين" v={`${su.length}${ev.seats?"/"+ev.seats:""}`}/><Row l="تظهر لحد" v={ev.expiresAt||"على طول"}/>
{su.map(x=>(<p key={x.id} style={{fontSize:14}}>۞ {sOf(x.studentId)?.name||x.name} {canEv&&<button style={S.danger} onClick={()=>del("eventSignups",x.id)}>إلغاء</button>}</p>))}
{canEv&&<><button style={S.gold} onClick={()=>edit("events",ev,{evType:ev.type,evTitle:ev.title,evDate:ev.eventDate,evTime:ev.eventTime,evPlace:ev.place,evFee:ev.fee,evSeats:ev.seats,evNotes:ev.notes,evExp:ev.expiresAt,evTarget:ev.target==="مجموعة"?gOf(ev.groupId)?.name:"الكل"})}>تعديل</button>
<button style={S.danger} onClick={()=>del("events",ev.id)}>حذف</button></>}</div>)})}</div>)}

{menu==="session"&&(<div style={S.card}><h3>◉ الحضور والتسميع</h3>
{gSel("sessionGroup",vGroups)}<input style={S.input} type="date" value={sDateISO} onChange={e=>set("sessionDate",e.target.value)}/>
<div style={{background:CREAM,borderRadius:14,padding:11,textAlign:"center"}}><b>{sDateText}</b>
{sg&&<div style={{fontSize:14}}>{sg.days.includes(sDate.getDay())?`يوم حلقة ${sg.name} ${sg.time||""}`:`أيامها ${sg.days.map(d=>DAYS[d]).join(" و")}`}</div>}</div>
{gDates.map(d=>(<button key={iso(d)} style={iso(d)===sDateISO?S.gold:S.button} onClick={()=>set("sessionDate",iso(d))}>{dText(d)}</button>))}
{sg&&<div><label style={{margin:6}}><input type="checkbox" checked={sg.hasAhkam!==false} onChange={e=>upd("groups",sg.id,{hasAhkam:e.target.checked})}/> أحكام</label>
<label style={{margin:6}}><input type="checkbox" checked={sg.hasTarbawi!==false} onChange={e=>upd("groups",sg.id,{hasTarbawi:e.target.checked})}/> تربوي</label></div>}
{pdfBtn(`حضور ${sg?.name||""} ${sDateText}`,["الطالب","الحضور","السورة","التقدير","حفظ","مراجعة","تربوية","أحكام"],
sStudents.map(s=>{const a=db.attendance.filter(x=>x.studentId===s.id&&x.date===sDateText).at(-1),r=db.recitations.filter(x=>x.studentId===s.id&&x.date===sDateText).at(-1),g=db.evaluations.filter(x=>x.studentId===s.id&&x.date===sDateText).at(-1);
return[s.name,a?.status,r?.surah,r?.grade,g?.memorization,g?.review,g?.behavior,g?.ahkam]}))}
{sStudents.map(s=>{const a=db.attendance.filter(x=>x.studentId===s.id&&x.date===sDateText).at(-1),
dep=db.departures.filter(x=>x.studentId===s.id&&x.date===sDateText).at(-1);
return(<div key={s.id} style={{border:"1px solid #e3ddcf",borderRadius:16,padding:13,marginTop:12}}>
<b style={{fontSize:18}}>{s.name}</b> <span style={{fontSize:13}}>{s.age} سنة | {rank(s)} | {s.juz} جزء</span>
{a&&<span style={S.badge}>{a.status}</span>}{dep&&<span style={S.badge}>انصرف {dep.time}</span>}
<div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:7,margin:"9px 0"}}>
{["حاضر","غائب","معتذر"].map(st=>(<button key={st} style={{...(st==="حاضر"?S.button:st==="غائب"?S.danger:S.gold),margin:0,padding:11}}
onClick={()=>{add("attendance",{studentId:s.id,groupId:sgId,status:st,date:sDateText,time:nowT()});setMsg(`${s.name}: ${st}`)}}>{st}</button>))}
<button style={{...S.gold,margin:0,padding:11}} onClick={()=>{add("departures",{studentId:s.id,groupId:sgId,date:sDateText,time:nowT()});setMsg(`انصراف ${s.name}`)}}>انصراف</button></div>
<div style={S.grid2}>
<select style={S.input} value={form[`surah_${s.id}`]||SURAHS[0]} onChange={e=>set(`surah_${s.id}`,e.target.value)}>{SURAHS.map(x=><option key={x}>{x}</option>)}</select>
<select style={S.input} value={form[`grade_${s.id}`]||"ممتاز"} onChange={e=>set(`grade_${s.id}`,e.target.value)}>{["يحتاج إعادة","جيد","جيد جدا","ممتاز"].map(x=><option key={x}>{x}</option>)}</select>
<input style={S.input} placeholder="الحفظ /10" type="number" value={form[`mem_${s.id}`]||""} onChange={e=>set(`mem_${s.id}`,e.target.value)}/>
<input style={S.input} placeholder="المراجعة /10" type="number" value={form[`rev_${s.id}`]||""} onChange={e=>set(`rev_${s.id}`,e.target.value)}/>
{sg?.hasTarbawi!==false&&<input style={S.input} placeholder="التربوية /10" type="number" value={form[`beh_${s.id}`]||""} onChange={e=>set(`beh_${s.id}`,e.target.value)}/>}
{sg?.hasAhkam!==false&&<input style={S.input} placeholder="الأحكام /10" type="number" value={form[`ahk_${s.id}`]||""} onChange={e=>set(`ahk_${s.id}`,e.target.value)}/>}</div>
<input style={S.input} placeholder="ملاحظة" value={form[`note_${s.id}`]||""} onChange={e=>set(`note_${s.id}`,e.target.value)}/>
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{
add("recitations",{studentId:s.id,groupId:sgId,date:sDateText,surah:form[`surah_${s.id}`]||SURAHS[0],grade:form[`grade_${s.id}`]||"ممتاز",notes:form[`note_${s.id}`]||""});
add("evaluations",{studentId:s.id,date:sDateText,memorization:Math.min(10,+form[`mem_${s.id}`]||0),review:Math.min(10,+form[`rev_${s.id}`]||0),behavior:Math.min(10,form[`beh_${s.id}`]===undefined?10:+form[`beh_${s.id}`]),ahkam:Math.min(10,+form[`ahk_${s.id}`]||0),notes:form[`note_${s.id}`]||""});
setMsg(`اتسجل ${s.name} ۞`)}}>حفظ التسميع والدرجات</button>{quickWa(s)}</div>)})}</div>)}

{menu==="requests"&&(<div style={S.card}><h3>✉ طلبات الانضمام</h3>
{(isAdmin?pending:pending.filter(s=>vGroups.some(g=>g.id===s.groupId))).map(s=>(
<div key={s.id} style={{borderBottom:"1px solid #e5d9b8",padding:"10px 0"}}>
<p><b>{s.name}</b> | {s.phone} | {s.age} سنة | {s.juz} جزء</p>{gSel(`req_${s.id}`,vGroups)}
<button style={S.button} onClick={()=>upd("students",s.id,{status:"approved",groupId:+form[`req_${s.id}`]||s.groupId})}>قبول</button>
<button style={S.danger} onClick={()=>upd("students",s.id,{status:"rejected"})}>رفض</button></div>))}
{!pending.length&&<p>مفيش طلبات ۞</p>}</div>)}

{menu==="students"&&(<div style={S.card}><h3>☰ {isAdmin?"إدارة الطلاب":"طلاب مجموعتي"}</h3>
{inp("newName","اسم طالب")}{inp("newPhone","رقم ولي الأمر","tel")}
<div style={S.grid2}><div>{inp("newAge","العمر","number")}</div><div>{inp("newJuz","الأجزاء","number")}</div></div>
{inp("newAddress","السكن")}{inp("newGuardianJob","شغل ولي الأمر")}{gSel("newGroupId",vGroups)}{pass("newPassword","كلمة المرور")}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>addStudent("new")}>إضافة طالب</button><hr/>
{pdfBtn("إدارة الطلاب",["الاسم","العمر","التليفون","المجموعة","المعلم","الأجزاء","الحالة"],(isAdmin?db.students:vStudents).map(s=>[s.name,s.age,s.phone,gOf(s.groupId)?.name,title(tOf(gOf(s.groupId)?.teacherId)),s.juz,s.status]))}
{inp("search","ابحث بالاسم أو التليفون")}
{(isAdmin?db.students:vStudents).filter(s=>!form.search||s.name.includes(form.search)||s.phone.includes(form.search)).map(s=>(
<div key={s.id} style={{borderBottom:"1px solid #e5d9b8",padding:"10px 0"}}>
<input style={S.input} value={form[`en_${s.id}`]??s.name} onChange={e=>set(`en_${s.id}`,e.target.value)}/>
<p style={{fontSize:14}}>{s.age} سنة | {s.phone} | {s.password} | {gOf(s.groupId)?.name} | {title(tOf(gOf(s.groupId)?.teacherId))} | {s.juz} جزء</p>
{gSel(`move_${s.id}`,vGroups)}
<button style={S.button} onClick={()=>upd("students",s.id,{name:form[`en_${s.id}`]??s.name,groupId:+form[`move_${s.id}`]||s.groupId,status:"approved"})}>حفظ ونقل</button>
<button style={S.button} onClick={()=>upd("students",s.id,{juz:Math.min(30,s.juz+1)})}>جزء حفظ</button>
{quickWa(s)}<button style={S.danger} onClick={()=>confirm(`حذف ${s.name}؟`)&&del("students",s.id)}>حذف</button></div>))}</div>)}

{menu==="certificates"&&(<div style={S.card}><h3>۩ الشهادات</h3>
<p style={{fontSize:14,color:"#5b6b62"}}>{isAdmin?"شهادات الكل":"شهادات طلابك بس"} | إضافة وتعديل وحذف وPDF</p>
{sSel("certStudent")}{sel("certType",["شهادة تكريم","شهادة تقدير","شهادة تفوق","شهادة إتمام جزء","شهادة ختم القرآن","شهادة حسن سلوك","شهادة انتظام"])}
{inp("certReason","سبب التكريم")}
{certS&&<><Cert s={certS} g={certG} tn={title(tOf(certG?.teacherId))} type={certType} reason={certReason}/>
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>save("certificates",{studentId:certS.id,type:certType,reason:certReason,groupId:certS.groupId},"اتسجلت الشهادة ۩")}>حفظ الشهادة</button>
<button style={{...S.gold,width:"100%",padding:12}} onClick={()=>printCert(certS,certType,certReason)}>طباعة PDF</button>
<a href={wa(certS.phone,`نبارك للطالب ${certS.name} حصوله على ${certType} ۞`)} target="_blank" rel="noreferrer"><button style={S.button}>واتساب ولي الأمر</button></a></>}
<hr/>{pdfBtn("الشهادات",["الطالب","المجموعة","النوع","السبب","التاريخ"],db.certificates.filter(c=>isAdmin||vStudents.some(s=>s.id===c.studentId)).map(c=>[sOf(c.studentId)?.name,gOf(c.groupId)?.name,c.type,c.reason,c.date]))}
{db.certificates.filter(c=>isAdmin||vStudents.some(s=>s.id===c.studentId)).slice().reverse().map(c=>(
<div key={c.id} style={{borderBottom:"1px solid #e5d9b8",padding:"9px 0"}}>
<p><b>{c.type}</b> | {sOf(c.studentId)?.name} | {c.date}</p><p style={{fontSize:14}}>{c.reason}</p>
<button style={S.gold} onClick={()=>edit("certificates",c,{certStudent:c.studentId,certType:c.type,certReason:c.reason})}>تعديل</button>
<button style={S.danger} onClick={()=>del("certificates",c.id)}>حذف</button>
<button style={S.button} onClick={()=>sOf(c.studentId)&&printCert(sOf(c.studentId),c.type,c.reason)}>PDF</button></div>))}</div>)}

{menu==="homework"&&(<div style={S.card}><h3>❦ الواجب</h3>{sSel()}
<div style={S.grid2}><div>{inp("hwMem","الحفظ الجديد")}</div><div>{inp("hwRev","المراجعة")}</div></div>{inp("hwNotes","ملاحظة")}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{add("homework",{studentId:tId(),memorization:form.hwMem||"",review:form.hwRev||"",notes:form.hwNotes||""});setMsg("اتنزل الواجب ۞")}}>تنزيل الواجب</button>
{db.homework.filter(h=>vStudents.some(s=>s.id===h.studentId)).slice().reverse().slice(0,10).map(h=>(
<p key={h.id} style={{fontSize:14}}>{h.date} | {sOf(h.studentId)?.name} | {h.memorization} | {h.review}
<button style={S.danger} onClick={()=>del("homework",h.id)}>حذف</button></p>))}</div>)}

{menu==="voice"&&(<div style={S.card}><h3>◎ ريكوردات بمدة ظهور</h3>
{inp("vcTitle","العنوان")}{sel("vcKind",["قراءة الجديد","تصحيح أخطاء","مراجعة","موعظة"])}
{sel("vcTarget",["الكل",...vGroups.map(g=>g.name),...vStudents.map(s=>s.name)])}
{inp("vcLink","لينك Google Drive")}{expiry("vcExp")}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{const st=vStudents.find(s=>s.name===form.vcTarget),g=vGroups.find(x=>x.name===form.vcTarget);
save("voiceNotes",{title:form.vcTitle||"",kind:form.vcKind||"قراءة الجديد",link:form.vcLink||"",studentId:st?.id||0,groupId:g?.id||0,expiresAt:form.vcExp||""},"اتبعت الريكورد ۞")}}>حفظ الريكورد</button>
{db.voiceNotes.filter(v=>isAdmin||!v.groupId||vGroups.some(g=>g.id===v.groupId)).slice().reverse().map(v=>(
<div key={v.id} style={{borderBottom:"1px solid #e5d9b8",padding:"9px 0"}}>
<p><b>{v.kind}: {v.title}</b> | {v.date} {!shown(v)&&<span style={S.badge}>انتهى</span>}</p>
<p style={{fontSize:14}}>يظهر لحد {v.expiresAt||"على طول"}</p><audio controls style={{width:"100%"}} src={aLink(v.link)}/>
<button style={S.gold} onClick={()=>edit("voiceNotes",v,{vcTitle:v.title,vcKind:v.kind,vcLink:v.link,vcExp:v.expiresAt})}>تعديل</button>
<button style={S.danger} onClick={()=>del("voiceNotes",v.id)}>حذف</button></div>))}</div>)}

{menu==="quiz"&&(<div style={S.card}><h3>؟ المسابقات</h3>
<p style={{fontSize:14,color:"#5b6b62"}}>العامة للمدير، الخاصة لمعلم المجموعة، بمدة ظهور</p>
{pdfBtn("المسابقات",["السؤال","النوع","الإجابة","النقط","تظهر لحد","الإجابات"],db.quiz.filter(q=>isAdmin||canQ(q)).map(q=>[q.question,!q.scope||q.scope==="عام"?"عامة":gOf(+q.scope)?.name,q.answer,q.points,q.expiresAt||"على طول",db.answers.filter(a=>a.questionId===q.id).length]))}
{canQuiz&&<>
<select style={S.input} value={form.qScope||(isAdmin?"عام":String(vGroups[0]?.id||""))} onChange={e=>set("qScope",e.target.value)}>
{isAdmin&&<option value="عام">عامة للمدرسة كلها</option>}
{vGroups.map(g=>(<option key={g.id} value={g.id}>خاصة: {g.name}</option>))}</select>
{inp("question","السؤال")}
<div style={S.grid2}><div>{inp("opt1","اختيار 1")}</div><div>{inp("opt2","اختيار 2")}</div>
<div>{inp("opt3","اختيار 3")}</div><div>{inp("points","النقط","number")}</div></div>
{inp("answer","الإجابة الصح بالظبط")}{expiry("qExp")}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{if(!form.question||!form.answer)return setMsg("اكتب السؤال والإجابة");
save("quiz",{question:form.question,option1:form.opt1||"",option2:form.opt2||"",option3:form.opt3||"",answer:form.answer,points:+form.points||10,scope:form.qScope||(isAdmin?"عام":String(vGroups[0]?.id||"")),expiresAt:form.qExp||""},"اتنشرت المسابقة ۞")}}>نشر المسابقة</button></>}
{db.quiz.slice().reverse().map(q=>(<div key={q.id} style={{borderBottom:"1px solid #e5d9b8",padding:"9px 0"}}>
<p><b>{q.question}</b> <span style={S.badge}>{!q.scope||q.scope==="عام"?"عامة":gOf(+q.scope)?.name}</span>{!shown(q)&&<span style={S.badge}>انتهت</span>}</p>
<p style={{fontSize:14}}>{q.option1} | {q.option2} | {q.option3} | الصح {q.answer} | {q.points} نقطة | لحد {q.expiresAt||"على طول"}</p>
{canQ(q)&&<><button style={S.gold} onClick={()=>edit("quiz",q,{qScope:q.scope,question:q.question,opt1:q.option1,opt2:q.option2,opt3:q.option3,answer:q.answer,points:q.points,qExp:q.expiresAt})}>تعديل</button>
<button style={S.danger} onClick={()=>del("quiz",q.id)}>حذف</button></>}</div>))}</div>)}

{menu==="board"&&(<div style={S.card}><h3>✒ سبورة بمدة ظهور</h3>
{sel("bdTarget",["الكل",...vGroups.map(g=>g.name)])}{inp("bdTitle","عنوان الدرس")}{inp("bdBody","الشرح")}{inp("bdLink","لينك شرح")}{expiry("bdExp")}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{const g=vGroups.find(x=>x.name===form.bdTarget);
save("board",{title:form.bdTitle||"",body:form.bdBody||"",link:form.bdLink||"",groupId:g?.id||0,expiresAt:form.bdExp||""},"اتنشر الدرس ۞")}}>نشر الدرس</button>
{db.board.filter(b=>isAdmin||!b.groupId||vGroups.some(g=>g.id===b.groupId)).slice().reverse().map(b=>(
<div key={b.id} style={{borderBottom:"1px solid #e5d9b8",padding:"9px 0"}}>
<p><b>{b.title}</b> | {b.groupId?gOf(b.groupId)?.name:"الكل"} | {b.date} {!shown(b)&&<span style={S.badge}>انتهى</span>}</p>
<p>{b.body}</p>{b.link&&<a href={b.link} target="_blank" rel="noreferrer">افتح الشرح</a>}
<p style={{fontSize:14}}>يظهر لحد {b.expiresAt||"على طول"}</p>
<button style={S.gold} onClick={()=>edit("board",b,{bdTitle:b.title,bdBody:b.body,bdLink:b.link,bdExp:b.expiresAt,bdTarget:b.groupId?gOf(b.groupId)?.name:"الكل"})}>تعديل</button>
<button style={S.danger} onClick={()=>del("board",b.id)}>حذف</button></div>))}</div>)}

{menu==="messages"&&(<div style={S.card}><h3>✉ الرسائل</h3>{sSel()}{inp("tMsg","رسالة للطالب")}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{if(form.tMsg)add("messages",{sender:"teacher",studentId:tId(),groupId:sOf(tId())?.groupId||0,body:form.tMsg});set("tMsg","")}}>إرسال للطالب</button>
{sel("msgTarget",["الكل",...vGroups.map(g=>g.name)])}{inp("gMsg","رسالة للمجموعة")}
<button style={{...S.gold,width:"100%",padding:12}} onClick={()=>{const g=vGroups.find(x=>x.name===form.msgTarget);
if(form.gMsg)add("messages",{sender:"teacher",studentId:0,groupId:g?.id||0,body:form.gMsg});set("gMsg","")}}>إرسال للمجموعة</button>
{db.messages.filter(m=>isAdmin||!m.groupId||vGroups.some(g=>g.id===m.groupId)).slice().reverse().map(m=>(
<p key={m.id}><b>{m.sender==="student"?sOf(m.studentId)?.name||"طالب":"المعلم"}:</b> {m.body} <span style={{fontSize:12}}>{m.date}</span>
<button style={S.danger} onClick={()=>del("messages",m.id)}>حذف</button></p>))}</div>)}

{menu==="announcements"&&(<div style={S.card}><h3>۩ إعلانات وامتحانات</h3>
<p style={{fontSize:14,color:"#5b6b62"}}>بسماح المدير للمعلمين، بمدة ظهور وتعديل وحذف</p>
{pdfBtn("الإعلانات والامتحانات",["النوع","العنوان","التفاصيل","الموعد","لمين","يظهر لحد"],db.announcements.map(a=>[a.examType||"إعلان",a.title,a.body,a.examDate,a.target==="مجموعة"?gOf(a.groupId)?.name:a.target,a.expiresAt||"على طول"]))}
{canAnn&&<>{sel("annKind",["إعلان","امتحان حفظ","امتحان مراجعة","امتحان أحكام","مسابقة قرآنية"])}
{inp("annTitle","العنوان")}{inp("annBody","التفاصيل")}{inp("annDate","موعد الامتحان")}
{sel("annTarget",["الكل","المعلمين",...vGroups.map(g=>g.name)])}{expiry("annExp")}
<button style={{...S.gold,width:"100%",padding:12}} onClick={()=>{const g=vGroups.find(x=>x.name===form.annTarget);
save("announcements",{examType:form.annKind==="إعلان"?"":form.annKind||"",title:form.annTitle||"",body:form.annBody||"",examDate:form.annDate||"",target:g?"مجموعة":form.annTarget||"الكل",groupId:g?.id||0,expiresAt:form.annExp||""},"اتنشر ۩")}}>نشر</button></>}
{db.announcements.slice().reverse().map(a=>(<div key={a.id} style={{borderBottom:"1px solid #e5d9b8",padding:"9px 0"}}>
<p><b>{a.examType?a.examType+": ":"إعلان: "}{a.title}</b> {!shown(a)&&<span style={S.badge}>انتهى</span>}</p>
<p>{a.body}</p><p style={{fontSize:14}}>{a.examDate} | {a.target==="مجموعة"?gOf(a.groupId)?.name:a.target} | لحد {a.expiresAt||"على طول"}</p>
{canAnn&&<><button style={S.gold} onClick={()=>edit("announcements",a,{annKind:a.examType||"إعلان",annTitle:a.title,annBody:a.body,annDate:a.examDate,annExp:a.expiresAt,annTarget:a.target==="مجموعة"?gOf(a.groupId)?.name:a.target})}>تعديل</button>
<button style={S.danger} onClick={()=>del("announcements",a.id)}>حذف</button></>}</div>))}</div>)}

{isAdmin&&menu==="documents"&&(<div style={S.card}><h3>▣ مستندات</h3>
{inp("docTitle","عنوان المستند")}{sel("docKind",["أحكام","تربوي"])}
<input style={S.input} type="file" onChange={e=>{const f=e.target.files?.[0];if(!f)return;
if(f.size>3*1024*1024)return setMsg("أصغر من 3 ميجا");
const r=new FileReader();r.onload=()=>{add("documents",{title:form.docTitle||f.name,kind:form.docKind||"أحكام",fileName:f.name,dataUrl:r.result});setMsg("اترفع ۞")};r.readAsDataURL(f)}}/>
{docsCard(null)}</div>)}

{isAdmin&&menu==="manage"&&(<>
<div style={S.card}><h3>⚙ سماح المعلمين</h3>
{[["events","الرحلات والحفلات"],["announcements","الإعلانات والامتحانات"],["quiz","المسابقات"]].map(([k,l])=>(
<label key={k} style={{display:"block",padding:8,fontWeight:"bold"}}>
<input type="checkbox" checked={db.permissions?.[k]!==false} onChange={e=>setDb(d=>({...d,permissions:{...d.permissions,[k]:e.target.checked}}))}/> {l}</label>))}</div>
<div style={S.card}><h3>✦ إضافة معلم</h3>{inp("mTName","الاسم")}{inp("mTPhone","التليفون","tel")}
<select style={S.input} value={form.mTGender||"ذكر"} onChange={e=>set("mTGender",e.target.value)}><option>ذكر</option><option>أنثى</option></select>
{pass("mTPassword","كلمة السر")}{tFields("nt_",null)}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{if(!form.mTName)return setMsg("اكتب الاسم");
add("teachers",{name:norm(form.mTName),phone:form.mTPhone||"",password:form.mTPassword||"1234",gender:form.mTGender||"ذكر",...tData("nt_",null)});set("mTName","");setMsg("اتضاف ۞")}}>إضافة المعلم</button>
{db.teachers.map(t=>(<p key={t.id}><b>{title(t)}</b> | {t.phone} | {db.groups.filter(g=>g.teacherId===t.id).map(g=>g.name).join("، ")}
<button style={S.danger} onClick={()=>confirm(`حذف ${title(t)}؟`)&&del("teachers",t.id)}>حذف</button></p>))}</div>
<div style={S.card}><h3>☰ المجموعات</h3>{inp("gName","اسم المجموعة")}
<select style={S.input} value={form.gTeacher||db.teachers[0]?.id||""} onChange={e=>set("gTeacher",+e.target.value)}>
{db.teachers.map(t=>(<option key={t.id} value={t.id}>{title(t)}</option>))}</select>
{inp("gTime","ميعاد الحلقة")}
<div>{DAYS.map((d,i)=>(<label key={d} style={{margin:6}}><input type="checkbox" checked={(form.gDays||[]).includes(i)}
onChange={e=>set("gDays",e.target.checked?[...(form.gDays||[]),i]:(form.gDays||[]).filter(x=>x!==i))}/> {d}</label>))}</div>
<label style={{margin:6}}><input type="checkbox" checked={form.gAhkam!==false} onChange={e=>set("gAhkam",e.target.checked)}/> أحكام</label>
<label style={{margin:6}}><input type="checkbox" checked={form.gTarbawi!==false} onChange={e=>set("gTarbawi",e.target.checked)}/> تربوي</label>
<button style={{...S.gold,width:"100%",padding:12}} onClick={()=>{if(!form.gName||!(form.gDays||[]).length)return setMsg("اكتب الاسم واختر الأيام");
save("groups",{name:form.gName,teacherId:+form.gTeacher||db.teachers[0]?.id||0,time:form.gTime||"",days:form.gDays,hasAhkam:form.gAhkam!==false,hasTarbawi:form.gTarbawi!==false},"اتضافت المجموعة ۞")}}>حفظ المجموعة</button>
{db.groups.map(g=>(<div key={g.id} style={{borderBottom:"1px solid #f0e8d2",padding:"8px 0"}}>
<p><b>{g.name}</b> | {title(tOf(g.teacherId))} | {g.days.map(d=>DAYS[d]).join(" و")} {g.time} | {approved.filter(s=>s.groupId===g.id).length} طالب</p>
<button style={S.gold} onClick={()=>edit("groups",g,{gName:g.name,gTeacher:g.teacherId,gTime:g.time,gDays:g.days,gAhkam:g.hasAhkam!==false,gTarbawi:g.hasTarbawi!==false})}>تعديل</button>
<button style={S.danger} onClick={()=>confirm(`حذف ${g.name}؟`)&&del("groups",g.id)}>حذف</button></div>))}</div>
</>)}

{isAdmin&&menu==="meet"&&(<>
<div style={S.card}><h3>▣ الحلقة الأونلاين</h3>{inp("meetInput","لينك الحلقة")}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{setDb(d=>({...d,meetLink:form.meetInput||""}));setMsg("اتحفظ اللينك ۞")}}>حفظ اللينك</button>
{db.meetLink&&<p><a href={db.meetLink} target="_blank" rel="noreferrer">{db.meetLink}</a></p>}</div>
<div style={S.card}><h3>⚙ تغيير كلمة سر المدير</h3>{pass("newAdminPass","كلمة السر الجديدة")}
<button style={{...S.gold,width:"100%",padding:12}} onClick={()=>{if(!form.newAdminPass||form.newAdminPass.length<4)return setMsg("4 حروف على الأقل");
setDb(d=>({...d,adminPassword:form.newAdminPass}));set("newAdminPass","");setMsg("اتغيرت ۞")}}>حفظ كلمة السر</button></div>
</>)}
</>}

{tab==="messages"&&(<div style={S.card}><h2>✉ الرسائل</h2>
{db.messages.filter(m=>isAdmin||!m.groupId||vGroups.some(g=>g.id===m.groupId)).slice().reverse().map(m=>(
<p key={m.id}><b>{m.sender==="student"?sOf(m.studentId)?.name||"طالب":"المعلم"}:</b> {m.body} <span style={{fontSize:12}}>{m.date}</span></p>))}
<button style={S.button} onClick={()=>{setTab("home");setMenu("messages")}}>ابعت رسالة</button></div>)}
{tab==="mushaf"&&mushaf}{tab==="adhkar"&&adhkar}
{tab==="more"&&(<div style={S.card}><h2>❖ المزيد</h2>
<p>{isAdmin?"المدير: صلاحيات كاملة":`${title(myT)} | ${vGroups.map(g=>g.name).join("، ")}`}</p>
{QUOTES.map(t=><p key={t}>{t}</p>)}<button style={S.danger} onClick={()=>setSession(null)}>خروج</button></div>)}
{nav}</main>);
}
