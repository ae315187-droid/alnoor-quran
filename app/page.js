"use client";
import{useEffect,useState}from"react";
// مدرسة النور بالجارحي - جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم
const ADMIN_PASSWORD="98765";
const DAYS=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
const MONTHS=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
const SURAHS="الفاتحة البقرة آل-عمران النساء المائدة الأنعام الأعراف الأنفال التوبة يونس هود يوسف الرعد إبراهيم الحجر النحل الإسراء الكهف مريم طه الأنبياء الحج المؤمنون النور الفرقان الشعراء النمل القصص العنكبوت الروم لقمان السجدة الأحزاب سبأ فاطر يس الصافات ص الزمر غافر فصلت الشورى الزخرف الدخان الجاثية الأحقاف محمد الفتح الحجرات ق الذاريات الطور النجم القمر الرحمن الواقعة الحديد المجادلة الحشر الممتحنة الصف الجمعة المنافقون التغابن الطلاق التحريم الملك القلم الحاقة المعارج نوح الجن المزمل المدثر القيامة الإنسان المرسلات النبأ النازعات عبس التكوير الانفطار المطففين الانشقاق البروج الطارق الأعلى الغاشية الفجر البلد الشمس الليل الضحى الشرح التين العلق القدر البينة الزلزلة العاديات القارعة التكاثر العصر الهمزة الفيل قريش الماعون الكوثر الكافرون النصر المسد الإخلاص الفلق الناس".split(" ").map(s=>s.replace("-"," "));
const REC={"الحصري":"https://server13.mp3quran.net/husr/","المنشاوي":"https://server10.mp3quran.net/minsh/","عبد الباسط":"https://server7.mp3quran.net/basit/","السديس":"https://server11.mp3quran.net/sds/","المعيقلي":"https://server12.mp3quran.net/maher/","العفاسي":"https://server8.mp3quran.net/afs/"};
const ADHKAR=[["سبحان الله",33],["الحمد لله",33],["الله أكبر",33],["أستغفر الله العظيم وأتوب إليه",100],["اللهم صل وسلم على نبينا محمد",10]];
const EMPTY={teachers:[],groups:[],students:[],attendance:[],departures:[],teacherAttendance:[],recitations:[],evaluations:[],homework:[],messages:[],board:[],quiz:[],answers:[],voiceNotes:[],announcements:[],documents:[],visits:[],events:[],eventSignups:[],certificates:[],adminPassword:"",meetLink:"",permissions:{events:true,announcements:true,quiz:true}};
const today=new Date(),iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`,todayISO=iso(today);
const dText=d=>`${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`,todayText=dText(today);
const nowT=()=>new Date().toLocaleTimeString("ar-EG",{hour:"numeric",minute:"2-digit"});
const wa=(p,t)=>{let d=String(p||"").replace(/\D/g,"");if(d[0]==="0")d="20"+d.slice(1);return`https://wa.me/${d}?text=${encodeURIComponent(t)}`};
const aLink=u=>{const m=String(u||"").match(/\/d\/([\w-]+)/);return m?`https://drive.google.com/uc?export=download&id=${m[1]}`:u};
const norm=n=>String(n||"").trim().replace(/\s+/g," ");
const title=t=>!t?"":(t.gender==="أنثى"?"فضيلة الشيخة ":"فضيلة الشيخ ")+t.name;
const shown=x=>!x.expiresAt||x.expiresAt>=todayISO;
const rank=s=>s.juz>=30?"۞ خاتم القرآن":s.juz>=20?"✦ نجم الحلقة":s.juz>=10?"❀ طالب متميز":s.juz>=5?"❁ طالب مجتهد":s.juz>=1?"✿ بطل صاعد":"❧ بطل صغير";
const reg=(s,db)=>{const r=db.attendance.filter(a=>a.studentId===s.id),p=r.filter(a=>a.status==="حاضر").length;return{present:p,absent:r.filter(a=>a.status==="غائب").length,excused:r.filter(a=>a.status==="معتذر").length}};
function pdf(t,h,rows){const w=open("","_blank");if(!w)return alert("اسمح بفتح النوافذ");
w.document.write(`<html dir="rtl"><head><title>${t}</title><style>@page{size:A4;margin:12mm}body{font-family:Georgia,serif;color:#0f3d33}.head{display:flex;align-items:center;gap:14px;border-bottom:3px double #b8860b;padding-bottom:10px}.head img{width:64px;height:64px;border-radius:50%;border:2px solid #b8860b;object-fit:cover}h2{text-align:center}table{width:100%;border-collapse:collapse}th{background:#0f3d33;color:#f6e7bd;padding:9px;border:1px solid #b8860b}td{padding:8px;border:1px solid #c9b98a;text-align:center}</style></head><body><div class="head"><img src="${location.origin}/12345.PNG"><img src="${location.origin}/26765.PNG"><div><h1>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</h1><div>جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم | ${todayText}</div></div></div><h2>۞ ${t} ۞</h2><table><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c??"—"}</td>`).join("")}</tr>`).join("")}</table><script>onload=()=>setTimeout(()=>print(),400)<\/script></body></html>`);w.document.close()}
const GOLD="#b8860b",CREAM="#fdf6e9",GREEN="#0f3d33";
const btn=(bg,c,b)=>({background:bg,color:c,border:`1px solid ${b}`,borderRadius:"4px 16px 4px 16px",padding:"9px 16px",fontSize:15,fontWeight:"bold",cursor:"pointer",margin:3,fontFamily:"inherit"});
const S={page:{direction:"rtl",fontFamily:"Georgia,serif",fontSize:16,lineHeight:1.65,color:"#1e2b26",minHeight:"100vh",padding:"12px 12px 92px",background:"linear-gradient(180deg,#f8f4ea,#eef4ee)",maxWidth:760,margin:"0 auto"},
hero:{background:"linear-gradient(160deg,#0f3d33,#1a6350,#0f3d33)",color:CREAM,padding:"14px 16px 18px",borderRadius:"64px 64px 24px 24px",textAlign:"center",marginBottom:12,border:`2px solid ${GOLD}`},
card:{background:"#fff",border:"1px solid #e6dfcd",borderRadius:20,padding:16,marginBottom:12},
input:{width:"100%",padding:"11px 14px",margin:"5px 0 10px",borderRadius:"4px 16px 4px 16px",border:"1px solid #c9b98a",fontSize:16,boxSizing:"border-box",background:"#fffaf0",fontFamily:"inherit"},
button:btn("linear-gradient(180deg,#1a6350,#0f3d33)","#f6e7bd",GOLD),
gold:btn("linear-gradient(180deg,#e8c25e,#b8860b)",GREEN,"#7c5a06"),
danger:btn("linear-gradient(180deg,#a63d40,#7f1d1d)",CREAM,"#5f1212"),
nav:{position:"fixed",bottom:0,right:0,left:0,background:"#0f3d33",display:"flex",justifyContent:"space-around",padding:8,zIndex:20,borderTop:`3px solid ${GOLD}`},
navBtn:{background:"transparent",color:CREAM,border:0,fontWeight:"bold",cursor:"pointer",padding:"7px 8px",borderRadius:12,fontFamily:"inherit"},
navOn:{background:GOLD,color:GREEN,border:0,fontWeight:"bold",cursor:"pointer",padding:"7px 8px",borderRadius:12,fontFamily:"inherit"},
badge:{display:"inline-block",background:CREAM,border:"1px solid #c9b98a",borderRadius:999,padding:"4px 12px",margin:3,fontWeight:"bold",fontSize:14},
chip:{flex:"0 0 auto",background:"#fff",color:GREEN,border:"1px solid #c9b98a",borderRadius:999,padding:"9px 16px",fontWeight:"bold",cursor:"pointer",fontFamily:"inherit"},
chipOn:{flex:"0 0 auto",background:GOLD,color:GREEN,border:"1px solid #7c5a06",borderRadius:999,padding:"9px 16px",fontWeight:"bold",cursor:"pointer",fontFamily:"inherit"},
grid2:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}};
const Row=({l,v})=>(<div style={{display:"flex",justifyContent:"space-between",gap:10,padding:"7px 0",borderBottom:"1px solid #f0e8d2"}}><span style={{color:"#5b6b62",fontWeight:"bold"}}>{l}</span><b>{v||"—"}</b></div>);

export default function Home(){
const[db,setDb]=useState(EMPTY),[loaded,setLoaded]=useState(false),[session,setSession]=useState(null),[tab,setTab]=useState("home"),[menu,setMenu]=useState("dashboard"),[form,setForm]=useState({}),[msg,setMsg]=useState(""),[dhikr,setDhikr]=useState({}),[prayer,setPrayer]=useState(null),[spin,setSpin]=useState(""),[showPass,setShowPass]=useState({});
useEffect(()=>{try{const s=localStorage.getItem("alnoor_db");if(s){const p=JSON.parse(s);setDb({...EMPTY,...p,permissions:{...EMPTY.permissions,...(p.permissions||{})}})}
const ss=localStorage.getItem("alnoor_session");if(ss)setSession(JSON.parse(ss))}catch{}setLoaded(true)},[]);
useEffect(()=>{fetch("https://api.aladhan.com/v1/timingsByCity?city=Minya&country=Egypt&method=5").then(r=>r.json()).then(d=>setPrayer(d.data.timings)).catch(()=>{})},[]);
useEffect(()=>{if(loaded)localStorage.setItem("alnoor_db",JSON.stringify(db))},[db,loaded]);
useEffect(()=>{if(loaded)session?localStorage.setItem("alnoor_session",JSON.stringify(session)):localStorage.removeItem("alnoor_session")},[session,loaded]);
const set=(k,v)=>setForm(f=>({...f,[k]:v}));
const add=(t,row)=>setDb(d=>({...d,[t]:[...d[t],{id:d[t].length?Math.max(...d[t].map(x=>x.id))+1:1,date:todayText,...row}]}));
const upd=(t,id,ch)=>setDb(d=>({...d,[t]:d[t].map(x=>x.id===id?{...x,...ch}:x)}));
const del=(t,id)=>setDb(d=>({...d,[t]:d[t].filter(x=>x.id!==id)}));
const upsert=(col,match,row)=>setDb(d=>{
const i=d[col].findIndex(x=>Object.entries(match).every(([k,v])=>x[k]===v));
if(i>=0){const arr=[...d[col]];arr[i]={...arr[i],...row};return{...d,[col]:arr}}
return{...d,[col]:[...d[col],{id:d[col].length?Math.max(...d[col].map(x=>x.id))+1:1,date:todayText,...match,...row}]}});
const save=(col,row,m)=>{if(form.editCol===col&&form.editId){upd(col,form.editId,row);setMsg("اتعدل بنجاح ۞")}else{add(col,row);setMsg(m)}setForm(f=>({...f,editCol:"",editId:0}))};
const approved=db.students.filter(s=>s.status==="approved"),pending=db.students.filter(s=>s.status==="pending");
const gOf=id=>db.groups.find(g=>g.id===id),tOf=id=>db.teachers.find(t=>t.id===id),sOf=id=>db.students.find(s=>s.id===id);
const me=session?.type==="student"?sOf(session.id):null,myT=session?.type==="teacher"?tOf(session.id):null,isAdmin=session?.type==="admin";
const vGroups=isAdmin?db.groups:db.groups.filter(g=>g.teacherId===session?.id);
const vStudents=isAdmin?approved:approved.filter(s=>vGroups.some(g=>g.id===s.groupId));
const canEv=isAdmin||db.permissions?.events!==false,canAnn=isAdmin||db.permissions?.announcements!==false,canQuiz=isAdmin||db.permissions?.quiz!==false;
const inp=(k,ph,type="text")=>(<input style={S.input} type={type} placeholder={ph} value={form[k]||""} onChange={e=>set(k,e.target.value)}/>);
// خانة كلمة المرور بالعين: إظهار وإخفاء
const pass=(k,ph)=>(<div style={{position:"relative"}}>
<input style={{...S.input,paddingLeft:92}} type={showPass[k]?"text":"password"} placeholder={ph} value={form[k]||""} onChange={e=>set(k,e.target.value)}/>
<button type="button" onClick={()=>setShowPass(v=>({...v,[k]:!v[k]}))}
style={{position:"absolute",left:7,top:9,height:40,padding:"0 12px",borderRadius:999,border:"1px solid #c9b98a",background:CREAM,cursor:"pointer",fontWeight:"bold",fontFamily:"inherit"}}>
{showPass[k]?"🙈 إخفاء":"👁️ إظهار"}</button></div>);
const sel=(k,opts)=>(<select style={S.input} value={form[k]||opts[0]||""} onChange={e=>set(k,e.target.value)}>{opts.map(o=><option key={o} value={o}>{o}</option>)}</select>);
const gSel=(k,groups=vGroups)=>(<select style={S.input} value={form[k]||groups[0]?.id||""} onChange={e=>set(k,+e.target.value)}>{groups.map(g=><option key={g.id} value={g.id}>{g.name} ({g.days.map(d=>DAYS[d]).join(" و")}) {g.time||""}</option>)}</select>);
const sSel=(k="targetStudent")=>(<select style={S.input} value={form[k]||vStudents[0]?.id||""} onChange={e=>set(k,+e.target.value)}>{vStudents.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select>);
const pdfBtn=(t,h,r)=>(<button style={S.gold} onClick={()=>pdf(t,h,r)}>طباعة / PDF</button>);
const waBtn=(s,l,t)=>(<a href={wa(s.phone,t)} target="_blank" rel="noreferrer"><button style={S.gold}>{l}</button></a>);
function addStudent(p){const n=form[p+"Name"],ph=form[p+"Phone"],pw=form[p+"Password"];
if(!n||!ph||!pw)return setMsg("اكتب الاسم والتليفون وكلمة المرور");
if(db.students.some(s=>s.phone===ph.trim()))return setMsg("رقم التليفون مسجل قبل كده");
add("students",{name:norm(n),phone:ph.trim(),age:+form[p+"Age"]||12,address:form[p+"Address"]||"",guardianJob:form[p+"GuardianJob"]||"",juz:+form[p+"Juz"]||0,groupId:+form[p+"GroupId"]||vGroups[0]?.id||0,password:pw,status:"approved"});setMsg(`اتضاف ${norm(n)} ۞`)}
function login(){const type=form.loginType||"طالب",n=norm(form.loginName);
if(type==="مدير"){if(form.loginPassword!==(db.adminPassword||ADMIN_PASSWORD))return setMsg("كلمة سر المدير غلط");setSession({type:"admin",id:0})}
else if(type==="معلم"){const f=db.teachers.find(t=>norm(t.name)===n&&t.phone===form.loginPhone&&t.password===form.loginPassword);if(!f)return setMsg("البيانات غلط");setSession({type:"teacher",id:f.id})}
else{const f=db.students.find(s=>norm(s.name)===n&&s.phone===form.loginPhone&&s.password===form.loginPassword);
if(!f)return setMsg("البيانات غلط");if(f.status!=="approved")return setMsg("طلبك لسه عند المشرف");setSession({type:"student",id:f.id})}
setTab("home");setMenu("dashboard");setMsg("")}
function printCert(s,type,reason){const g=gOf(s.groupId),w=open("","_blank");if(!w)return alert("اسمح بفتح النوافذ");
w.document.write(`<html dir="rtl"><head><title>${type}</title><style>@page{size:A4 landscape;margin:10mm}body{font-family:Georgia,serif;color:#0f3d33}.c{border:6px double #b8860b;border-radius:20px;padding:28px;text-align:center;background:#fdf6e9}.l{display:flex;gap:16px}.l img{width:92px;height:92px;border-radius:50%;border:3px solid #b8860b;object-fit:cover}h1{font-size:42px;color:#17594a}.n{display:inline-block;min-width:60%;font-size:36px;font-weight:bold;color:#b8860b;border-bottom:3px solid #b8860b}.s{display:flex;gap:18px;margin-top:44px}.s div{flex:1}.role{border-top:2px solid #17594a;font-weight:bold}</style></head><body><div class="c"><div class="l"><img src="${location.origin}/12345.PNG"><img src="${location.origin}/26765.PNG"></div><h2>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</h2><p>جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم</p><h1>۞ ${type} ۞</h1><p>تتشرف إدارة المدرسة بمنح هذه الشهادة إلى الطالب</p><div class="n">${s.name}</div><p style="font-size:20px">${reason}</p><p>${g?g.name+" | ":""}حفظ ${s.juz} جزء | ${todayText}</p><div class="s"><div><p>&nbsp;</p><div class="role">المشرف العام</div></div><div><p>${title(tOf(g?.teacherId))}</p><div class="role">معلم الحلقة</div></div><div><p>&nbsp;</p><div class="role">مدير المدرسة</div></div></div></div><script>onload=()=>setTimeout(()=>print(),400)<\/script></body></html>`);w.document.close()}
function Crud({col,head,fields,can=true,extra}){
const list=db[col].slice().reverse();
const startEdit=item=>{const f={editCol:col,editId:item.id};fields.forEach(([k])=>f[col+"_"+k]=item[k]??"");f[col+"_exp"]=item.expiresAt||"";setForm(o=>({...o,...f}));scrollTo({top:0,behavior:"smooth"})};
return(<div><h2>{head}</h2>
{pdfBtn(head,fields.map(f=>f[1]).concat("تظهر لحد"),list.map(x=>fields.map(f=>x[f[0]]).concat(x.expiresAt||"على طول")))}
{can&&<div style={S.card}><h3>{form.editCol===col?"قسم التعديل":"إضافة"}</h3>
{fields.map(([k,l,type,opts])=>opts?sel(col+"_"+k,opts):inp(col+"_"+k,l,type||"text"))}
<label style={{fontWeight:"bold"}}>يظهر لحد امتى؟ فاضي يعني على طول</label>
<input style={S.input} type="date" value={form[col+"_exp"]||""} onChange={e=>set(col+"_exp",e.target.value)}/>
<button style={{...S.gold,width:"100%",padding:12}} onClick={()=>{
const row={expiresAt:form[col+"_exp"]||""};fields.forEach(([k,l,type])=>row[k]=type==="number"?+form[col+"_"+k]||0:form[col+"_"+k]||"");
if(extra)Object.assign(row,extra(row));save(col,row,"اتحفظ ۞")}}>حفظ</button></div>}
{list.map(x=>(<div key={x.id} style={S.card}>
{fields.map(([k,l])=>x[k]?<Row key={k} l={l} v={String(x[k])}/>:null)}
<Row l="تظهر لحد" v={x.expiresAt||"على طول"}/>{!shown(x)&&<span style={S.badge}>انتهى ظهورها</span>}
{can&&<><button style={S.gold} onClick={()=>startEdit(x)}>تعديل</button>
<button style={S.danger} onClick={()=>del(col,x.id)}>حذف</button></>}
</div>))}
{!list.length&&<div style={S.card}>لسه مفيش حاجة</div>}</div>)}
if(!loaded)return<main style={S.page}>جاري التحميل... ۞</main>;
const anns=db.announcements.filter(shown).filter(a=>session&&(isAdmin||a.target==="الكل"||(me&&a.groupId===me.groupId)||(myT&&(a.target==="المعلمين"||vGroups.some(g=>g.id===a.groupId)))));
const header=(<>
<style>{`*{box-sizing:border-box}p{margin:6px 0}@keyframes spin{to{transform:perspective(500px) rotateY(360deg)}}.spin{animation:spin 1.4s ease-in-out 1;cursor:pointer}.logo{cursor:pointer}.ms::-webkit-scrollbar{display:none}.ms{scrollbar-width:none}`}</style>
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
<h1 style={{color:"#f6e7bd",fontSize:22}}>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</h1>
<p style={{fontSize:14}}>بالتعاون مع جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم</p>
<p>﴿خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ﴾</p><p style={{fontWeight:"bold"}}>◷ {todayText}</p></div>
{prayer&&<div style={{...S.card,textAlign:"center",padding:12}}><h3>۞ مواقيت الصلاة | المنيا</h3>
{[["الفجر","Fajr"],["الشروق","Sunrise"],["الظهر","Dhuhr"],["العصر","Asr"],["المغرب","Maghrib"],["العشاء","Isha"]].map(([ar,en])=>(
<span key={en} style={S.badge}>{ar} {prayer[en]}</span>))}</div>}
{anns.slice(0,3).map(a=>(<div key={a.id} style={{...S.card,background:"#fdf6e9",border:`2px solid ${GOLD}`,textAlign:"center"}}>
<h3>۩ {a.kind?a.kind+": ":""}{a.title}</h3><p>{a.body}</p>{a.examDate&&<p style={{fontWeight:"bold"}}>الموعد: {a.examDate}</p>}</div>))}
{msg&&<div style={{...S.card,textAlign:"center",fontWeight:"bold"}}>{msg}</div>}</>);
const nav=session&&(<nav style={S.nav}>{[["home","⌂ الرئيسية"],["messages","✉ الرسائل"],["mushaf","۞ المصحف"],["adhkar","❀ الأذكار"],["more","❖ المزيد"]].map(([k,l])=>(
<button key={k} style={tab===k?S.navOn:S.navBtn} onClick={()=>setTab(k)}>{l}</button>))}</nav>);
const mushaf=(<div style={S.card}><h2>۞ المصحف</h2>{sel("reciter",Object.keys(REC))}{sel("surahListen",SURAHS)}
<audio controls style={{width:"100%"}} src={`${REC[form.reciter||"الحصري"]}${String(SURAHS.indexOf(form.surahListen||SURAHS[0])+1).padStart(3,"0")}.mp3`}/></div>);
const adhkar=(<div style={S.card}><h2>❀ الأذكار</h2>{ADHKAR.map(([t,c],i)=>{const done=dhikr[i]||0;return(
<div key={i} style={{borderBottom:"1px solid #e5d9b8",padding:10}}><p>{t}</p>
<button style={done>=c?S.gold:S.button} onClick={()=>setDhikr(x=>({...x,[i]:Math.min(c,done+1)}))}>{done>=c?"تم ۞":`${done}/${c}`}</button></div>)})}</div>);
const visitsCard=st=>(<div style={S.card}><h3>◷ الزيارات</h3>
{db.visits.filter(shown).filter(v=>!st||v.target==="الكل"||v.groupId===st.groupId).map(v=>(
<p key={v.id}><b>{v.title}</b> | {v.visitor} | {v.visitDate} {v.visitTime} | {v.place}</p>))}</div>);
const eventsCard=st=>(<div style={S.card}><h3>✦ الرحلات والحفلات</h3>
{db.events.filter(shown).filter(ev=>!st||ev.target==="الكل"||ev.groupId===st.groupId).map(ev=>{
const su=db.eventSignups.filter(x=>x.eventId===ev.id),joined=st&&su.some(x=>x.studentId===st.id);
return(<div key={ev.id} style={{borderBottom:"1px solid #eee",padding:9}}>
<p><b>{ev.type}: {ev.title}</b> | {ev.eventDate} {ev.eventTime} | {ev.place} | مسجلين {su.length}</p>
{st&&<button style={joined?S.gold:S.button} disabled={joined} onClick={()=>upsert("eventSignups",{eventId:ev.id,studentId:st.id},{})}>{joined?"مسجل ۞":"سجل اسمي"}</button>}
</div>)})}</div>);

if(!session)return(<main style={S.page}>{header}
<div style={S.card}><h2>۩ تسجيل الدخول</h2>{sel("loginType",["طالب","معلم","مدير"])}
{(form.loginType||"طالب")!=="مدير"&&inp("loginName","الاسم")}
{(form.loginType||"طالب")!=="مدير"&&inp("loginPhone","رقم التليفون","tel")}
{pass("loginPassword","كلمة المرور")}
<button style={{...S.button,width:"100%",padding:13}} onClick={login}>دخول ۞</button></div>
<div style={S.card}><h2>✦ تسجيل طالب جديد</h2>{inp("name","اسم الطالب")}{inp("phone","رقم ولي الأمر","tel")}
<div style={S.grid2}><div>{inp("age","العمر","number")}</div><div>{inp("juz","الأجزاء","number")}</div></div>
{inp("address","السكن")}{inp("guardianJob","شغل ولي الأمر")}
{db.groups.length>0&&gSel("groupId",db.groups)}{pass("password","اعمل كلمة مرور")}
<button style={{...S.gold,width:"100%",padding:13}} onClick={()=>{
if(!form.name||!form.phone||!form.password)return setMsg("اكتب البيانات");
if(db.students.some(s=>s.phone===form.phone.trim()))return setMsg("التليفون مسجل قبل كده");
add("students",{name:norm(form.name),phone:form.phone.trim(),age:+form.age||12,address:form.address||"",guardianJob:form.guardianJob||"",juz:+form.juz||0,password:form.password,groupId:+form.groupId||db.groups[0]?.id||0,status:"pending"});
setMsg("وصل طلبك للمشرف")}}>إرسال الطلب</button></div></main>);

if(me){const g=gOf(me.groupId),hw=db.homework.filter(h=>h.studentId===me.id).at(-1),
lg=db.evaluations.filter(e=>e.studentId===me.id).at(-1),
pts=db.answers.filter(a=>a.studentId===me.id).reduce((n,a)=>n+a.points,0);
return(<main style={S.page}>{header}
{tab==="home"&&<>
<div style={{...S.card,textAlign:"center",background:"#0f3d33",color:CREAM}}>
<h2>أهلا ببطل القرآن {me.name}</h2><p>{rank(me)} ۞ {g?.name||""} | معلمك: {title(tOf(g?.teacherId))}</p>
<p>{me.juz}/30 جزء | {pts} نقطة | رحلتك للختمة {Math.round(me.juz/30*100)}٪</p>
<div style={{background:"rgba(255,255,255,.25)",borderRadius:999,height:16,overflow:"hidden"}}><div style={{width:me.juz/30*100+"%",height:"100%",background:GOLD}}/></div>
{db.meetLink&&<a href={db.meetLink} target="_blank" rel="noreferrer"><button style={S.gold}>الحلقة الأونلاين</button></a>}</div>
<div style={S.card}><h3>✧ درجاتي {lg?lg.date:""}</h3>
<p>حفظ {lg?.memorization??"—"}/10 | مراجعة {lg?.review??"—"}/10 | تربوية {lg?.behavior??"—"}/10 | أحكام {lg?.ahkam??"—"}/10</p><p>{lg?.notes}</p></div>
<div style={S.card}><h3>❦ وردي</h3>{hw?<p>حفظ: {hw.memorization} | مراجعة: {hw.review} {hw.notes}</p>:<p>كمل 5 آيات</p>}</div>
<div style={S.card}><h3>✒ السبورة</h3>
{db.board.filter(shown).filter(b=>!b.groupId||b.groupId===me.groupId).map(b=>(<div key={b.id}><p><b>{b.title}</b></p><p>{b.body}</p></div>))}</div>
<div style={S.card}><h3>◎ ريكوردات المعلم</h3>
{db.voiceNotes.filter(shown).filter(v=>v.studentId===me.id||!v.groupId||v.groupId===me.groupId).map(v=>(
<div key={v.id}><p><b>{v.kind}: {v.title}</b></p><audio controls style={{width:"100%"}} src={aLink(v.link)}/></div>))}</div>
<div style={S.card}><h3>؟ المسابقات</h3>
{db.quiz.filter(shown).filter(q=>(!q.scope||q.scope==="عام"||+q.scope===me.groupId)&&!db.answers.some(a=>a.studentId===me.id&&a.questionId===q.id)).map(q=>(
<div key={q.id}><p><b>{q.question}</b> ({q.points} نقطة)</p>
{[q.option1,q.option2,q.option3].map(o=>(<button key={o} style={S.button} onClick={()=>{const ok=o===q.answer;upsert("answers",{studentId:me.id,questionId:q.id},{correct:ok,points:ok?q.points:0});setMsg(ok?"صح ۞":"الإجابة: "+q.answer)}}>{o}</button>))}</div>))}</div>
{visitsCard(me)}{eventsCard(me)}
<div style={S.card}><h3>۩ لوحة التكريم</h3>
{[...approved].sort((a,b)=>b.juz-a.juz).slice(0,10).map((s,i)=>(<p key={s.id}>{i+1}. {s.name}: {s.juz} جزء</p>))}</div>
</>}
{tab==="messages"&&(<div style={S.card}><h2>✉ الرسائل</h2>
{db.messages.filter(m=>m.studentId===me.id||!m.groupId||m.groupId===me.groupId).slice().reverse().map(m=>(
<p key={m.id}><b>{m.sender==="student"?"أنا":"المعلم"}:</b> {m.body}</p>))}
{inp("myMsg","رسالة للمعلم")}
<button style={S.button} onClick={()=>{if(form.myMsg)add("messages",{sender:"student",studentId:me.id,groupId:me.groupId,body:form.myMsg});set("myMsg","")}}>إرسال</button></div>)}
{tab==="mushaf"&&mushaf}{tab==="adhkar"&&adhkar}
{tab==="more"&&(<div style={S.card}><h2>❖ المزيد</h2><button style={S.danger} onClick={()=>setSession(null)}>خروج</button></div>)}
{nav}</main>)}

const tiles=[["dashboard","❖ لوحة التحكم"],["session","◉ الحضور والتسميع"],["studentDb","▣ قاعدة الطلاب"],
...(isAdmin?[["teacherDb","▣ قاعدة المعلمين"]]:[["myProfile","✦ بياناتي"]]),
["visits","◷ الزيارات"],["events","✦ رحلات وحفلات"],["requests","✉ الطلبات"],["students","☰ إدارة الطلاب"],
["certificates","۩ الشهادات"],["homework","❦ الواجب"],["voice","◎ ريكوردات"],["quiz","؟ المسابقات"],
["board","✒ السبورة"],["messages","✉ الرسائل"],["announcements","۩ إعلانات وامتحانات"],
...(isAdmin?[["documents","▣ مستندات"],["manage","⚙ معلمين ومجموعات"],["meet","▣ أونلاين"]]:[])];
const sgId=+form.sessionGroup||vGroups[0]?.id||0,sg=gOf(sgId),sStudents=vStudents.filter(s=>s.groupId===sgId),
sISO=form.sessionDate||iso(today),sDate=new Date(sISO+"T12:00:00"),sText=dText(sDate),
isSessionDay=!!sg&&sg.days.includes(sDate.getDay()),
certS=sOf(+form.certStudent||vStudents[0]?.id||0),certType=form.certType||"شهادة تكريم",
certReason=form.certReason||(certS?`لتميزه في حفظ القرآن الكريم، وقد أتم حفظ ${certS.juz} جزء`:"");
const targetGroup=name=>db.groups.find(g=>g.name===name);

return(<main style={S.page}>{header}
{tab==="home"&&<>
<div style={{...S.card,background:"#0f3d33",border:`1px solid ${GOLD}`}}>
<div style={{display:"flex",alignItems:"center",gap:10,color:CREAM,marginBottom:10}}>
<b>حلقات النور</b><span style={{fontSize:13}}>{isAdmin?"المدير: الكل":`${title(myT)}: مجموعاتك بس`}</span>
<button style={{...S.danger,marginRight:"auto"}} onClick={()=>setSession(null)}>خروج</button></div>
<div className="ms" style={{display:"flex",gap:8,overflowX:"auto",paddingBottom:8}}>
{tiles.map(([k,l])=>(<button key={k} style={menu===k?S.chipOn:S.chip} onClick={()=>{setMenu(k);setForm(f=>({...f,editCol:"",editId:0}))}}>{l}</button>))}</div></div>

{menu==="dashboard"&&(()=>{ 
const series=Array.from({length:14},(_,i)=>{const d=new Date(today.getFullYear(),today.getMonth(),today.getDate()-13+i),t=dText(d);
return{label:`${d.getDate()}/${d.getMonth()+1}`,total:db.attendance.filter(a=>a.date===t).length+db.recitations.filter(r=>r.date===t).length+db.evaluations.filter(e=>e.date===t).length+db.answers.filter(a=>a.date===t).length+db.messages.filter(m=>m.date===t).length}});
const maxY=Math.max(5,...series.map(x=>x.total));
const sRate=approved.length?Math.round(new Set(db.attendance.map(a=>a.studentId)).size/approved.length*100):0;
const tRate=db.teachers.length?Math.round(new Set(db.teacherAttendance.map(a=>a.teacherId)).size/db.teachers.length*100):0;
const gStats=(isAdmin?db.groups:vGroups).map(g=>{const ss=approved.filter(s=>s.groupId===g.id),ids=ss.map(s=>s.id),att=db.attendance.filter(a=>a.groupId===g.id),
present=att.filter(a=>a.status==="حاضر").length,absent=att.filter(a=>a.status==="غائب").length,excused=att.filter(a=>a.status==="معتذر").length,
rec=db.recitations.filter(r=>r.groupId===g.id).length,gr=db.evaluations.filter(e=>ids.includes(e.studentId)),
avg=gr.length?Math.round(gr.reduce((n,e)=>n+e.memorization+e.review,0)/(gr.length*2)*10)/10:0;
return{g,n:ss.length,present,absent,excused,rec,avg,score:present*2+rec*3+Math.round(avg*5)-absent*2,rate:ss.length?Math.min(100,Math.round((present+rec)/(ss.length*6)*100)):0}}).sort((a,b)=>b.score-a.score);
const st=vStudents.map(s=>({s,...reg(s,db),points:db.answers.filter(a=>a.studentId===s.id).reduce((n,a)=>n+a.points,0)}));
const bar=(l,v)=>(<div><div style={{display:"flex",justifyContent:"space-between",fontWeight:"bold"}}><span>{l}</span><span>{v}٪</span></div>
<div style={{background:"#eee5cf",borderRadius:999,height:16,overflow:"hidden"}}><div style={{width:v+"%",height:"100%",background:"linear-gradient(90deg,#17594a,#e8c25e)"}}/></div></div>);
return(<>
<h2>❖ لوحة تحكم {isAdmin?"المدير":"المعلم"} التفاعلية</h2>
<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>
{[[vStudents.length,"الطلاب"],[db.attendance.filter(a=>a.date===todayText&&a.status==="حاضر").length,"حاضرون اليوم"],
[db.recitations.filter(r=>r.date===todayText).length,"تسميعات اليوم"],[Math.round((sRate+tRate)/2)+"٪","نسبة التفاعل"]].map(([v,l])=>(
<div key={l} style={{...S.card,marginBottom:0,textAlign:"center"}}><div style={{fontSize:30,fontWeight:"bold"}}>{v}</div><b>{l}</b></div>))}</div>
<div style={S.card}><h3>◷ مؤشر التفاعل 14 يوم، سيني أيام وصادي حركات</h3>
<svg viewBox="0 0 340 185" style={{width:"100%",background:"#fffdf7",borderRadius:16}}>
<line x1="20" y1="25" x2="20" y2="150" stroke={GOLD} strokeWidth="2"/><line x1="20" y1="150" x2="320" y2="150" stroke={GOLD} strokeWidth="2"/>
<polyline points={series.map((x,i)=>`${20+i*300/13},${150-x.total/maxY*125}`).join(" ")} fill="none" stroke="#17594a" strokeWidth="3"/>
{series.map((x,i)=>(<g key={i}><circle cx={20+i*300/13} cy={150-x.total/maxY*125} r="4" fill={GOLD}/><text x={14+i*300/13} y="168" fontSize="8">{x.label}</text><text x={15+i*300/13} y={140-x.total/maxY*125} fontSize="9" fontWeight="bold">{x.total}</text></g>))}
</svg>{bar("اشتراك الطلاب",sRate)}{bar("اشتراك المعلمين",tRate)}</div>
{gStats[0]&&<div style={{...S.card,textAlign:"center",background:"#fdf6e9"}}><h3>۩ أكتر مجموعة إنجازاً: {gStats[0].g.name}</h3>
<p>{title(tOf(gStats[0].g.teacherId))} | نقاط {gStats[0].score} | تفاعل {gStats[0].rate}٪</p></div>}
<div style={S.card}><h3>☰ المجموعات وتفاعلها</h3>
{gStats.map((x,i)=>(<div key={x.g.id} style={{borderBottom:"1px solid #eee",padding:9}}>
<p><b>{i+1}. {x.g.name}</b> | {title(tOf(x.g.teacherId))} | {x.n} طالب | نقاط {x.score}</p>{bar("التفاعل",x.rate)}
<p style={{fontSize:14}}>حاضر {x.present} | غائب {x.absent} | معتذر {x.excused} | تسميع {x.rec} | متوسط {x.avg}/10</p></div>))}
{pdfBtn("تفاعل المجموعات",["المجموعة","المعلم","الطلاب","التفاعل٪","النقاط","حاضر","غائب","معتذر"],gStats.map(x=>[x.g.name,title(tOf(x.g.teacherId)),x.n,x.rate,x.score,x.present,x.absent,x.excused]))}</div>
<div style={S.card}><h3>✓ الأكثر حضوراً</h3>{[...st].sort((a,b)=>b.present-a.present).slice(0,5).map(x=>(<p key={x.s.id}><b>{x.s.name}</b> | {x.present} مرة</p>))}</div>
<div style={S.card}><h3>! الأكثر غياباً</h3>
{[...st].sort((a,b)=>b.absent-a.absent).filter(x=>x.absent).slice(0,5).map(x=>(<div key={x.s.id}>
<p><b>{x.s.name}</b> | غاب {x.absent}</p>
{waBtn(x.s,"شكوى واتساب",`الطالب ${x.s.name} تغيب ${x.absent} مرة عن مدرسة النور`)}
{waBtn(x.s,"إنذار واتساب",`إنذار من إدارة مدرسة النور: ${x.s.name} غاب ${x.absent} مرة، نرجو الالتزام بالحضور`)}</div>))}</div>
<div style={S.card}><h3>۩ المجتهدون وأصحاب الأعذار</h3>
{[...st].sort((a,b)=>(b.s.juz*3+b.present)-(a.s.juz*3+a.present)).slice(0,5).map(x=>(
<p key={x.s.id}><b>{x.s.name}</b> | {x.s.juz} جزء | حضر {x.present} | معتذر {x.excused} {waBtn(x.s,"تكريم واتساب",`نبارك تميز ${x.s.name} في مدرسة النور ۞`)}</p>))}
{pdfBtn("أفضل الطلاب",["الاسم","المجموعة","الأجزاء","حضور","غياب","أعذار","نقط"],st.map(x=>[x.s.name,gOf(x.s.groupId)?.name,x.s.juz,x.present,x.absent,x.excused,x.points]))}</div>
{visitsCard(null)}{eventsCard(null)}
</>)})()}

{menu==="studentDb"&&(<div><h2>▣ قاعدة بيانات الطلاب</h2>
{pdfBtn("قاعدة الطلاب",["الاسم","العمر","المجموعة","المعلم","الأجزاء","التليفون","السكن","حضور","غياب"],vStudents.map(s=>{const r=reg(s,db);return[s.name,s.age,gOf(s.groupId)?.name,title(tOf(gOf(s.groupId)?.teacherId)),s.juz,s.phone,s.address,r.present,r.absent]}))}
<div style={S.card}><h3>➕ إضافة طالب</h3>{inp("dbName","الاسم")}{inp("dbPhone","التليفون","tel")}
<div style={S.grid2}><div>{inp("dbAge","العمر","number")}</div><div>{inp("dbJuz","الأجزاء","number")}</div></div>
{inp("dbAddress","السكن")}{inp("dbGuardianJob","شغل ولي الأمر")}{gSel("dbGroupId")}{pass("dbPassword","كلمة المرور")}
<button style={{...S.button,width:"100%"}} onClick={()=>addStudent("db")}>إضافة</button></div>
{inp("dbSearch","بحث")}
{vStudents.filter(s=>!form.dbSearch||s.name.includes(form.dbSearch)).map(s=>{const r=reg(s,db),g=gOf(s.groupId);
return(<div key={s.id} style={S.card}><h3>{s.name} <span style={S.badge}>{rank(s)}</span></h3>
<Row l="المجموعة والمعلم" v={`${g?.name||""} | ${title(tOf(g?.teacherId))}`}/>
<Row l="الأيام والميعاد" v={`${g?.days.map(d=>DAYS[d]).join(" و")||""} ${g?.time||""}`}/>
<Row l="العمر والأجزاء" v={`${s.age} سنة | ${s.juz} جزء`}/>
<Row l="التليفون والسكن" v={`${s.phone} | ${s.address||""}`}/>
<Row l="حضور وغياب وأعذار" v={`${r.present} | ${r.absent} | ${r.excused}`}/>
<button style={S.gold} onClick={()=>set("editStudent",form.editStudent===s.id?0:s.id)}>قسم التعديل</button>
<button style={S.danger} onClick={()=>confirm(`حذف ${s.name}؟`)&&del("students",s.id)}>حذف</button>
{waBtn(s,"واتساب ولي الأمر",`السلام عليكم بخصوص الطالب ${s.name}`)}
{form.editStudent===s.id&&<div style={{background:"#fffaf0",border:"1px solid #c9b98a",borderRadius:16,padding:13,marginTop:10}}>
<h4>تعديل بيانات {s.name}، من غير إضافة طالب جديد</h4>
<input style={S.input} placeholder="الاسم" value={form[`eName_${s.id}`]??s.name} onChange={e=>set(`eName_${s.id}`,e.target.value)}/>
<input style={S.input} placeholder="رقم ولي الأمر" value={form[`ePhone_${s.id}`]??s.phone} onChange={e=>set(`ePhone_${s.id}`,e.target.value)}/>
<div style={S.grid2}>
<input style={S.input} type="number" placeholder="العمر" value={form[`eAge_${s.id}`]??s.age} onChange={e=>set(`eAge_${s.id}`,e.target.value)}/>
<input style={S.input} type="number" placeholder="الأجزاء" value={form[`eJuz_${s.id}`]??s.juz} onChange={e=>set(`eJuz_${s.id}`,e.target.value)}/></div>
<input style={S.input} placeholder="السكن" value={form[`eAddress_${s.id}`]??s.address??""} onChange={e=>set(`eAddress_${s.id}`,e.target.value)}/>
<input style={S.input} placeholder="شغل ولي الأمر" value={form[`eJob_${s.id}`]??s.guardianJob??""} onChange={e=>set(`eJob_${s.id}`,e.target.value)}/>
<div style={{position:"relative"}}>
<input style={{...S.input,paddingLeft:92}} type={showPass[`ePass_${s.id}`]?"text":"password"} placeholder="كلمة المرور"
value={form[`ePass_${s.id}`]??s.password} onChange={e=>set(`ePass_${s.id}`,e.target.value)}/>
<button type="button" onClick={()=>setShowPass(v=>({...v,[`ePass_${s.id}`]:!v[`ePass_${s.id}`]}))}
style={{position:"absolute",left:7,top:9,height:40,padding:"0 12px",borderRadius:999,border:"1px solid #c9b98a",background:CREAM,cursor:"pointer",fontWeight:"bold"}}>
{showPass[`ePass_${s.id}`]?"🙈 إخفاء":"👁️ إظهار"}</button></div>
<select style={S.input} value={form[`eGroup_${s.id}`]??s.groupId} onChange={e=>set(`eGroup_${s.id}`,+e.target.value)}>
{vGroups.map(x=>(<option key={x.id} value={x.id}>{x.name}</option>))}</select>
<button style={{...S.button,width:"100%"}} onClick={()=>{
upd("students",s.id,{name:form[`eName_${s.id}`]??s.name,phone:form[`ePhone_${s.id}`]??s.phone,age:+form[`eAge_${s.id}`]||s.age,juz:Math.min(30,+form[`eJuz_${s.id}`]||s.juz),address:form[`eAddress_${s.id}`]??s.address,guardianJob:form[`eJob_${s.id}`]??s.guardianJob,password:form[`ePass_${s.id}`]??s.password,groupId:+form[`eGroup_${s.id}`]||s.groupId});
set("editStudent",0);setMsg(`اتعدلت بيانات ${s.name} بس ۞`)}}>حفظ التعديل بس</button></div>}
</div>)})}</div>)}

{isAdmin&&menu==="teacherDb"&&(<div><h2>▣ قاعدة بيانات المعلمين، للمدير بس</h2>
{pdfBtn("قاعدة المعلمين",["الاسم","التليفون","السكن","المؤهل","الإجازة","المجموعات"],db.teachers.map(t=>[title(t),t.phone,t.residence,t.qualification,t.certified,db.groups.filter(g=>g.teacherId===t.id).map(g=>g.name).join("، ")]))}
<div style={S.card}><h3>➕ إضافة معلم</h3>{inp("tName","الاسم")}{inp("tPhone","التليفون","tel")}
{sel("tGender",["ذكر","أنثى"])}{pass("tPassword","كلمة السر")}
<button style={{...S.button,width:"100%"}} onClick={()=>{if(!form.tName)return setMsg("اكتب الاسم");
add("teachers",{name:norm(form.tName),phone:form.tPhone||"",password:form.tPassword||"1234",gender:form.tGender||"ذكر",certified:"غير مجاز",residence:"",qualification:"",otherJob:"",nationalId:"",ijaza:""});setMsg("اتضاف المعلم ۞")}}>إضافة</button></div>
{db.teachers.map(t=>{const r=db.teacherAttendance.filter(a=>a.teacherId===t.id);
return(<div key={t.id} style={S.card}><h3>{title(t)} <span style={S.badge}>{t.certified||"غير مجاز"}</span></h3>
<Row l="التليفون والسكن" v={`${t.phone} | ${t.residence||""}`}/>
<Row l="المؤهل والإجازة" v={`${t.qualification||""} | ${t.ijaza||t.certified||""}`}/>
<Row l="المجموعات" v={db.groups.filter(g=>g.teacherId===t.id).map(g=>g.name).join("، ")}/>
<Row l="حضور وغياب وإجازة" v={`${r.filter(a=>a.status==="حاضر").length} | ${r.filter(a=>a.status==="غائب").length} | ${r.filter(a=>a.status==="إجازة").length}`}/>
{["حاضر","غائب","إجازة"].map(st=>(<button key={st} style={st==="حاضر"?S.button:st==="غائب"?S.danger:S.gold}
onClick={()=>{upsert("teacherAttendance",{teacherId:t.id,date:todayText},{status:st,arrivalTime:st==="حاضر"?nowT():""});setMsg(`${title(t)}: ${st} مرة واحدة`)}}>{st}</button>))}
<button style={S.gold} onClick={()=>upsert("teacherAttendance",{teacherId:t.id,date:todayText},{status:"حاضر",departureTime:nowT()})}>انصراف</button>
<button style={S.gold} onClick={()=>set("editTeacher",form.editTeacher===t.id?0:t.id)}>قسم التعديل</button>
<button style={S.danger} onClick={()=>confirm(`حذف ${title(t)}؟`)&&del("teachers",t.id)}>حذف المعلم</button>
{form.editTeacher===t.id&&<div style={{background:"#fffaf0",border:"1px solid #c9b98a",borderRadius:16,padding:13,marginTop:10}}>
<h4>تعديل بيانات {title(t)}، من غير إضافة معلم جديد</h4>
<input style={S.input} placeholder="الاسم" value={form[`etName_${t.id}`]??t.name} onChange={e=>set(`etName_${t.id}`,e.target.value)}/>
<input style={S.input} placeholder="التليفون" value={form[`etPhone_${t.id}`]??t.phone} onChange={e=>set(`etPhone_${t.id}`,e.target.value)}/>
<div style={{position:"relative"}}>
<input style={{...S.input,paddingLeft:92}} type={showPass[`etPass_${t.id}`]?"text":"password"} placeholder="كلمة السر"
value={form[`etPass_${t.id}`]??t.password} onChange={e=>set(`etPass_${t.id}`,e.target.value)}/>
<button type="button" onClick={()=>setShowPass(v=>({...v,[`etPass_${t.id}`]:!v[`etPass_${t.id}`]}))}
style={{position:"absolute",left:7,top:9,height:40,padding:"0 12px",borderRadius:999,border:"1px solid #c9b98a",background:CREAM,cursor:"pointer",fontWeight:"bold"}}>
{showPass[`etPass_${t.id}`]?"🙈 إخفاء":"👁️ إظهار"}</button></div>
<select style={S.input} value={form[`etGender_${t.id}`]??t.gender??"ذكر"} onChange={e=>set(`etGender_${t.id}`,e.target.value)}><option>ذكر</option><option>أنثى</option></select>
<input style={S.input} placeholder="السكن" value={form[`etRes_${t.id}`]??t.residence??""} onChange={e=>set(`etRes_${t.id}`,e.target.value)}/>
<input style={S.input} placeholder="المؤهل" value={form[`etQual_${t.id}`]??t.qualification??""} onChange={e=>set(`etQual_${t.id}`,e.target.value)}/>
<input style={S.input} placeholder="شغلانة تانية" value={form[`etJob_${t.id}`]??t.otherJob??""} onChange={e=>set(`etJob_${t.id}`,e.target.value)}/>
<input style={S.input} placeholder="الرقم القومي" value={form[`etId_${t.id}`]??t.nationalId??""} onChange={e=>set(`etId_${t.id}`,e.target.value)}/>
<select style={S.input} value={form[`etCert_${t.id}`]??t.certified??"غير مجاز"} onChange={e=>set(`etCert_${t.id}`,e.target.value)}><option>مجاز</option><option>غير مجاز</option></select>
<input style={S.input} placeholder="بيانات الإجازة" value={form[`etIjaza_${t.id}`]??t.ijaza??""} onChange={e=>set(`etIjaza_${t.id}`,e.target.value)}/>
<button style={{...S.button,width:"100%"}} onClick={()=>{
upd("teachers",t.id,{name:form[`etName_${t.id}`]??t.name,phone:form[`etPhone_${t.id}`]??t.phone,password:form[`etPass_${t.id}`]??t.password,gender:form[`etGender_${t.id}`]??t.gender,residence:form[`etRes_${t.id}`]??t.residence,qualification:form[`etQual_${t.id}`]??t.qualification,otherJob:form[`etJob_${t.id}`]??t.otherJob,nationalId:form[`etId_${t.id}`]??t.nationalId,certified:form[`etCert_${t.id}`]??t.certified,ijaza:form[`etIjaza_${t.id}`]??t.ijaza});
set("editTeacher",0);setMsg(`اتعدلت بيانات ${title(t)} بس ۞`)}}>حفظ التعديل بس</button></div>}
</div>)})}</div>)}

{!isAdmin&&myT&&menu==="myProfile"&&(<div style={S.card}><h3>✦ بياناتي: {title(myT)}</h3>
<p>{myT.phone} | {vGroups.map(g=>g.name).join("، ")}</p>
<button style={S.button} onClick={()=>upsert("teacherAttendance",{teacherId:myT.id,date:todayText},{status:"حاضر",arrivalTime:nowT()})}>تسجيل حضور</button>
<button style={S.gold} onClick={()=>upsert("teacherAttendance",{teacherId:myT.id,date:todayText},{status:"حاضر",departureTime:nowT()})}>تسجيل انصراف</button></div>)}

{menu==="visits"&&<Crud col="visits" head="◷ مواعيد الزيارات" can={isAdmin}
fields={[["title","العنوان"],["organizer","الجهة","text",["مدرسة النور","رعاية الحفظة","جهة أخرى"]],["visitor","الزائر"],["visitDate","التاريخ"],["visitTime","الساعة"],["place","المكان"],["purpose","الهدف"],["target","لمين","text",["الكل","المعلمين",...db.groups.map(g=>g.name)]]]}
extra={row=>({groupId:targetGroup(row.target)?.id||0,target:targetGroup(row.target)?"مجموعة":row.target})}/>}
{menu==="events"&&<Crud col="events" head="✦ الرحلات والحفلات" can={canEv}
fields={[["type","النوع","text",["رحلة","حفلة"]],["title","الاسم"],["organizer","الجهة","text",["مدرسة النور","رعاية الحفظة","جهة أخرى"]],["eventDate","التاريخ"],["eventTime","الساعة"],["place","المكان"],["fee","الاشتراك"],["seats","الأماكن","number"],["notes","ملاحظات"],["target","لمين","text",["الكل",...db.groups.map(g=>g.name)]]]}
extra={row=>({groupId:targetGroup(row.target)?.id||0,target:targetGroup(row.target)?"مجموعة":"الكل"})}/>}

{menu==="session"&&(<div style={S.card}><h3>◉ الحضور والتسميع، مرة واحدة في اليوم</h3>
{gSel("sessionGroup")}<input style={S.input} type="date" value={sISO} onChange={e=>set("sessionDate",e.target.value)}/>
<p style={{textAlign:"center",fontWeight:"bold"}}>{sText} {sg?sg.name:""}</p>
{sg&&!isSessionDay&&<div style={{background:"#f9e8e8",border:"1px solid #a63d40",borderRadius:14,padding:12,textAlign:"center",fontWeight:"bold"}}>
اليوم ده مش يوم حلقة {sg.name}، أيامها {sg.days.map(d=>DAYS[d]).join(" و")}، ومش هيتسجل حضور ولا انصراف ولا درجات</div>}
{sg&&isSessionDay&&<div style={{background:"#e6f0ea",borderRadius:14,padding:10,textAlign:"center"}}>يوم حلقة {sg.name} {sg.time||""}، كل طالب مرة واحدة وأي دوسة تانية تعديل</div>}
{sg&&<div><label><input type="checkbox" checked={sg.hasAhkam!==false} onChange={e=>upd("groups",sg.id,{hasAhkam:e.target.checked})}/> أحكام</label>
<label style={{margin:8}}><input type="checkbox" checked={sg.hasTarbawi!==false} onChange={e=>upd("groups",sg.id,{hasTarbawi:e.target.checked})}/> تربوي</label></div>}
{sStudents.map(s=>{const a=db.attendance.find(x=>x.studentId===s.id&&x.date===sText),
dep=db.departures.find(x=>x.studentId===s.id&&x.date===sText),
gr=db.evaluations.find(x=>x.studentId===s.id&&x.date===sText);
return(<div key={s.id} style={{border:"1px solid #e3ddcf",borderRadius:16,padding:13,marginTop:12}}>
<b>{s.name}</b> <span style={{fontSize:13}}>{rank(s)} | {s.juz} جزء</span>
{a&&<span style={S.badge}>{a.status}</span>}{dep&&<span style={S.badge}>انصرف {dep.time}</span>}
{gr&&<span style={S.badge}>حفظ {gr.memorization}/10 مراجعة {gr.review}/10</span>}
<div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:7,margin:"9px 0"}}>
{["حاضر","غائب","معتذر"].map(st=>(<button key={st} disabled={!isSessionDay} style={{...(st==="حاضر"?S.button:st==="غائب"?S.danger:S.gold),margin:0,opacity:isSessionDay?1:.45}}
onClick={()=>{upsert("attendance",{studentId:s.id,date:sText},{groupId:sgId,status:st,time:nowT()});
setMsg(`${s.name}: ${st}، سجل واحد بس ولو دوست تاني هيتعدل`)}}>{st}</button>))}
<button disabled={!isSessionDay} style={{...S.gold,margin:0,opacity:isSessionDay?1:.45}}
onClick={()=>{upsert("departures",{studentId:s.id,date:sText},{groupId:sgId,time:nowT()});
setMsg(`انصراف ${s.name} مرة واحدة`)}}>انصراف</button></div>
<div style={S.grid2}>
<select style={S.input} value={form[`surah_${s.id}`]||SURAHS[0]} onChange={e=>set(`surah_${s.id}`,e.target.value)}>{SURAHS.map(x=><option key={x}>{x}</option>)}</select>
<select style={S.input} value={form[`grade_${s.id}`]||"ممتاز"} onChange={e=>set(`grade_${s.id}`,e.target.value)}>{["يحتاج إعادة","جيد","جيد جدا","ممتاز"].map(x=><option key={x}>{x}</option>)}</select>
<input style={S.input} placeholder="حفظ /10" type="number" onChange={e=>set(`mem_${s.id}`,e.target.value)}/>
<input style={S.input} placeholder="مراجعة /10" type="number" onChange={e=>set(`rev_${s.id}`,e.target.value)}/>
<input style={S.input} placeholder="تربوية /10" type="number" onChange={e=>set(`beh_${s.id}`,e.target.value)}/>
<input style={S.input} placeholder="أحكام /10" type="number" onChange={e=>set(`ahk_${s.id}`,e.target.value)}/></div>
<input style={S.input} placeholder="ملاحظة" onChange={e=>set(`note_${s.id}`,e.target.value)}/>
<button disabled={!isSessionDay} style={{...S.button,width:"100%",opacity:isSessionDay?1:.45}} onClick={()=>{
upsert("recitations",{studentId:s.id,date:sText},{groupId:sgId,surah:form[`surah_${s.id}`]||SURAHS[0],grade:form[`grade_${s.id}`]||"ممتاز"});
upsert("evaluations",{studentId:s.id,date:sText},{memorization:Math.min(10,+form[`mem_${s.id}`]||0),review:Math.min(10,+form[`rev_${s.id}`]||0),behavior:Math.min(10,form[`beh_${s.id}`]===undefined?10:+form[`beh_${s.id}`]),ahkam:Math.min(10,+form[`ahk_${s.id}`]||0),notes:form[`note_${s.id}`]||""});
setMsg(`اتسجل ${s.name} مرة واحدة، والتعديل على نفس اليوم`)}}>حفظ التسميع والدرجات مرة واحدة</button></div>)})}</div>)}

{menu==="requests"&&(<div style={S.card}><h3>✉ الطلبات</h3>
{(isAdmin?pending:pending.filter(s=>vGroups.some(g=>g.id===s.groupId))).map(s=>(
<div key={s.id}><p><b>{s.name}</b> | {s.phone} | {s.age} سنة</p>{gSel(`req_${s.id}`)}
<button style={S.button} onClick={()=>upd("students",s.id,{status:"approved",groupId:+form[`req_${s.id}`]||s.groupId})}>قبول</button>
<button style={S.danger} onClick={()=>upd("students",s.id,{status:"rejected"})}>رفض</button></div>))}
{!pending.length&&<p>مفيش طلبات ۞</p>}</div>)}

{menu==="students"&&(<div style={S.card}><h3>☰ إدارة الطلاب</h3>
{inp("newName","الاسم")}{inp("newPhone","التليفون","tel")}
<div style={S.grid2}><div>{inp("newAge","العمر","number")}</div><div>{inp("newJuz","الأجزاء","number")}</div></div>
{inp("newAddress","السكن")}{inp("newGuardianJob","شغل ولي الأمر")}{gSel("newGroupId")}{pass("newPassword","كلمة المرور")}
<button style={{...S.button,width:"100%"}} onClick={()=>addStudent("new")}>إضافة طالب</button>
{(isAdmin?db.students:vStudents).map(s=>(<div key={s.id} style={{borderBottom:"1px solid #eee",padding:9}}>
<p><b>{s.name}</b> | {s.phone} | {gOf(s.groupId)?.name} | {s.juz} جزء | {s.status}</p>
<button style={S.button} onClick={()=>upd("students",s.id,{juz:Math.min(30,s.juz+1)})}>جزء حفظ</button>
<button style={S.gold} onClick={()=>setMenu("studentDb")}>قسم التعديل في قاعدة الطلاب</button>
<button style={S.danger} onClick={()=>confirm(`حذف ${s.name}؟`)&&del("students",s.id)}>حذف</button></div>))}</div>)}

{menu==="certificates"&&(<div style={S.card}><h3>۩ الشهادات</h3>
{sSel("certStudent")}{sel("certType",["شهادة تكريم","شهادة تقدير","شهادة تفوق","شهادة ختم القرآن","شهادة انتظام"])}
{inp("certReason","سبب التكريم")}
{certS&&<><div style={{border:"4px double #b8860b",borderRadius:18,padding:18,textAlign:"center",background:"#fdf6e9"}}>
<h3>مدرسة النور بالجارحي</h3><h2>{certType}</h2><p style={{fontSize:26,fontWeight:"bold",color:GOLD}}>{certS.name}</p><p>{certReason}</p></div>
<button style={S.button} onClick={()=>save("certificates",{studentId:certS.id,type:certType,reason:certReason,groupId:certS.groupId},"اتسجلت الشهادة ۩")}>حفظ الشهادة</button>
<button style={S.gold} onClick={()=>printCert(certS,certType,certReason)}>طباعة PDF</button></>}
{db.certificates.filter(c=>isAdmin||vStudents.some(s=>s.id===c.studentId)).map(c=>(
<div key={c.id}><p><b>{c.type}</b> | {sOf(c.studentId)?.name} | {c.date}</p>
<button style={S.danger} onClick={()=>del("certificates",c.id)}>حذف</button>
<button style={S.button} onClick={()=>sOf(c.studentId)&&printCert(sOf(c.studentId),c.type,c.reason)}>PDF</button></div>))}</div>)}

{menu==="homework"&&(<div style={S.card}><h3>❦ الواجب</h3>{sSel()}
{inp("hwMem","الحفظ الجديد")}{inp("hwRev","المراجعة")}{inp("hwNotes","ملاحظة")}
<button style={{...S.button,width:"100%"}} onClick={()=>add("homework",{studentId:+form.targetStudent||vStudents[0]?.id,memorization:form.hwMem||"",review:form.hwRev||"",notes:form.hwNotes||""})}>تنزيل الواجب</button></div>)}

{menu==="voice"&&<Crud col="voiceNotes" head="◎ ريكوردات بمدة ظهور"
fields={[["kind","النوع","text",["قراءة الجديد","تصحيح أخطاء","مراجعة","موعظة"]],["title","العنوان"],["link","لينك Google Drive"],["target","لمين","text",["الكل",...vGroups.map(g=>g.name)]]]}
extra={row=>({groupId:targetGroup(row.target)?.id||0,studentId:0})}/>}
{menu==="quiz"&&<Crud col="quiz" head="؟ المسابقات، العامة للمدير والخاصة لمعلم المجموعة" can={canQuiz}
fields={[["scope","النوع","text",[...(isAdmin?["عام"]:[]),...vGroups.map(g=>String(g.id))]],["question","السؤال"],["option1","اختيار 1"],["option2","اختيار 2"],["option3","اختيار 3"],["answer","الإجابة الصح"],["points","النقط","number"]]}/>}
{menu==="board"&&<Crud col="board" head="✒ السبورة بمدة ظهور"
fields={[["title","عنوان الدرس"],["body","الشرح"],["link","لينك"],["target","لمين","text",["الكل",...vGroups.map(g=>g.name)]]]}
extra={row=>({groupId:targetGroup(row.target)?.id||0})}/>}
{menu==="announcements"&&<Crud col="announcements" head="۩ إعلانات وامتحانات" can={canAnn}
fields={[["kind","النوع","text",["إعلان","امتحان حفظ","امتحان مراجعة","امتحان أحكام"]],["title","العنوان"],["body","التفاصيل"],["examDate","الموعد"],["target","لمين","text",["الكل","المعلمين",...vGroups.map(g=>g.name)]]]}
extra={row=>({groupId:targetGroup(row.target)?.id||0,target:targetGroup(row.target)?"مجموعة":row.target})}/>}

{menu==="messages"&&(<div style={S.card}><h3>✉ الرسائل</h3>{sSel()}{inp("tMsg","رسالة للطالب")}
<button style={S.button} onClick={()=>{if(form.tMsg)add("messages",{sender:"teacher",studentId:+form.targetStudent||vStudents[0]?.id,groupId:sOf(+form.targetStudent)?.groupId||0,body:form.tMsg});set("tMsg","")}}>إرسال</button>
{db.messages.slice().reverse().map(m=>(<p key={m.id}><b>{m.sender==="student"?sOf(m.studentId)?.name:"المعلم"}:</b> {m.body}
<button style={S.danger} onClick={()=>del("messages",m.id)}>حذف</button></p>))}</div>)}

{isAdmin&&menu==="documents"&&(<div style={S.card}><h3>▣ مستندات</h3>
{inp("docTitle","العنوان")}{sel("docKind",["أحكام","تربوي"])}
<input style={S.input} type="file" onChange={e=>{const f=e.target.files?.[0];if(!f)return;
if(f.size>3*1024*1024)return setMsg("الملف كبير");
const r=new FileReader();r.onload=()=>add("documents",{title:form.docTitle||f.name,kind:form.docKind||"أحكام",fileName:f.name,dataUrl:r.result});r.readAsDataURL(f)}}/>
{db.documents.map(d=>(<p key={d.id}><b>{d.kind}: {d.title}</b> <a href={d.dataUrl} download={d.fileName}>تنزيل</a>
<button style={S.danger} onClick={()=>del("documents",d.id)}>حذف</button></p>))}</div>)}

{isAdmin&&menu==="manage"&&(<>
<div style={S.card}><h3>⚙ سماح المعلمين</h3>
{[["events","الرحلات والحفلات"],["announcements","الإعلانات والامتحانات"],["quiz","المسابقات"]].map(([k,l])=>(
<label key={k} style={{display:"block",padding:8,fontWeight:"bold"}}>
<input type="checkbox" checked={db.permissions?.[k]!==false}
onChange={e=>setDb(d=>({...d,permissions:{...d.permissions,[k]:e.target.checked}}))}/> {l}</label>))}</div>
<div style={S.card}><h3>☰ المجموعات</h3>{inp("groupName","اسم المجموعة")}
<select style={S.input} value={form.groupTeacher||db.teachers[0]?.id||""} onChange={e=>set("groupTeacher",+e.target.value)}>
{db.teachers.map(t=>(<option key={t.id} value={t.id}>{title(t)}</option>))}</select>
{inp("groupTime","الميعاد")}
<div>{DAYS.map((d,i)=>(<label key={d} style={{margin:6,display:"inline-block"}}>
<input type="checkbox" checked={(form.groupDays||[]).includes(i)}
onChange={e=>set("groupDays",e.target.checked?[...(form.groupDays||[]),i]:(form.groupDays||[]).filter(x=>x!==i))}/> {d}</label>))}</div>
<button style={{...S.gold,width:"100%"}} onClick={()=>{
if(!form.groupName||!(form.groupDays||[]).length)return setMsg("اكتب الاسم واختر الأيام");
save("groups",{name:form.groupName,teacherId:+form.groupTeacher||db.teachers[0]?.id||0,time:form.groupTime||"",days:form.groupDays,hasAhkam:true,hasTarbawi:true},"اتضافت المجموعة ۞")}}>حفظ المجموعة</button>
{db.groups.map(g=>(<p key={g.id}><b>{g.name}</b> | {title(tOf(g.teacherId))} | {g.days.map(d=>DAYS[d]).join(" و")} {g.time}
<button style={S.danger} onClick={()=>confirm(`حذف ${g.name}؟`)&&del("groups",g.id)}>حذف</button></p>))}</div></>)}

{isAdmin&&menu==="meet"&&(<div style={S.card}><h3>▣ أونلاين وكلمة سر المدير</h3>
{inp("meetInput","لينك الحلقة الأونلاين")}
<button style={S.button} onClick={()=>{setDb(d=>({...d,meetLink:form.meetInput||""}));setMsg("اتحفظ اللينك ۞")}}>حفظ اللينك</button>
{pass("newAdminPass","كلمة سر مدير جديدة")}
<button style={S.gold} onClick={()=>{if((form.newAdminPass||"").length<4)return setMsg("4 حروف على الأقل");
setDb(d=>({...d,adminPassword:form.newAdminPass}));setMsg("اتغيرت كلمة السر ۞")}}>تغيير كلمة السر</button></div>)}
</>}

{tab==="messages"&&<div style={S.card}><h2>✉ الرسائل</h2>
{db.messages.slice().reverse().map(m=>(<p key={m.id}><b>{m.sender==="student"?sOf(m.studentId)?.name:"المعلم"}:</b> {m.body}</p>))}</div>}
{tab==="mushaf"&&mushaf}{tab==="adhkar"&&adhkar}
{tab==="more"&&<div style={S.card}><h2>❖ المزيد</h2><button style={S.danger} onClick={()=>setSession(null)}>خروج</button></div>}
{nav}</main>);
}
