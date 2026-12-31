"use client";
import { useEffect, useState } from "react";
// مدرسة النور لتحفيظ القرآن الكريم بالجارحي
// جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم
const ADMIN_PASSWORD="98765";
const DAY_NAMES=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
const MONTH_NAMES=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
const SURAHS="الفاتحة البقرة آل-عمران النساء المائدة الأنعام الأعراف الأنفال التوبة يونس هود يوسف الرعد إبراهيم الحجر النحل الإسراء الكهف مريم طه الأنبياء الحج المؤمنون النور الفرقان الشعراء النمل القصص العنكبوت الروم لقمان السجدة الأحزاب سبأ فاطر يس الصافات ص الزمر غافر فصلت الشورى الزخرف الدخان الجاثية الأحقاف محمد الفتح الحجرات ق الذاريات الطور النجم القمر الرحمن الواقعة الحديد المجادلة الحشر الممتحنة الصف الجمعة المنافقون التغابن الطلاق التحريم الملك القلم الحاقة المعارج نوح الجن المزمل المدثر القيامة الإنسان المرسلات النبأ النازعات عبس التكوير الانفطار المطففين الانشقاق البروج الطارق الأعلى الغاشية الفجر البلد الشمس الليل الضحى الشرح التين العلق القدر البينة الزلزلة العاديات القارعة التكاثر العصر الهمزة الفيل قريش الماعون الكوثر الكافرون النصر المسد الإخلاص الفلق الناس".split(" ").map(s=>s.replace("-"," "));
const RECITERS={"محمود خليل الحصري":"https://server13.mp3quran.net/husr/","محمد صديق المنشاوي":"https://server10.mp3quran.net/minsh/","عبد الباسط عبد الصمد":"https://server7.mp3quran.net/basit/","مصطفى إسماعيل":"https://server8.mp3quran.net/mustafa/","محمود علي البنا":"https://server8.mp3quran.net/banna/","عبد الرحمن السديس":"https://server11.mp3quran.net/sds/","ماهر المعيقلي":"https://server12.mp3quran.net/maher/","سعد الغامدي":"https://server7.mp3quran.net/s_gmd/","مشاري راشد العفاسي":"https://server8.mp3quran.net/afs/"};
const MOTIVATION=["قال ﷺ: «خيركم من تعلم القرآن وعلمه» رواه البخاري ۞","قال ﷺ: «الماهر بالقرآن مع السفرة الكرام البررة» متفق عليه ۞","قال ﷺ: «اقرؤوا القرآن فإنه يأتي يوم القيامة شفيعا لأصحابه» رواه مسلم ۞","﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾ [المزمل: 4] ۞","﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾ [طه: 114] ۞"];
const ADHKAR=[["سبحان الله",33],["الحمد لله",33],["الله أكبر",33],["لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير",10],["أستغفر الله العظيم وأتوب إليه",100],["اللهم صل وسلم على نبينا محمد",10]];
const EMPTY_DB={teachers:[],groups:[],students:[],attendance:[],departures:[],teacherAttendance:[],recitations:[],evaluations:[],homework:[],messages:[],board:[],quiz:[],answers:[],voiceNotes:[],announcements:[],documents:[],visits:[],events:[],eventSignups:[],certificates:[],adminPassword:"",meetLink:"",permissions:{events:true,announcements:true,quiz:true}};
const today=new Date(),isoOf=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`,todayISO=isoOf(today);
const dateTextOf=d=>`${DAY_NAMES[d.getDay()]} ${d.getDate()} ${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`,todayText=dateTextOf(today),quote=MOTIVATION[today.getDate()%MOTIVATION.length];
const nowTime=()=>new Date().toLocaleTimeString("ar-EG",{hour:"numeric",minute:"2-digit"});
const wa=(p,t)=>{let d=String(p||"").replace(/\D/g,"");if(d.startsWith("0"))d="20"+d.slice(1);return `https://wa.me/${d}?text=${encodeURIComponent(t)}`;};
const audioLink=u=>{const m=String(u||"").match(/\/d\/([\w-]+)/);return m?`https://drive.google.com/uc?export=download&id=${m[1]}`:u;};
const norm=n=>String(n||"").trim().replace(/\s+/g," "),maskId=id=>id?`••••••••••${String(id).slice(-4)}`:"مش متسجل";
const titleOf=t=>!t?"":(t.gender==="أنثى"?"فضيلة الشيخة ":"فضيلة الشيخ ")+t.name;
const stillShown=x=>!x.expiresAt||x.expiresAt>=todayISO;
const rankOf=s=>s.juz>=30?"۞ خاتم القرآن":s.juz>=25?"❖ حافظ متقن":s.juz>=20?"✦ نجم الحلقة":s.juz>=15?"✧ رفيق حفظ":s.juz>=10?"❀ طالب متميز":s.juz>=5?"❁ طالب مجتهد":s.juz>=1?"✿ بطل صاعد":"❧ بطل صغير";
const regOf=(s,db)=>{const r=db.attendance.filter(a=>a.studentId===s.id),p=r.filter(a=>a.status==="حاضر").length,a=r.filter(x=>x.status==="غائب").length,rate=r.length?Math.round(p/r.length*100):null;return{present:p,absent:a,rate,regular:rate===null||rate>=80};};
function printPdf(title,headers,rows){const w=window.open("","_blank");if(!w)return alert("اسمح بفتح النوافذ عشان تطبع");
w.document.write(`<html dir="rtl"><head><title>${title}</title><style>@page{size:A4;margin:12mm}body{font-family:Georgia,serif;color:#0f3d33}.head{display:flex;align-items:center;gap:14px;border-bottom:3px double #b8860b;padding-bottom:10px}.head img{width:64px;height:64px;border-radius:50%;border:2px solid #b8860b;object-fit:cover}h1{font-size:23px;margin:4px 0}h2{text-align:center;color:#17594a}table{width:100%;border-collapse:collapse;margin-top:12px}th{background:#0f3d33;color:#f6e7bd;padding:9px;border:1px solid #b8860b}td{padding:8px;border:1px solid #c9b98a;text-align:center}tr:nth-child(even) td{background:#fdf6e9}.foot{text-align:center;margin-top:16px;color:#5b6b62}</style></head><body><div class="head"><img src="${location.origin}/12345.PNG"><img src="${location.origin}/26765.PNG"><div><h1>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</h1><div>بالتعاون مع جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم</div><div>${todayText}</div></div></div><h2>۞ ${title} ۞</h2><table><tr>${headers.map(h=>`<th>${h}</th>`).join("")}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c??"—"}</td>`).join("")}</tr>`).join("")}</table><p class="foot">۞ خيركم من تعلم القرآن وعلمه ۞</p><script>window.onload=()=>setTimeout(()=>window.print(),400)<\/script></body></html>`);w.document.close();}
const C={gold:"#b8860b",cream:"#fdf6e9",ink:"#1e2b26",green:"#0f3d33"};
const btn=(bg,color,border,shadow)=>({background:bg,color,border:`1px solid ${border}`,borderRadius:"4px 16px 4px 16px",padding:"9px 16px",fontSize:15,fontWeight:"bold",cursor:"pointer",margin:3,boxShadow:`0 4px 0 ${shadow}`,fontFamily:"inherit"});
const S={page:{direction:"rtl",fontFamily:"Georgia,'Traditional Arabic',serif",fontSize:16,lineHeight:1.65,color:C.ink,minHeight:"100vh",padding:"12px 12px 92px",background:"linear-gradient(180deg,#f8f4ea,#eef4ee)",maxWidth:760,margin:"0 auto"},
hero:{background:"linear-gradient(160deg,#0f3d33,#1a6350 65%,#0f3d33)",color:"#fdf6e9",padding:"14px 16px 18px",borderRadius:"64px 64px 24px 24px",textAlign:"center",marginBottom:12,border:`2px solid ${C.gold}`,boxShadow:"0 12px 26px rgba(15,61,51,.28)"},
card:{background:"#fff",border:"1px solid #e6dfcd",borderRadius:20,padding:16,marginBottom:12,boxShadow:"0 6px 18px rgba(15,61,51,.08)"},
input:{width:"100%",padding:"11px 14px",margin:"5px 0 10px",borderRadius:"4px 16px 4px 16px",border:"1px solid #c9b98a",fontSize:16,boxSizing:"border-box",background:"#fffaf0",fontFamily:"inherit"},
button:btn("linear-gradient(180deg,#1a6350,#0f3d33)","#f6e7bd","#b8860b","#08251f"),
gold:{...btn("linear-gradient(180deg,#e8c25e,#b8860b)","#0f3d33","#7c5a06","#7c5a06"),borderRadius:"16px 4px 16px 4px"},
danger:btn("linear-gradient(180deg,#a63d40,#7f1d1d)","#fdf6e9","#5f1212","#450a0a"),
nav:{position:"fixed",bottom:0,right:0,left:0,background:"linear-gradient(180deg,#1a6350,#0f3d33)",display:"flex",justifyContent:"space-around",padding:"8px 4px",zIndex:20,borderTop:`3px solid ${C.gold}`},
navBtn:{background:"transparent",color:"#fdf6e9",border:0,fontSize:14,fontWeight:"bold",cursor:"pointer",padding:"7px 8px",borderRadius:12,fontFamily:"inherit"},
navOn:{background:"linear-gradient(180deg,#e8c25e,#b8860b)",color:"#0f3d33",border:0,fontSize:14,fontWeight:"bold",cursor:"pointer",padding:"7px 8px",borderRadius:12,fontFamily:"inherit"},
badge:{display:"inline-block",background:C.cream,border:"1px solid #c9b98a",borderRadius:999,padding:"4px 12px",margin:3,fontWeight:"bold",fontSize:14},
chip:{flex:"0 0 auto",background:"#fff",color:C.green,border:"1px solid #c9b98a",borderRadius:999,padding:"9px 16px",fontSize:15,fontWeight:"bold",cursor:"pointer",fontFamily:"inherit"},
chipOn:{flex:"0 0 auto",background:"linear-gradient(180deg,#e8c25e,#b8860b)",color:"#0f3d33",border:"1px solid #7c5a06",borderRadius:999,padding:"9px 16px",fontSize:15,fontWeight:"bold",cursor:"pointer",fontFamily:"inherit"},
grid2:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}};
const Row=({label,value})=>(<div style={{display:"flex",justifyContent:"space-between",gap:10,padding:"7px 0",borderBottom:"1px solid #f0e8d2"}}><span style={{color:"#5b6b62",fontWeight:"bold"}}>{label}</span><span style={{fontWeight:"bold",textAlign:"left"}}>{value||"—"}</span></div>);
const Grade=({label,value,color})=>(<div style={{textAlign:"center",borderRadius:16,padding:12,background:color,border:"1px solid #e3ddcf"}}><div style={{fontSize:28,fontWeight:"bold"}}>{value??"—"}</div><div style={{fontWeight:"bold"}}>{label}</div><div style={{fontSize:12,color:"#5b6b62"}}>من 10</div></div>);
function Certificate({student,group,teacherName,type,reason}){
const logo={width:72,height:72,borderRadius:"50%",border:"3px solid #b8860b",objectFit:"cover",background:"#fff"};
return(<div style={{borderRadius:22,padding:8,marginBottom:10,background:"linear-gradient(135deg,#b8860b,#f6e7bd 35%,#17594a 70%,#b8860b)"}}>
<div style={{border:"3px double #b8860b",borderRadius:18,padding:16,textAlign:"center",color:"#0f3d33",background:"linear-gradient(160deg,#fffdf4,#fdf6e9 55%,#eef5ee)"}}>
<div style={{display:"flex",gap:12}}>{[["/12345.PNG","مدرسة النور"],["/26765.PNG","جمعية تنمية المجتمع"]].map(([src,label])=>(
<div key={src} style={{textAlign:"center"}}><img src={src} alt={label} style={logo} onError={e=>e.currentTarget.style.display="none"}/><div style={{fontSize:11,fontWeight:"bold"}}>{label}</div></div>))}</div>
<p style={{color:"#b8860b",letterSpacing:4}}>✦ ۞ ✦ ۞ ✦</p><h3 style={{fontSize:19,margin:3}}>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</h3>
<p style={{fontSize:13}}>بالتعاون مع جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم</p>
<h2 style={{fontSize:30,color:"#17594a"}}>۞ {type} ۞</h2><p>تتشرف إدارة المدرسة بمنح هذه الشهادة إلى الطالب</p>
<div style={{display:"inline-block",minWidth:"65%",padding:"6px 20px",borderBottom:"3px solid #b8860b",borderTop:"1px solid #e3bc55"}}><span style={{fontSize:27,fontWeight:"bold",color:"#b8860b"}}>{student.name}</span></div>
<p style={{fontSize:16,lineHeight:1.8}}>{reason}</p>
<p style={{fontSize:13}}>{group?`المجموعة: ${group.name} | `:""}حفظ {student.juz} جزء | {rankOf(student)}</p><p style={{fontSize:13}}>حررت في: {todayText}</p>
<div style={{display:"flex",gap:8,marginTop:34,flexWrap:"wrap"}}>{[["المشرف العام",""],["معلم الحلقة",teacherName||""],["مدير المدرسة",""]].map(([role,name])=>(
<div key={role} style={{flex:1,minWidth:90}}><div style={{height:28,fontWeight:"bold"}}>{name}</div><div style={{borderTop:"2px solid #17594a",paddingTop:5,fontWeight:"bold"}}>{role}</div><div style={{fontSize:11,color:"#5b6b62"}}>التوقيع</div></div>))}</div>
</div></div>);}

export default function Home(){
const[db,setDb]=useState(EMPTY_DB),[loaded,setLoaded]=useState(false),[session,setSession]=useState(null),[tab,setTab]=useState("home"),[menu,setMenu]=useState("dashboard"),[form,setForm]=useState({}),[message,setMessage]=useState(""),[dhikr,setDhikr]=useState({}),[mission,setMission]=useState({}),[showPass,setShowPass]=useState({}),[prayer,setPrayer]=useState(null),[spinLogo,setSpinLogo]=useState("");
useEffect(()=>{try{const s=localStorage.getItem("alnoor_db");if(s){const p=JSON.parse(s);setDb({...EMPTY_DB,...p,permissions:{...EMPTY_DB.permissions,...(p.permissions||{})}});}
const ss=localStorage.getItem("alnoor_session");if(ss)setSession(JSON.parse(ss));
const sm=localStorage.getItem(`alnoor_mission_${todayText}`);if(sm)setMission(JSON.parse(sm));}catch{}setLoaded(true);},[]);
useEffect(()=>{fetch("https://api.aladhan.com/v1/timingsByCity?city=Minya&country=Egypt&method=5").then(r=>r.json()).then(d=>setPrayer(d.data.timings)).catch(()=>{});},[]);
useEffect(()=>{if(loaded)localStorage.setItem("alnoor_db",JSON.stringify(db));},[db,loaded]);
useEffect(()=>{if(!loaded)return;session?localStorage.setItem("alnoor_session",JSON.stringify(session)):localStorage.removeItem("alnoor_session");},[session,loaded]);
useEffect(()=>{if(loaded)localStorage.setItem(`alnoor_mission_${todayText}`,JSON.stringify(mission));},[mission,loaded]);
const set=(k,v)=>setForm(f=>({...f,[k]:v}));
const add=(t,row)=>setDb(d=>({...d,[t]:[...d[t],{id:d[t].length?Math.max(...d[t].map(x=>x.id))+1:1,date:todayText,...row}]}));
const update=(t,id,ch)=>setDb(d=>({...d,[t]:d[t].map(x=>x.id===id?{...x,...ch}:x)}));
const remove=(t,id)=>setDb(d=>({...d,[t]:d[t].filter(x=>x.id!==id)}));
const saveItem=(col,row,msg)=>{if(form.editCol===col&&form.editId){update(col,form.editId,row);setMessage("اتعدل بنجاح ۞");}else{add(col,row);setMessage(msg);}setForm(f=>({...f,editCol:"",editId:0}));};
const startEdit=(col,item,fields)=>{const f={editCol:col,editId:item.id};Object.entries(fields).forEach(([k,v])=>f[k]=v??"");setForm(o=>({...o,...f}));setMessage("عدل البيانات ودوس حفظ");window.scrollTo({top:0,behavior:"smooth"});};
const approved=db.students.filter(s=>s.status==="approved"),pending=db.students.filter(s=>s.status==="pending");
const groupOf=id=>db.groups.find(g=>g.id===id),teacherOf=id=>db.teachers.find(t=>t.id===id),studentOf=id=>db.students.find(s=>s.id===id);
const me=session?.type==="student"?studentOf(session.id):null,myTeacher=session?.type==="teacher"?teacherOf(session.id):null,isAdmin=session?.type==="admin";
const visibleGroups=isAdmin?db.groups:db.groups.filter(g=>g.teacherId===session?.id);
const visibleStudents=isAdmin?approved:approved.filter(s=>visibleGroups.some(g=>g.id===s.groupId));
const todayGroups=db.groups.filter(g=>g.days.includes(today.getDay()));
const presentToday=db.attendance.filter(a=>a.date===todayText&&a.status==="حاضر"),absentToday=db.attendance.filter(a=>a.date===todayText&&a.status==="غائب"),recitedToday=db.recitations.filter(r=>r.date===todayText);
const canEvents=isAdmin||db.permissions?.events!==false,canAnn=isAdmin||db.permissions?.announcements!==false,canQuiz=isAdmin||db.permissions?.quiz!==false;
const canManageQuiz=q=>isAdmin||(q.scope&&q.scope!=="عام"&&visibleGroups.some(g=>g.id===Number(q.scope)));
const announcements=db.announcements.filter(stillShown).filter(a=>session&&(isAdmin||a.target==="الكل"||(me&&a.groupId===me.groupId)||(myTeacher&&(a.target==="المعلمين"||visibleGroups.some(g=>g.id===a.groupId))))).slice().reverse();
function register(){if(!form.name||!form.phone||!form.password||form.password.length<4)return setMessage("اكتب الاسم ورقم التليفون وكلمة سر 4 حروف على الأقل");
if(db.students.some(s=>s.phone===form.phone.trim()))return setMessage("رقم التليفون ده مسجل قبل كده");
add("students",{name:norm(form.name),phone:form.phone.trim(),age:Number(form.age||12),address:form.address||"",guardianJob:form.guardianJob||"",juz:Number(form.juz||0),password:form.password,groupId:Number(form.groupId||db.groups[0]?.id||0),status:"pending"});setMessage("وصل طلبك للمشرف، استنى موافقته");}
function addStudent(p="new"){const name=form[p+"Name"],phone=form[p+"Phone"],pass=form[p+"Password"];
if(!name||!phone||!pass)return setMessage("اكتب اسم الطالب ورقم التليفون وكلمة المرور");
if(db.students.some(s=>s.phone===phone.trim()))return setMessage("رقم التليفون ده مسجل قبل كده");
add("students",{name:norm(name),phone:phone.trim(),age:Number(form[p+"Age"]||12),address:form[p+"Address"]||"",guardianJob:form[p+"GuardianJob"]||"",juz:Number(form[p+"Juz"]||0),groupId:Number(form[p+"GroupId"]||form[p+"Group"]||visibleGroups[0]?.id||0),password:pass,status:"approved"});setMessage(`اتضاف الطالب ${norm(name)} ۞`);}
function login(){const type=form.loginType||"طالب",name=norm(form.loginName);
if(type==="مدير"){if(form.loginPassword!==(db.adminPassword||ADMIN_PASSWORD))return setMessage("كلمة سر المدير غلط");setSession({type:"admin",id:0});}
else if(type==="معلم"){const f=db.teachers.find(t=>norm(t.name)===name&&t.phone===form.loginPhone&&t.password===form.loginPassword);if(!f)return setMessage("الاسم أو رقم التليفون أو كلمة المرور غلط");setSession({type:"teacher",id:f.id});}
else{const f=db.students.find(s=>norm(s.name)===name&&s.phone===form.loginPhone&&s.password===form.loginPassword);
if(!f)return setMessage("الاسم أو رقم التليفون أو كلمة المرور غلط");
if(f.status==="pending")return setMessage("طلبك لسه عند المشرف");
if(f.status==="rejected")return setMessage("المشرف موافقش على الطلب");setSession({type:"student",id:f.id});}
setTab("home");setMenu("dashboard");setMessage("");}
function printCert(student,type,reason){const g=groupOf(student.groupId),tn=titleOf(teacherOf(g?.teacherId));
const w=window.open("","_blank");if(!w)return alert("اسمح بفتح النوافذ عشان تطبع الشهادة");
w.document.write(`<html dir="rtl"><head><title>${type}</title><style>@page{size:A4 landscape;margin:10mm}body{font-family:Georgia,serif;color:#0f3d33;padding:16px}.o{border-radius:26px;padding:9px;background:linear-gradient(135deg,#b8860b,#f6e7bd,#17594a,#b8860b)}.c{border:3px double #b8860b;border-radius:20px;padding:22px 32px;text-align:center;background:#fdf6e9}.l{display:flex;gap:16px}.l img{width:92px;height:92px;border-radius:50%;border:3px solid #b8860b;object-fit:cover}h1{font-size:42px;color:#17594a}.n{display:inline-block;min-width:60%;font-size:36px;font-weight:bold;color:#b8860b;border-bottom:3px solid #b8860b}.r{font-size:20px;line-height:1.9}.s{display:flex;gap:18px;margin-top:44px}.s div{flex:1;text-align:center}.role{border-top:2px solid #17594a;font-weight:bold;font-size:18px}</style></head><body><div class="o"><div class="c"><div class="l"><div><img src="${location.origin}/12345.PNG"><div>مدرسة النور</div></div><div><img src="${location.origin}/26765.PNG"><div>جمعية تنمية المجتمع</div></div></div><h2>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</h2><p>بالتعاون مع جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم</p><h1>۞ ${type} ۞</h1><p>تتشرف إدارة المدرسة بمنح هذه الشهادة إلى الطالب</p><div class="n">${student.name}</div><p class="r">${reason}</p><p>${g?`المجموعة: ${g.name} | `:""}حفظ ${student.juz} جزء | ${rankOf(student)}</p><p>حررت في: ${todayText}</p><div class="s"><div><p>&nbsp;</p><div class="role">المشرف العام</div></div><div><p>${tn}</p><div class="role">معلم الحلقة</div></div><div><p>&nbsp;</p><div class="role">مدير المدرسة</div></div></div></div></div><script>window.onload=()=>setTimeout(()=>window.print(),400)<\/script></body></html>`);w.document.close();}
function uploadDoc(e){const file=e.target.files?.[0];if(!file)return;if(file.size>3*1024*1024)return setMessage("الملف كبير، اختار أصغر من 3 ميجا");
const r=new FileReader();r.onload=()=>{add("documents",{title:form.docTitle||file.name,kind:form.docKind||"أحكام",fileName:file.name,dataUrl:r.result});setMessage("اترفع المستند ۞");};r.readAsDataURL(file);}
const input=(k,ph,type="text")=>(<input style={S.input} type={type} placeholder={ph} value={form[k]||""} onChange={e=>set(k,e.target.value)}/>);
const expiryInput=k=>(<div><label style={{fontWeight:"bold"}}>يظهر لحد امتى؟ سيبه فاضي لو على طول</label><input style={S.input} type="date" value={form[k]||""} onChange={e=>set(k,e.target.value)}/></div>);
const passInput=(k,ph)=>(<div style={{position:"relative"}}><input style={{...S.input,paddingLeft:52}} type={showPass[k]?"text":"password"} placeholder={ph} value={form[k]||""} onChange={e=>set(k,e.target.value)}/>
<button type="button" onClick={()=>setShowPass(v=>({...v,[k]:!v[k]}))} style={{position:"absolute",left:7,top:9,width:40,height:40,borderRadius:"50%",border:"1px solid #c9b98a",background:"#fdf6e9",fontSize:19,cursor:"pointer"}}>{showPass[k]?"🙈":"👁️"}</button></div>);
const select=(k,opts)=>(<select style={S.input} value={form[k]||opts[0]} onChange={e=>set(k,e.target.value)}>{opts.map(o=><option key={o} value={o}>{o}</option>)}</select>);
const groupSelect=(k="groupId",groups=db.groups)=>(<select style={S.input} value={form[k]||groups[0]?.id||""} onChange={e=>set(k,Number(e.target.value))}>{groups.map(g=><option key={g.id} value={g.id}>{g.name} ({g.days.map(d=>DAY_NAMES[d]).join(" و")}) {g.time||""}</option>)}</select>);
const studentSelect=(k="targetStudent")=>(<select style={S.input} value={form[k]||visibleStudents[0]?.id||""} onChange={e=>set(k,Number(e.target.value))}>{visibleStudents.map(s=><option key={s.id} value={s.id}>{s.name} ({groupOf(s.groupId)?.name||""})</option>)}</select>);
const targetId=()=>Number(form.targetStudent||visibleStudents[0]?.id||0);
const pdfBtn=(title,headers,rows)=>(<button style={S.gold} onClick={()=>printPdf(title,headers,rows)}>طباعة / تنزيل PDF</button>);
const quickWa=s=>(<div>{[["مقصر في الحفظ",`السلام عليكم، الطالب ${s.name} مقصر في الحفظ في مدرسة النور، نرجو متابعته في البيت`],["مقصر في المراجعة",`السلام عليكم، الطالب ${s.name} مقصر في المراجعة في مدرسة النور`],["كثير الغياب",`السلام عليكم، الطالب ${s.name} غيابه كتر عن حلقات مدرسة النور`],["مقصر في الأحكام",`السلام عليكم، الطالب ${s.name} محتاج يركز في أحكام التجويد في مدرسة النور`]].map(([label,text])=>(
<a key={label} href={wa(s.phone,text)} target="_blank" rel="noreferrer"><button style={S.gold}>واتساب: {label}</button></a>))}</div>);
const docsCard=group=>(<div style={S.card}><h3>▣ مستندات الأحكام والتربوي</h3>
{db.documents.filter(d=>!group||(d.kind==="أحكام"&&group.hasAhkam!==false)||(d.kind==="تربوي"&&group.hasTarbawi!==false)).slice().reverse().map(d=>(
<p key={d.id}><b>{d.kind}: {d.title}</b> ({d.date}) <a href={d.dataUrl} download={d.fileName} target="_blank" rel="noreferrer"><button style={S.button}>فتح / تنزيل</button></a>
{isAdmin&&<button style={S.danger} onClick={()=>remove("documents",d.id)}>حذف</button>}</p>))}
{!db.documents.length&&<p>المدير لسه مرفعش مستندات</p>}</div>);
const teacherFields=(p,t)=>(<div>
<select style={S.input} value={form[p+"Gender"]??t?.gender??"ذكر"} onChange={e=>set(p+"Gender",e.target.value)}><option>ذكر</option><option>أنثى</option></select>
{[["Residence","محل السكن"],["Qualification","المؤهل الدراسي"],["OtherJob","شغلانة تانية جنب المدرسة"]].map(([k,ph])=>(
<input key={k} style={S.input} placeholder={ph} value={form[p+k]??t?.[k[0].toLowerCase()+k.slice(1)]??""} onChange={e=>set(p+k,e.target.value)}/>))}
<input style={S.input} placeholder="الرقم القومي" inputMode="numeric" value={form[p+"NationalId"]??t?.nationalId??""} onChange={e=>set(p+"NationalId",e.target.value.replace(/\D/g,"").slice(0,14))}/>
<select style={S.input} value={form[p+"Certified"]??t?.certified??"غير مجاز"} onChange={e=>set(p+"Certified",e.target.value)}><option>مجاز</option><option>غير مجاز</option></select>
<input style={S.input} placeholder="بيانات الإجازة: مجاز من مين؟ وبرواية إيه؟" value={form[p+"Ijaza"]??t?.ijaza??""} onChange={e=>set(p+"Ijaza",e.target.value)}/></div>);
const teacherData=(p,t)=>({gender:form[p+"Gender"]??t?.gender??"ذكر",residence:form[p+"Residence"]??t?.residence??"",qualification:form[p+"Qualification"]??t?.qualification??"",otherJob:form[p+"OtherJob"]??t?.otherJob??"",nationalId:form[p+"NationalId"]??t?.nationalId??"",certified:form[p+"Certified"]??t?.certified??"غير مجاز",ijaza:form[p+"Ijaza"]??t?.ijaza??""});
const organizerOf=(k,otherK)=>form[k]==="جهة أخرى"?(form[otherK]||"جهة أخرى"):(form[k]||"مدرسة النور");
if(!loaded)return<main style={S.page}>جاري التحميل... ۞</main>;
const header=(<>
<style>{`*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}h1{font-size:22px}h2{font-size:20px}h3{font-size:17px}p{margin:6px 0}button{transition:.15s}button:hover{filter:brightness(1.07)}input:focus,select:focus{outline:none;border-color:#b8860b!important;box-shadow:0 0 0 3px rgba(184,134,11,.22)}@keyframes spin{0%{transform:perspective(500px) rotateY(0)}50%{transform:perspective(500px) rotateY(180deg) scale(1.05)}100%{transform:perspective(500px) rotateY(360deg)}}@keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}@keyframes shine{0%{background-position:200% center}100%{background-position:-200% center}}.spin{animation:spin 1.4s ease-in-out 1;cursor:pointer}.logo{cursor:pointer;transition:.2s}.logo:active{transform:scale(.94)}.floaty{animation:floaty 3s ease-in-out infinite}.menu-scroll::-webkit-scrollbar{display:none}.menu-scroll{scrollbar-width:none}`}</style>
<div style={S.hero}>
<div style={{display:"flex",justifyContent:"flex-start",gap:10,marginBottom:4}}>
{[["/12345.PNG","مدرسة النور"],["/26765.PNG","جمعية تنمية المجتمع"]].map(([src,label])=>(
<div key={src} style={{textAlign:"center"}}>
<img className={spinLogo===src?"spin":"logo"} src={src} alt={label} width="56" height="56"
onClick={()=>{setSpinLogo("");setTimeout(()=>setSpinLogo(src),30);}}
style={{borderRadius:"50%",border:`2px solid ${C.gold}`,background:"#fff",objectFit:"cover",boxShadow:"0 4px 10px rgba(0,0,0,.25)"}}
onError={e=>e.currentTarget.style.display="none"}/>
<p style={{fontSize:10,margin:0,color:"#f6e7bd"}}>{label}</p></div>))}</div>
<p style={{color:"#e8c25e",letterSpacing:4}}>۞ ❖ ۞</p>
<h1 style={{color:"#f6e7bd",margin:"5px 0"}}>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</h1>
<p style={{fontSize:14}}>بالتعاون مع جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم</p>
<p>﴿خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ﴾</p><p style={{fontWeight:"bold"}}>◷ {todayText}</p></div>
{prayer&&<div style={{...S.card,textAlign:"center",padding:12}}><h3>۞ مواقيت الصلاة | محافظة المنيا</h3>
<div>{[["الفجر","Fajr"],["الشروق","Sunrise"],["الظهر","Dhuhr"],["العصر","Asr"],["المغرب","Maghrib"],["العشاء","Isha"]].map(([ar,en])=>(
<span key={en} style={S.badge}>{ar} {prayer[en]}</span>))}</div></div>}
{announcements.slice(0,3).map(a=>(<div key={a.id} style={{...S.card,background:"linear-gradient(135deg,#fdf6e9,#f6e7bd)",border:`2px solid ${C.gold}`,textAlign:"center"}}>
<h3>۩ {a.examType?`${a.examType}: `:"إعلان: "}{a.title}</h3><p>{a.body}</p>{a.examDate&&<p style={{fontWeight:"bold"}}>◷ الموعد: {a.examDate}</p>}
<p style={{fontSize:13,color:"#5b6b62"}}>{a.target==="الكل"?"للمدرسة كلها":a.target==="المعلمين"?"للمعلمين":groupOf(a.groupId)?.name||""} | {a.date}</p></div>))}
<div style={{...S.card,textAlign:"center",background:C.cream,padding:12,fontSize:17}}>۞ {quote}</div>
{session&&<div style={{...S.card,textAlign:"center",padding:12}}>
<p style={{fontWeight:"bold"}}>{todayGroups.length?`حلقات النهارده: ${todayGroups.map(g=>`${g.name} ${g.time||""}`).join("، ")}`:"مفيش حلقات النهارده، راجع وردك في البيت"}</p>
{db.groups.map(g=><span key={g.id} style={S.badge}>{g.name}: {g.days.map(d=>DAY_NAMES[d]).join(" و")} {g.time||""}{g.hasAhkam!==false?" | أحكام":""}{g.hasTarbawi!==false?" | تربوي":""}</span>)}</div>}
{message&&<div style={{...S.card,textAlign:"center",padding:12,fontWeight:"bold"}}>{message}</div>}</>);
const bottomNav=session&&(<nav style={S.nav}>{[["home","⌂ الرئيسية"],["messages","✉ الرسائل"],["mushaf","۞ المصحف"],["adhkar","❀ الأذكار"],["more","❖ المزيد"]].map(([k,label])=>(
<button key={k} style={tab===k?S.navOn:S.navBtn} onClick={()=>setTab(k)}>{label}</button>))}</nav>);
const mushafTab=(<div style={S.card}><h2>۞ المصحف والتلاوات العطرة</h2>{select("reciter",Object.keys(RECITERS))}{select("listenSurah",SURAHS)}
<audio controls style={{width:"100%"}} src={`${RECITERS[form.reciter||Object.keys(RECITERS)[0]]}${String(SURAHS.indexOf(form.listenSurah||SURAHS[0])+1).padStart(3,"0")}.mp3`}/><p>اسمع وردد ورا الشيخ، وبعدين سمع لنفسك</p></div>);
const adhkarTab=(<div style={S.card}><h2>❀ الأذكار</h2>{ADHKAR.map(([text,count],i)=>{const done=dhikr[i]||0;return(
<div key={i} style={{borderBottom:"1px solid #e5d9b8",padding:"10px 0"}}><p style={{fontSize:17}}>{text}</p>
<button style={done>=count?S.gold:S.button} onClick={()=>setDhikr(c=>({...c,[i]:Math.min(count,done+1)}))}>{done>=count?"تم بحمد الله ۞":`عد: ${done} / ${count}`}</button></div>);})}</div>);
const visitsCard=student=>(<div style={S.card}><h3>◷ مواعيد الزيارات</h3>
{db.visits.filter(stillShown).filter(v=>!student||v.target==="الكل"||v.groupId===student.groupId).slice().reverse().map(v=>(
<div key={v.id} style={{borderBottom:"1px solid #f0e8d2",padding:"8px 0"}}><p><b>{v.title}</b> <span style={S.badge}>{v.organizer}</span></p>
<p style={{fontSize:14}}>الزائر: {v.visitor} | {v.visitDate} {v.visitTime} | {v.place}</p><p style={{fontSize:14}}>{v.purpose}</p></div>))}
{!db.visits.filter(stillShown).length&&<p>لسه مفيش زيارات جاية</p>}</div>);
const eventsCard=student=>(<div style={S.card}><h3>✦ الرحلات والحفلات</h3>
{db.events.filter(stillShown).filter(ev=>!student||ev.target==="الكل"||ev.groupId===student.groupId).slice().reverse().map(ev=>{
const signups=db.eventSignups.filter(x=>x.eventId===ev.id),joined=student&&signups.some(x=>x.studentId===student.id),full=ev.seats&&signups.length>=ev.seats;
return(<div key={ev.id} style={{border:"1px solid #e3ddcf",borderRadius:16,padding:13,marginTop:10,background:"#fffdf7"}}>
<p><b>{ev.type}: {ev.title}</b> <span style={S.badge}>{ev.organizer}</span></p>
<p style={{fontSize:14}}>{ev.eventDate} {ev.eventTime} | {ev.place}</p>
<p style={{fontSize:14}}>الاشتراك: {ev.fee||"بدون اشتراك"} | المسجلين: {signups.length}{ev.seats?` من ${ev.seats}`:""}</p>
{ev.notes&&<p style={{fontSize:14}}>{ev.notes}</p>}
{student&&<button style={joined||full?S.gold:S.button} disabled={joined||full} onClick={()=>{add("eventSignups",{eventId:ev.id,studentId:student.id,name:student.name});setMessage(`اتسجل اسمك في ${ev.title} ۞`);}}>{joined?"انت مسجل ۞":full?"الأماكن كملت":"سجل اسمي"}</button>}
</div>);})}
{!db.events.filter(stillShown).length&&<p>لسه مفيش رحلات ولا حفلات</p>}</div>);

if(!session)return(<main style={S.page}>{header}
<div style={S.card}><h2>۩ تسجيل الدخول</h2>{select("loginType",["طالب","معلم","مدير"])}
{(form.loginType||"طالب")!=="مدير"&&input("loginName",(form.loginType||"طالب")==="معلم"?"اسم المعلم":"اسم الطالب")}
{(form.loginType||"طالب")!=="مدير"&&input("loginPhone","رقم التليفون","tel")}
{passInput("loginPassword","كلمة المرور")}
<button style={{...S.button,width:"100%",padding:13,fontSize:17}} onClick={login}>دخول ۞</button></div>
<div style={S.card}><h2>✦ تسجيل طالب جديد</h2>{input("name","اسم الطالب الثلاثي")}{input("phone","رقم ولي الأمر (واتساب)","tel")}
<div style={S.grid2}><div>{input("age","عمر الطالب","number")}</div><div>{input("juz","حافظ كام جزء؟","number")}</div></div>
{input("address","محل سكن الطالب")}{input("guardianJob","شغل ولي الأمر")}
{db.groups.length>0&&groupSelect("groupId")}{passInput("password","اعمل كلمة مرور")}
<button style={{...S.gold,width:"100%",padding:13,fontSize:17}} onClick={register}>إرسال طلب الانضمام</button></div></main>);

if(me){
const g=groupOf(me.groupId),myMessages=db.messages.filter(m=>m.studentId===me.id||m.groupId===0||m.groupId===me.groupId),
lastHw=db.homework.filter(h=>h.studentId===me.id).at(-1),grades=db.evaluations.filter(e=>e.studentId===me.id),lastGrade=grades.at(-1),
groupIds=approved.filter(s=>s.groupId===me.groupId).map(s=>s.id),
lastDate=[...db.attendance.filter(a=>a.groupId===me.groupId).map(a=>a.date),...db.recitations.filter(r=>r.groupId===me.groupId).map(r=>r.date),...db.board.filter(stillShown).filter(b=>b.groupId===me.groupId||b.groupId===0).map(b=>b.date),...db.homework.filter(h=>groupIds.includes(h.studentId)).map(h=>h.date)].at(-1),
myAtt=db.attendance.filter(a=>a.studentId===me.id&&a.date===lastDate).at(-1),
lastSurahs=[...new Set(db.recitations.filter(r=>r.groupId===me.groupId&&r.date===lastDate).map(r=>r.surah))],
points=db.answers.filter(a=>a.studentId===me.id).reduce((x,a)=>x+a.points,0),
present=db.attendance.filter(a=>a.studentId===me.id&&a.status==="حاضر").length,
place=[...approved].sort((a,b)=>b.juz-a.juz).findIndex(s=>s.id===me.id)+1,
nextIn=g?.days.length?Math.min(...g.days.map(d=>(d-today.getDay()+7)%7)):null,
nextDate=nextIn===null?null:new Date(today.getFullYear(),today.getMonth(),today.getDate()+nextIn),
missions=[["listen","اسمع وردك من المصحف وردد ورا الشيخ"],["memorize",lastHw?`احفظ: ${lastHw.memorization}`:"احفظ 5 آيات جديدة بإتقان"],["review",lastHw?`راجع: ${lastHw.review}`:"راجع آخر سورة سمعتها"],["adhkar","قول أذكارك من صفحة الأذكار"],["quiz","حل سؤال المسابقة لو موجود"]],
doneCount=missions.filter(([k])=>mission[k]).length;
return(<main style={S.page}>{header}
{tab==="home"&&<>
<div style={{borderRadius:"56px 56px 22px 22px",padding:20,marginBottom:12,color:"#fdf6e9",textAlign:"center",border:`2px solid ${C.gold}`,background:"linear-gradient(150deg,#0f3d33,#1d6a55 60%,#0f3d33)"}}>
<div className="floaty" style={{width:72,height:72,margin:"0 auto",borderRadius:"50% 50% 50% 12px",background:"linear-gradient(135deg,#e8c25e,#b8860b)",color:"#0f3d33",display:"flex",alignItems:"center",justifyContent:"center",fontSize:34,fontWeight:"bold",border:"3px solid #fdf6e9"}}>{me.name.trim()[0]}</div>
<h2 style={{fontSize:24}}>أهلا ببطل القرآن {me.name}</h2><p style={{color:"#f6e7bd",fontSize:17}}>{rankOf(me)} ۞ {g?.name||""}</p>
<p>معلمك: {titleOf(teacherOf(g?.teacherId))||"—"}</p>
<p>{nextDate?`حلقتك الجاية: ${dateTextOf(nextDate)} ${g?.time||""}`:"اسأل معلمك عن ميعاد حلقتك"}</p>
<div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginTop:12}}>
{[[`${me.juz}/30`,"أجزاء"],[points,"نقطة"],[present,"حضور"],[place?`#${place}`:"—","ترتيبك"]].map(([v,label])=>(
<div key={label} style={{background:"rgba(253,246,233,.15)",border:"1px solid rgba(232,194,94,.65)",borderRadius:14,padding:9}}><div style={{fontSize:19,fontWeight:"bold",color:"#f6e7bd"}}>{v}</div><div style={{fontSize:12}}>{label}</div></div>))}</div>
<p style={{fontWeight:"bold"}}>رحلتك للختمة: {Math.round(me.juz/30*100)}٪</p>
<div style={{background:"rgba(253,246,233,.25)",borderRadius:999,height:18,overflow:"hidden",border:"1px solid #e8c25e"}}><div style={{width:`${me.juz/30*100}%`,height:"100%",background:"linear-gradient(90deg,#b8860b,#f6e7bd,#b8860b)",backgroundSize:"200% auto",animation:"shine 3s linear infinite"}}/></div>
{db.meetLink&&<a href={db.meetLink} target="_blank" rel="noreferrer"><button style={S.gold}>ادخل الحلقة الأونلاين</button></a>}</div>
<div style={S.card}><h3>✦ مهمة النهارده ({doneCount}/{missions.length})</h3>
{missions.map(([k,label])=>(<label key={k} style={{display:"block",padding:"11px 13px",marginBottom:8,cursor:"pointer",borderRadius:14,background:mission[k]?"#e6f0ea":"#fffaf0",border:`1px solid ${mission[k]?"#17594a":"#c9b98a"}`,textDecoration:mission[k]?"line-through":"none"}}>
<input type="checkbox" checked={!!mission[k]} onChange={e=>setMission(m=>({...m,[k]:e.target.checked}))}/> {mission[k]?"۞ ":""}{label}</label>))}
<button style={S.button} onClick={()=>setTab("mushaf")}>اسمع من المصحف</button><button style={S.gold} onClick={()=>setTab("adhkar")}>قول الأذكار</button></div>
<div style={S.card}><h3>✧ درجاتي من 10 {lastGrade?`| ${lastGrade.date}`:""}</h3>
<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))",gap:10}}>
<Grade label="الحفظ" value={lastGrade?.memorization} color="#e6f0ea"/><Grade label="المراجعة" value={lastGrade?.review} color="#fdf6e9"/>
{g?.hasTarbawi!==false&&<Grade label="التربوية" value={lastGrade?.behavior} color="#f6e8ec"/>}
{g?.hasAhkam!==false&&<Grade label="الأحكام" value={lastGrade?.ahkam} color="#e8eef2"/>}</div>
{lastGrade?.notes&&<p><b>ملاحظة المعلم:</b> {lastGrade.notes}</p>}
{grades.slice().reverse().map(e=>(<p key={e.id} style={{fontSize:14,borderBottom:"1px solid #eee5cf",padding:"6px 0"}}>{e.date} | حفظ {e.memorization}/10 | مراجعة {e.review}/10{g?.hasTarbawi!==false?` | تربوية ${e.behavior}/10`:""}{g?.hasAhkam!==false?` | أحكام ${e.ahkam??"—"}/10`:""} {e.notes}</p>))}</div>
{docsCard(g)}
<div style={S.card}><h3>◷ آخر حلقة {g?`(${g.name})`:""}</h3>
{lastDate?<><p><b>اليوم والتاريخ:</b> {lastDate} {g?.time||""}</p>
<p><b>حضورك:</b> {myAtt?myAtt.status==="حاضر"?"كنت حاضر ۞":`كنت ${myAtt.status}`:"مش متسجل حضورك"}</p>
<p><b>زمايلك سمعوا:</b> {lastSurahs.length?lastSurahs.join("، "):"لسه مفيش تسميع"}</p>
{db.homework.filter(h=>groupIds.includes(h.studentId)&&h.date===lastDate).map(h=>(<p key={h.id}><b>حفظ جديد:</b> {h.memorization||"—"} | <b>مراجعة:</b> {h.review||"—"} {h.notes}</p>))}
{db.board.filter(stillShown).filter(b=>(b.groupId===me.groupId||b.groupId===0)&&b.date===lastDate).map(b=>(<div key={b.id}><p><b>درس السبورة: {b.title}</b></p><p>{b.body}</p>{b.link&&<a href={b.link} target="_blank" rel="noreferrer">افتح الشرح</a>}</div>))}
</>:<p>لسه مفيش حلقة متسجلة</p>}</div>
<div style={S.card}><h3>❦ وردي</h3>{lastHw?<><p><b>الحفظ:</b> {lastHw.memorization}</p><p><b>المراجعة:</b> {lastHw.review}</p><p>{lastHw.notes}</p></>:<p>كمل من آخر مكان وقفت عنده، 5 آيات بإتقان</p>}</div>
<div style={S.card}><h3>◉ تسجيلات المعلم</h3>
{db.voiceNotes.filter(stillShown).filter(v=>v.studentId===me.id||v.groupId===0||v.groupId===me.groupId).slice().reverse().map(v=>(
<div key={v.id}><p><b>{v.kind}: {v.title}</b> ({v.date})</p><audio controls style={{width:"100%"}} src={audioLink(v.link)}/></div>))}</div>
<div style={S.card}><h3>؟ المسابقات</h3>
{db.quiz.filter(stillShown).filter(q=>(!q.scope||q.scope==="عام"||Number(q.scope)===me.groupId)&&!db.answers.some(a=>a.studentId===me.id&&a.questionId===q.id)).map(q=>(
<div key={q.id}><p><b>{q.question}</b> ({q.points} نقطة) {!q.scope||q.scope==="عام"?"| مسابقة عامة":`| خاصة: ${groupOf(Number(q.scope))?.name||""}`}</p>{[q.option1,q.option2,q.option3].map(option=>(
<button key={option} style={S.button} onClick={()=>{const ok=option===q.answer;add("answers",{studentId:me.id,questionId:q.id,correct:ok,points:ok?q.points:0});setMessage(ok?`إجابة صح، كسبت ${q.points} نقطة ۞`:`مش صح، الإجابة: ${q.answer}`);}}>{option}</button>))}</div>))}</div>
{visitsCard(me)}{eventsCard(me)}
<div style={S.card}><h3>۩ لوحة التكريم</h3>
{[...approved].sort((a,b)=>b.juz-a.juz).slice(0,10).map((s,i)=>(<p key={s.id} style={s.id===me.id?{background:"#fdf6e9",borderRadius:11,padding:"5px 9px",fontWeight:"bold"}:{}}>{["۞","❖","✦"][i]||`${i+1}.`} {s.name}: {s.juz} جزء {rankOf(s)}{s.id===me.id?" (ده انت)":""}</p>))}</div>
</>}
{tab==="messages"&&(<div style={S.card}><h2>✉ الرسائل</h2>
{db.board.filter(stillShown).filter(b=>b.groupId===0||b.groupId===me.groupId).slice().reverse().map(b=>(<div key={b.id}><h4>❦ {b.title}</h4><p>{b.body}</p>{b.link&&<a href={b.link} target="_blank" rel="noreferrer">افتح الشرح</a>}</div>))}
{myMessages.slice().reverse().map(m=>(<p key={m.id}><b>{m.sender==="student"?"أنا":"المعلم"}:</b> {m.body}</p>))}
{input("myMessage","ابعت رسالة للمعلم")}
<button style={S.button} onClick={()=>{if(form.myMessage)add("messages",{sender:"student",studentId:me.id,groupId:me.groupId,body:form.myMessage});set("myMessage","");}}>إرسال</button></div>)}
{tab==="mushaf"&&mushafTab}{tab==="adhkar"&&adhkarTab}
{tab==="more"&&(<div style={S.card}><h2>❖ المزيد</h2><p>◷ أيام حلقتك: {g?`${g.days.map(d=>DAY_NAMES[d]).join(" و")} ${g.time||""}`:""}</p>
{MOTIVATION.map(t=><p key={t}>{t}</p>)}<button style={S.danger} onClick={()=>setSession(null)}>تسجيل الخروج</button></div>)}
{bottomNav}</main>);}

const menuTiles=[["dashboard","❖ لوحة التحكم"],["session","◉ الحضور والتسميع"],["studentDb","▣ قاعدة بيانات الطلاب"],
...(isAdmin?[["teacherDb","▣ قاعدة بيانات المعلمين"]]:[["myProfile","✦ بياناتي الشخصية"]]),
["visits","◷ مواعيد الزيارات"],["events","✦ الرحلات والحفلات"],
["requests",`✉ طلبات الانضمام ${pending.length?`(${pending.length})`:""}`],["students",isAdmin?"☰ إدارة الطلاب":"☰ طلاب مجموعتي"],
["certificates","۩ شهادات التكريم"],["homework","❦ الواجب والمراجعة"],["voice","◎ تسجيلات صوتية"],["quiz","؟ المسابقات"],
["board","✒ سبورة المعلم"],["messages","✉ الرسائل"],["announcements","۩ إعلانات وامتحانات"],
...(isAdmin?[["documents","▣ رفع مستندات"],["manage","⚙ المعلمين والمجموعات"],["meet","▣ الحلقة الأونلاين"]]:[])];
const sessionGroupId=Number(form.sessionGroup||visibleGroups[0]?.id||0),sessionGroup=groupOf(sessionGroupId),
sessionStudents=visibleStudents.filter(s=>s.groupId===sessionGroupId),sessionDateISO=form.sessionDate||isoOf(today),
sessionDate=new Date(`${sessionDateISO}T12:00:00`),sessionDateText=dateTextOf(sessionDate),
groupDates=sessionGroup?Array.from({length:21},(_,i)=>new Date(today.getFullYear(),today.getMonth(),today.getDate()-7+i)).filter(d=>sessionGroup.days.includes(d.getDay())):[],
certStudent=studentOf(Number(form.certStudent||visibleStudents[0]?.id||0)),certGroup=certStudent?groupOf(certStudent.groupId):null,
certType=form.certType||"شهادة تكريم",
certReason=form.certReason||(certStudent?`لتميزه في حفظ القرآن الكريم، وقد أتم حفظ ${certStudent.juz} جزء، سائلين الله أن يجعله من أهل القرآن وخاصته`:"");

return(<main style={S.page}>{header}
{tab==="home"&&<>
<div style={{...S.card,padding:"12px 10px",background:"linear-gradient(160deg,#0f3d33,#1a6350)",border:`1px solid ${C.gold}`}}>
<div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10,padding:"0 6px"}}>
<img src="/12345.PNG" alt="" width="44" height="44" style={{borderRadius:"50%",border:`2px solid ${C.gold}`,background:"#fff",objectFit:"cover"}} onError={e=>e.currentTarget.style.display="none"}/>
<img src="/26765.PNG" alt="" width="44" height="44" style={{borderRadius:"50%",border:`2px solid ${C.gold}`,background:"#fff",objectFit:"cover"}} onError={e=>e.currentTarget.style.display="none"}/>
<div style={{color:"#fdf6e9"}}><div style={{fontWeight:"bold",fontSize:18}}>حلقات النور</div>
<div style={{fontSize:13,color:"#cfe0d6"}}>{isAdmin?"المدير: كل المجموعات":`${titleOf(myTeacher)}: مجموعاتك بس`}</div></div>
<button style={{...S.danger,marginRight:"auto"}} onClick={()=>setSession(null)}>خروج</button></div>
<div className="menu-scroll" style={{display:"flex",gap:8,overflowX:"auto",padding:"2px 4px 8px"}}>
{menuTiles.map(([k,label])=>(<button key={k} style={menu===k?S.chipOn:S.chip} onClick={()=>{setMenu(k);setForm(f=>({...f,editCol:"",editId:0}));}}>{label}</button>))}</div>
<p style={{color:"#cfe0d6",fontSize:13,textAlign:"center"}}>اسحب القائمة يمين وشمال واختار اللي عايزه</p></div>

{menu==="dashboard"&&<>
<h2>لوحة التحكم</h2><p style={{color:"#5b6b62",fontSize:14}}>{todayText} ۞ {isAdmin?"صلاحيات كاملة":`${titleOf(myTeacher)} | مجموعاتك: ${visibleGroups.map(g=>g.name).join("، ")}`}</p>
<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>
{[["☰",visibleStudents.length,"الطلاب",pending.length?`${pending.length} طلب جديد`:"لا طلبات","#e6f0ea"],["✓",presentToday.length,"حاضرون اليوم","","#e2f0ee"],["۞",recitedToday.length,"تسميعات اليوم",`الإجمالي ${db.recitations.length}`,"#fdf6e9"],["!",absentToday.length,"غائبون اليوم","","#f9e8e8"]].map(([icon,v,label,note,color])=>(
<div key={label} style={{...S.card,marginBottom:0,textAlign:"center"}}><div style={{fontSize:20}}>{icon}</div><div style={{fontSize:30,fontWeight:"bold"}}>{v}</div><div style={{fontWeight:"bold"}}>{label}</div><div style={{fontSize:12,background:color,borderRadius:999,padding:"2px 8px"}}>{note}</div></div>))}</div>
<div style={S.card}><h3>۩ أفضل الطلاب</h3>
{[...visibleStudents].sort((a,b)=>b.juz-a.juz).slice(0,10).map((s,i)=>(<p key={s.id}>{i+1}. <b>{s.name}</b> | {groupOf(s.groupId)?.name||""} | {s.juz} جزء | {rankOf(s)}</p>))}
{pdfBtn("أفضل الطلاب",["الترتيب","الاسم","المجموعة","المعلم","الأجزاء","اللقب"],
[...visibleStudents].sort((a,b)=>b.juz-a.juz).map((s,i)=>[i+1,s.name,groupOf(s.groupId)?.name,titleOf(teacherOf(groupOf(s.groupId)?.teacherId)),s.juz,rankOf(s)]))}</div>
<div style={S.card}><h3>◷ المنتظم وغير المنتظم</h3>{visibleStudents.map(s=>{const r=regOf(s,db);return(
<div key={s.id} style={{borderBottom:"1px solid #eee5cf",padding:"9px 0"}}><p><b>{s.name}</b> | حضر {r.present} | غاب {r.absent}{r.rate!==null?` | ${r.rate}٪`:""} <span style={{background:r.regular?"#e6f0ea":"#f9e8e8",borderRadius:999,padding:"2px 10px",fontWeight:"bold",fontSize:13}}>{r.regular?"منتظم ۞":"غير منتظم"}</span></p>{!r.regular&&quickWa(s)}</div>);})}</div>
<div style={S.card}><h3>! غائبون اليوم</h3>{absentToday.filter(a=>isAdmin||visibleStudents.some(s=>s.id===a.studentId)).map(a=>(
<div key={a.id}><p><b>{studentOf(a.studentId)?.name}</b></p>{studentOf(a.studentId)&&quickWa(studentOf(a.studentId))}</div>))}
{!absentToday.length&&<p>لا غياب مسجل اليوم ۞</p>}</div>
{visitsCard(null)}{eventsCard(null)}{docsCard(null)}</>}

{menu==="studentDb"&&(<div><h2>▣ قاعدة بيانات الطلاب</h2>
<p style={{color:"#5b6b62",fontSize:14}}>{isAdmin?"كل طلاب المدرسة":"طلاب مجموعاتك بس، وتقدر تضيف وتعدل وتحذف فيهم"} | العمر والمجموعة والمعلم والأيام والحضور والانصراف والدرجات</p>
{pdfBtn("قاعدة بيانات الطلاب",["الاسم","العمر","المجموعة","المعلم","الأيام","الميعاد","الأجزاء","رقم ولي الأمر","محل السكن","شغل ولي الأمر","الحضور","الغياب"],
visibleStudents.map(s=>{const g=groupOf(s.groupId),r=regOf(s,db);return[s.name,s.age,g?.name,titleOf(teacherOf(g?.teacherId)),g?g.days.map(d=>DAY_NAMES[d]).join(" و"):"",g?.time,s.juz,s.phone,s.address,s.guardianJob,r.present,r.absent];}))}
<div style={S.card}><h3>➕ إضافة طالب</h3>{input("dbName","اسم الطالب")}{input("dbPhone","رقم ولي الأمر","tel")}
<div style={S.grid2}><div>{input("dbAge","العمر","number")}</div><div>{input("dbJuz","الأجزاء","number")}</div></div>
{input("dbAddress","محل السكن")}{input("dbGuardianJob","شغل ولي الأمر")}{groupSelect("dbGroupId",visibleGroups)}
{passInput("dbPassword","كلمة مرور الطالب")}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>addStudent("db")}>إضافة الطالب</button></div>
{input("dbSearchStudent","ابحث باسم الطالب أو المجموعة أو المعلم")}
{visibleStudents.filter(s=>{const g=groupOf(s.groupId),t=teacherOf(g?.teacherId),q=form.dbSearchStudent||"";return !q||s.name.includes(q)||(g?.name||"").includes(q)||(t?.name||"").includes(q);}).map(s=>{
const g=groupOf(s.groupId),t=teacherOf(g?.teacherId),r=regOf(s,db),deps=db.departures.filter(d=>d.studentId===s.id),
grades=db.evaluations.filter(e=>e.studentId===s.id).slice().reverse(),last=grades[0];
return(<div key={s.id} style={S.card}>
<div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:6}}><h3 style={{fontSize:19}}>{s.name}</h3><span style={S.badge}>{rankOf(s)}</span><span style={{...S.badge,background:r.regular?"#e6f0ea":"#f9e8e8"}}>{r.regular?"منتظم ۞":"غير منتظم"}</span></div>
<Row label="العمر" value={`${s.age||"—"} سنة`}/><Row label="المجموعة" value={g?.name}/><Row label="المعلم التابع له" value={titleOf(t)}/>
<Row label="أيام الحلقة" value={g?g.days.map(d=>DAY_NAMES[d]).join(" و"):""}/><Row label="ميعاد الحلقة" value={g?.time}/>
<Row label="الأجزاء المحفوظة" value={`${s.juz} جزء`}/><Row label="رقم ولي الأمر" value={s.phone}/>
<Row label="محل السكن" value={s.address}/><Row label="شغل ولي الأمر" value={s.guardianJob}/>
<Row label="الحضور" value={`${r.present} مرة${r.rate!==null?` (${r.rate}٪)`:""}`}/><Row label="الغياب" value={`${r.absent} مرة`}/>
<Row label="الانصراف المسجل" value={`${deps.length} مرة${deps.at(-1)?` | آخر انصراف: ${deps.at(-1).date} ${deps.at(-1).time||""}`:""}`}/>
<Row label="آخر درجات" value={last?`حفظ ${last.memorization}/10 | مراجعة ${last.review}/10${g?.hasTarbawi!==false?` | تربوية ${last.behavior}/10`:""}${g?.hasAhkam!==false?` | أحكام ${last.ahkam??"—"}/10`:""}`:"لسه مفيش درجات"}/>
{grades.slice(0,5).map(e=>(<p key={e.id} style={{fontSize:14,borderBottom:"1px solid #f0e8d2",padding:"5px 0"}}>{e.date} | حفظ {e.memorization}/10 | مراجعة {e.review}/10{g?.hasTarbawi!==false?` | تربوية ${e.behavior}/10`:""}{g?.hasAhkam!==false?` | أحكام ${e.ahkam??"—"}/10`:""} {e.notes}</p>))}
<input style={S.input} placeholder="تعديل اسم الطالب" value={form[`dbName_${s.id}`]??s.name} onChange={e=>set(`dbName_${s.id}`,e.target.value)}/>
<select style={S.input} value={form[`dbGroup_${s.id}`]??s.groupId} onChange={e=>set(`dbGroup_${s.id}`,Number(e.target.value))}>
{visibleGroups.map(gr=>(<option key={gr.id} value={gr.id}>{gr.name}</option>))}</select>
<div style={S.grid2}><div><input style={S.input} type="number" placeholder="تعديل العمر" value={form[`dbAge_${s.id}`]??s.age??""} onChange={e=>set(`dbAge_${s.id}`,e.target.value)}/></div>
<div><input style={S.input} placeholder="تعديل محل السكن" value={form[`dbAddress_${s.id}`]??s.address??""} onChange={e=>set(`dbAddress_${s.id}`,e.target.value)}/></div></div>
<button style={S.button} onClick={()=>{update("students",s.id,{name:form[`dbName_${s.id}`]??s.name,groupId:Number(form[`dbGroup_${s.id}`]??s.groupId),age:Number(form[`dbAge_${s.id}`]??s.age),address:form[`dbAddress_${s.id}`]??s.address??""});setMessage(`اتحفظت بيانات ${s.name} ۞`);}}>حفظ بيانات الطالب</button>
<button style={S.danger} onClick={()=>{if(confirm(`تحذف ${s.name} نهائي؟`)){remove("students",s.id);setMessage(`اتحذف ${s.name}`);}}}>حذف الطالب</button>
{quickWa(s)}</div>);})}
{!visibleStudents.length&&<div style={S.card}>لسه مفيش طلاب</div>}</div>)}

{isAdmin&&menu==="teacherDb"&&(<div><h2>▣ قاعدة بيانات المعلمين</h2>
<p style={{color:"#5b6b62",fontSize:14}}>للمدير بس: إضافة وتعديل وحذف، وحضور وانصراف كل معلم ومجموعاته</p>
{pdfBtn("قاعدة بيانات المعلمين",["الاسم","التليفون","محل السكن","المؤهل","شغلانة تانية","الإجازة","المجموعات","عدد الطلاب","الحضور","الغياب","الإجازات"],
db.teachers.map(t=>{const groups=db.groups.filter(g=>g.teacherId===t.id),records=db.teacherAttendance.filter(a=>a.teacherId===t.id);
return[titleOf(t),t.phone,t.residence,t.qualification,t.otherJob,t.certified==="مجاز"?(t.ijaza||"مجاز"):"غير مجاز",groups.map(g=>g.name).join("، "),approved.filter(s=>groups.some(g=>g.id===s.groupId)).length,records.filter(a=>a.status==="حاضر").length,records.filter(a=>a.status==="غائب").length,records.filter(a=>a.status==="إجازة").length];}))}
<div style={S.card}><h3>➕ إضافة معلم</h3>{input("dbTeacherName","اسم المعلم")}{input("dbTeacherPhone","رقم التليفون","tel")}
<select style={S.input} value={form.dbTeacherGender||"ذكر"} onChange={e=>set("dbTeacherGender",e.target.value)}><option>ذكر</option><option>أنثى</option></select>
{passInput("dbTeacherPassword","كلمة سر المعلم")}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{
if(!form.dbTeacherName)return setMessage("اكتب اسم المعلم");
add("teachers",{name:norm(form.dbTeacherName),phone:form.dbTeacherPhone||"",password:form.dbTeacherPassword||"1234",gender:form.dbTeacherGender||"ذكر",certified:"غير مجاز",residence:"",qualification:"",otherJob:"",nationalId:"",ijaza:""});
set("dbTeacherName","");setMessage("اتضاف المعلم ۞");}}>إضافة المعلم</button></div>
{input("dbSearchTeacher","ابحث باسم المعلم")}
{db.teachers.filter(t=>!form.dbSearchTeacher||t.name.includes(form.dbSearchTeacher)).map(t=>{
const groups=db.groups.filter(g=>g.teacherId===t.id),records=db.teacherAttendance.filter(a=>a.teacherId===t.id),
deps=records.filter(a=>a.departureTime),todayRec=records.filter(a=>a.date===todayText).at(-1);
return(<div key={t.id} style={S.card}>
<div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:6}}><h3 style={{fontSize:19}}>{titleOf(t)}</h3>
<span style={{...S.badge,background:t.certified==="مجاز"?"#e6f0ea":"#fdf6e9"}}>{t.certified||"غير مجاز"}</span>{todayRec&&<span style={S.badge}>النهارده: {todayRec.status}</span>}</div>
<Row label="رقم التليفون" value={t.phone}/><Row label="محل السكن" value={t.residence}/><Row label="المؤهل الدراسي" value={t.qualification}/>
<Row label="شغلانة تانية" value={t.otherJob}/><Row label="الرقم القومي" value={maskId(t.nationalId)}/>
<Row label="الإجازة" value={t.certified==="مجاز"?(t.ijaza||"مجاز"):"غير مجاز"}/>
<Row label="المجموعات" value={groups.map(g=>`${g.name} (${g.days.map(d=>DAY_NAMES[d]).join(" و")} ${g.time||""})`).join(" | ")}/>
<Row label="عدد طلابه" value={`${approved.filter(s=>groups.some(g=>g.id===s.groupId)).length} طالب`}/>
<Row label="الحضور" value={`${records.filter(a=>a.status==="حاضر").length} مرة`}/><Row label="الغياب" value={`${records.filter(a=>a.status==="غائب").length} مرة`}/>
<Row label="الإجازات" value={`${records.filter(a=>a.status==="إجازة").length} مرة`}/>
<Row label="الانصراف المسجل" value={`${deps.length} مرة${deps.at(-1)?` | آخر انصراف: ${deps.at(-1).date} ${deps.at(-1).departureTime}`:""}`}/>
<p style={{fontWeight:"bold"}}>حضور وانصراف النهارده: {todayText}</p>
<div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:7}}>
{["حاضر","غائب","إجازة"].map(status=>(<button key={status} style={{...(status==="حاضر"?S.button:status==="غائب"?S.danger:S.gold),margin:0,padding:10}}
onClick={()=>{add("teacherAttendance",{teacherId:t.id,status,arrivalTime:status==="حاضر"?nowTime():""});setMessage(`${titleOf(t)}: ${status} | ${todayText}`);}}>{status}</button>))}
<button style={{...S.gold,margin:0,padding:10}} onClick={()=>{add("teacherAttendance",{teacherId:t.id,status:"حاضر",departureTime:nowTime()});setMessage(`انصراف ${titleOf(t)}: ${nowTime()}`);}}>انصراف</button></div>
{records.slice().reverse().slice(0,5).map(a=>(<p key={a.id} style={{fontSize:14,borderBottom:"1px solid #f0e8d2",padding:"5px 0"}}>{a.date} | {a.status}{a.arrivalTime?` | حضور ${a.arrivalTime}`:""}{a.departureTime?` | انصراف ${a.departureTime}`:""}</p>))}
<p style={{fontWeight:"bold"}}>تعديل بياناته الشخصية:</p>
<input style={S.input} placeholder="تعديل اسم المعلم" value={form[`dbTName_${t.id}`]??t.name} onChange={e=>set(`dbTName_${t.id}`,e.target.value)}/>
{teacherFields(`dbTeacher_${t.id}_`,t)}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{update("teachers",t.id,{name:form[`dbTName_${t.id}`]??t.name,...teacherData(`dbTeacher_${t.id}_`,t)});setMessage(`اتحفظت بيانات ${titleOf(t)} ۞`);}}>حفظ بيانات المعلم</button>
<button style={{...S.danger,width:"100%",padding:12}} onClick={()=>{if(confirm(`تحذف ${titleOf(t)} نهائي؟ مجموعاته هتفضل موجودة من غير معلم لحد ما تسندها لغيره`)){remove("teachers",t.id);setMessage(`اتحذف ${t.name}`);}}}>حذف المعلم</button>
</div>);})}
{!db.teachers.length&&<div style={S.card}>لسه مفيش معلمين</div>}</div>)}

{!isAdmin&&myTeacher&&menu==="myProfile"&&(<div style={S.card}><h3>✦ بياناتي الشخصية</h3>
<p style={{color:"#5b6b62",fontSize:14}}>{titleOf(myTeacher)} | {myTeacher.phone}</p>{teacherFields("my_",myTeacher)}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{update("teachers",myTeacher.id,teacherData("my_",myTeacher));setMessage("اتحفظت بياناتك الشخصية ۞");}}>حفظ بياناتي</button>
<h4>مجموعاتي وأيامها</h4>{visibleGroups.map(g=>(<p key={g.id}>۞ <b>{g.name}</b> | {g.days.map(d=>DAY_NAMES[d]).join(" و")} {g.time||""} | {approved.filter(s=>s.groupId===g.id).length} طالب</p>))}
<h4>حضوري وانصرافي</h4><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7}}>
<button style={{...S.button,margin:0,padding:11}} onClick={()=>{add("teacherAttendance",{teacherId:myTeacher.id,status:"حاضر",arrivalTime:nowTime()});setMessage(`اتسجل حضورك ${nowTime()} ۞`);}}>تسجيل حضور</button>
<button style={{...S.gold,margin:0,padding:11}} onClick={()=>{add("teacherAttendance",{teacherId:myTeacher.id,status:"حاضر",departureTime:nowTime()});setMessage(`اتسجل انصرافك ${nowTime()} ۞`);}}>تسجيل انصراف</button></div>
{db.teacherAttendance.filter(a=>a.teacherId===myTeacher.id).slice().reverse().slice(0,7).map(a=>(<p key={a.id} style={{fontSize:14,borderBottom:"1px solid #f0e8d2",padding:"5px 0"}}>{a.date} | {a.status}{a.arrivalTime?` | حضور ${a.arrivalTime}`:""}{a.departureTime?` | انصراف ${a.departureTime}`:""}</p>))}</div>)}

{menu==="visits"&&(<div><h2>◷ مواعيد الزيارات</h2>
<p style={{color:"#5b6b62",fontSize:14}}>المدير يحدد مدة ظهور الزيارة ويعدل ويحذف، وتظهر للمعلمين والطلاب</p>
{pdfBtn("مواعيد الزيارات",["العنوان","الجهة","الزائر","التاريخ","الساعة","المكان","الهدف","لمين","تظهر لحد"],
db.visits.map(v=>[v.title,v.organizer,v.visitor,v.visitDate,v.visitTime,v.place,v.purpose,v.target==="مجموعة"?groupOf(v.groupId)?.name:v.target,v.expiresAt||"على طول"]))}
{isAdmin&&<div style={S.card}><h3>✦ {form.editCol==="visits"?"تعديل موعد الزيارة":"إضافة موعد زيارة"}</h3>
{select("visitOrganizer",["مدرسة النور","رعاية الحفظة","جهة أخرى"])}
{form.visitOrganizer==="جهة أخرى"&&input("visitOtherOrganizer","اسم الجهة التانية")}
{input("visitTitle","عنوان الزيارة")}{input("visitVisitor","اسم الزائر أو الوفد")}
<div style={S.grid2}><div>{input("visitDate","اليوم والتاريخ")}</div><div>{input("visitTime","الساعة")}</div></div>
{input("visitPlace","مكان الزيارة")}{input("visitPurpose","هدف الزيارة والملاحظات")}
{select("visitTarget",["الكل","المعلمين",...db.groups.map(g=>g.name)])}
{expiryInput("visitExpiresAt")}
<button style={{...S.gold,width:"100%",padding:12}} onClick={()=>{const target=form.visitTarget||"الكل",g=db.groups.find(x=>x.name===target);
saveItem("visits",{organizer:organizerOf("visitOrganizer","visitOtherOrganizer"),title:form.visitTitle||"",visitor:form.visitVisitor||"",visitDate:form.visitDate||"",visitTime:form.visitTime||"",place:form.visitPlace||"",purpose:form.visitPurpose||"",target:g?"مجموعة":target,groupId:g?g.id:0,expiresAt:form.visitExpiresAt||""},"اتسجل موعد الزيارة ◷");}}>{form.editCol==="visits"?"حفظ التعديل":"حفظ موعد الزيارة"}</button></div>}
{db.visits.slice().reverse().map(v=>(<div key={v.id} style={S.card}>
<div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:6}}><h3>{v.title}</h3><span style={S.badge}>{v.organizer}</span>{!stillShown(v)&&<span style={S.badge}>انتهى ظهورها</span>}</div>
<Row label="الزائر" value={v.visitor}/><Row label="اليوم والتاريخ" value={v.visitDate}/><Row label="الساعة" value={v.visitTime}/>
<Row label="المكان" value={v.place}/><Row label="الهدف" value={v.purpose}/>
<Row label="الزيارة لمين" value={v.target==="مجموعة"?groupOf(v.groupId)?.name:v.target}/>
<Row label="تظهر لحد" value={v.expiresAt||"على طول"}/>
{isAdmin&&<><button style={S.gold} onClick={()=>startEdit("visits",v,{visitOrganizer:["مدرسة النور","رعاية الحفظة"].includes(v.organizer)?v.organizer:"جهة أخرى",visitOtherOrganizer:v.organizer,visitTitle:v.title,visitVisitor:v.visitor,visitDate:v.visitDate,visitTime:v.visitTime,visitPlace:v.place,visitPurpose:v.purpose,visitTarget:v.target==="مجموعة"?groupOf(v.groupId)?.name:v.target,visitExpiresAt:v.expiresAt})}>تعديل</button>
<button style={S.danger} onClick={()=>remove("visits",v.id)}>حذف الزيارة</button></>}</div>))}
{!db.visits.length&&<div style={S.card}>لسه مفيش مواعيد زيارات</div>}</div>)}

{menu==="events"&&(<div><h2>✦ الرحلات والحفلات</h2>
<p style={{color:"#5b6b62",fontSize:14}}>المدير، والمعلمين بسماح المدير، يضيفوا ويعدلوا ويحذفوا ويحددوا مدة الظهور</p>
{pdfBtn("الرحلات والحفلات",["النوع","الاسم","الجهة","التاريخ","الساعة","المكان","الاشتراك","لمين","المسجلين","تظهر لحد"],
db.events.map(ev=>[ev.type,ev.title,ev.organizer,ev.eventDate,ev.eventTime,ev.place,ev.fee||"بدون اشتراك",ev.target==="مجموعة"?groupOf(ev.groupId)?.name:"الكل",db.eventSignups.filter(x=>x.eventId===ev.id).length,ev.expiresAt||"على طول"]))}
{canEvents&&<div style={S.card}><h3>✦ {form.editCol==="events"?"تعديل رحلة أو حفلة":"إضافة رحلة أو حفلة"}</h3>
{select("eventType",["رحلة","حفلة"])}{select("eventOrganizer",["مدرسة النور","رعاية الحفظة","جهة أخرى"])}
{form.eventOrganizer==="جهة أخرى"&&input("eventOtherOrganizer","اسم الجهة التانية")}
{input("eventTitle","اسم الرحلة أو الحفلة")}
<div style={S.grid2}><div>{input("eventDate","اليوم والتاريخ")}</div><div>{input("eventTime","الساعة")}</div></div>
{input("eventPlace","المكان ونقطة التجمع")}
<div style={S.grid2}><div>{input("eventFee","الاشتراك إن وجد")}</div><div>{input("eventSeats","عدد الأماكن","number")}</div></div>
{input("eventNotes","ملاحظات")}{select("eventTarget",["الكل",...db.groups.map(g=>g.name)])}
{expiryInput("eventExpiresAt")}
<button style={{...S.gold,width:"100%",padding:12}} onClick={()=>{const target=form.eventTarget||"الكل",g=db.groups.find(x=>x.name===target);
saveItem("events",{type:form.eventType||"رحلة",organizer:organizerOf("eventOrganizer","eventOtherOrganizer"),title:form.eventTitle||"",eventDate:form.eventDate||"",eventTime:form.eventTime||"",place:form.eventPlace||"",fee:form.eventFee||"",seats:Number(form.eventSeats||0),notes:form.eventNotes||"",target:g?"مجموعة":target,groupId:g?g.id:0,expiresAt:form.eventExpiresAt||""},"اتضافت في قائمة الرحلات والحفلات ✦");}}>{form.editCol==="events"?"حفظ التعديل":"حفظ في القائمة"}</button></div>}
{db.events.slice().reverse().map(ev=>{const signups=db.eventSignups.filter(x=>x.eventId===ev.id);return(
<div key={ev.id} style={S.card}><div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:6}}>
<h3>{ev.type==="رحلة"?"✦":"۩"} {ev.title}</h3><span style={S.badge}>{ev.type}</span><span style={S.badge}>{ev.organizer}</span>{!stillShown(ev)&&<span style={S.badge}>انتهى ظهورها</span>}</div>
<Row label="اليوم والتاريخ" value={ev.eventDate}/><Row label="الساعة" value={ev.eventTime}/><Row label="المكان" value={ev.place}/>
<Row label="الاشتراك" value={ev.fee||"بدون اشتراك"}/><Row label="لمين" value={ev.target==="مجموعة"?groupOf(ev.groupId)?.name:"المدرسة كلها"}/>
<Row label="المسجلين" value={`${signups.length}${ev.seats?` من ${ev.seats}`:""}`}/><Row label="تظهر لحد" value={ev.expiresAt||"على طول"}/>{ev.notes&&<p>{ev.notes}</p>}
{signups.map(x=>(<p key={x.id} style={{fontSize:14,borderBottom:"1px solid #f0e8d2",padding:"5px 0"}}>۞ {studentOf(x.studentId)?.name||x.name} | {x.date}
{canEvents&&<button style={S.danger} onClick={()=>remove("eventSignups",x.id)}>إلغاء</button>}</p>))}
{canEvents&&<><button style={S.gold} onClick={()=>startEdit("events",ev,{eventType:ev.type,eventOrganizer:["مدرسة النور","رعاية الحفظة"].includes(ev.organizer)?ev.organizer:"جهة أخرى",eventOtherOrganizer:ev.organizer,eventTitle:ev.title,eventDate:ev.eventDate,eventTime:ev.eventTime,eventPlace:ev.place,eventFee:ev.fee,eventSeats:ev.seats,eventNotes:ev.notes,eventTarget:ev.target==="مجموعة"?groupOf(ev.groupId)?.name:"الكل",eventExpiresAt:ev.expiresAt})}>تعديل</button>
<button style={S.danger} onClick={()=>remove("events",ev.id)}>حذف من القائمة</button></>}</div>);})}
{!db.events.length&&<div style={S.card}>لسه مفيش رحلات ولا حفلات في القائمة</div>}</div>)}

{menu==="session"&&(<div style={S.card}><h3>◉ الحضور والتسميع</h3>
{groupSelect("sessionGroup",visibleGroups)}<label style={{fontWeight:"bold"}}>تاريخ الحلقة</label>
<input style={S.input} type="date" value={sessionDateISO} onChange={e=>set("sessionDate",e.target.value)}/>
<div style={{background:C.cream,border:"1px solid #c9b98a",borderRadius:14,padding:11,textAlign:"center",marginBottom:10}}>
<b style={{fontSize:17}}>{sessionDateText}</b>{sessionGroup&&<div style={{fontSize:14}}>{sessionGroup.days.includes(sessionDate.getDay())?`يوم حلقة ${sessionGroup.name} ${sessionGroup.time||""}`:`تنبيه: أيامها ${sessionGroup.days.map(d=>DAY_NAMES[d]).join(" و")}`}</div>}</div>
{groupDates.length>0&&<div><p style={{fontWeight:"bold"}}>أيام حلقة {sessionGroup.name} بالتواريخ:</p>
{groupDates.map(d=>(<button key={isoOf(d)} style={isoOf(d)===sessionDateISO?S.gold:S.button} onClick={()=>set("sessionDate",isoOf(d))}>{dateTextOf(d)}</button>))}</div>}
{sessionGroup&&<div style={{marginTop:8}}>
<label style={{margin:6}}><input type="checkbox" checked={sessionGroup.hasAhkam!==false} onChange={e=>update("groups",sessionGroup.id,{hasAhkam:e.target.checked})}/> عليها أحكام</label>
<label style={{margin:6}}><input type="checkbox" checked={sessionGroup.hasTarbawi!==false} onChange={e=>update("groups",sessionGroup.id,{hasTarbawi:e.target.checked})}/> عليها تربوي</label></div>}
{pdfBtn(`حضور ودرجات ${sessionGroup?.name||""} ${sessionDateText}`,["الطالب","الحضور","السورة","التقدير","حفظ","مراجعة","تربوية","أحكام","ملاحظة"],
sessionStudents.map(s=>{const att=db.attendance.filter(a=>a.studentId===s.id&&a.date===sessionDateText).at(-1),rec=db.recitations.filter(r=>r.studentId===s.id&&r.date===sessionDateText).at(-1),gr=db.evaluations.filter(e=>e.studentId===s.id&&e.date===sessionDateText).at(-1);
return[s.name,att?.status,rec?.surah,rec?.grade,gr?.memorization,gr?.review,gr?.behavior,gr?.ahkam,gr?.notes];}))}
{sessionStudents.map(s=>{
const att=db.attendance.filter(a=>a.studentId===s.id&&a.date===sessionDateText).at(-1),
dep=db.departures.filter(d=>d.studentId===s.id&&d.date===sessionDateText).at(-1),
gr=db.evaluations.filter(e=>e.studentId===s.id&&e.date===sessionDateText).at(-1);
return(<div key={s.id} style={{border:"1px solid #e3ddcf",borderRadius:16,padding:13,marginTop:12,background:"#fffdf7"}}>
<div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:6,alignItems:"center"}}>
<b style={{fontSize:18}}>{s.name}</b><span style={{fontSize:13}}>{s.age} سنة | {rankOf(s)} | {s.juz} جزء</span>
{att&&<span style={S.badge}>{att.status}</span>}{dep&&<span style={S.badge}>انصرف {dep.time}</span>}
{gr&&<span style={S.badge}>حفظ {gr.memorization}/10 | مراجعة {gr.review}/10</span>}</div>
<div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:7,margin:"9px 0"}}>
{["حاضر","غائب","معتذر"].map(status=>(<button key={status} style={{...(status==="حاضر"?S.button:status==="غائب"?S.danger:S.gold),margin:0,padding:11}}
onClick={()=>{add("attendance",{studentId:s.id,groupId:sessionGroupId,status,date:sessionDateText,time:nowTime()});setMessage(`${s.name}: ${status} | ${sessionDateText}`);}}>{status}</button>))}
<button style={{...S.gold,margin:0,padding:11}} onClick={()=>{add("departures",{studentId:s.id,groupId:sessionGroupId,date:sessionDateText,time:nowTime()});setMessage(`انصراف ${s.name}: ${nowTime()}`);}}>انصراف</button></div>
<div style={S.grid2}>
<select style={S.input} value={form[`surah_${s.id}`]||SURAHS[0]} onChange={e=>set(`surah_${s.id}`,e.target.value)}>{SURAHS.map(x=><option key={x}>{x}</option>)}</select>
<select style={S.input} value={form[`grade_${s.id}`]||"ممتاز"} onChange={e=>set(`grade_${s.id}`,e.target.value)}>{["يحتاج إعادة","جيد","جيد جدا","ممتاز"].map(x=><option key={x}>{x}</option>)}</select>
<input style={S.input} placeholder="الحفظ /10" type="number" min="0" max="10" value={form[`mem_${s.id}`]||""} onChange={e=>set(`mem_${s.id}`,e.target.value)}/>
<input style={S.input} placeholder="المراجعة /10" type="number" min="0" max="10" value={form[`rev_${s.id}`]||""} onChange={e=>set(`rev_${s.id}`,e.target.value)}/>
{sessionGroup?.hasTarbawi!==false&&<input style={S.input} placeholder="التربوية /10" type="number" min="0" max="10" value={form[`beh_${s.id}`]||""} onChange={e=>set(`beh_${s.id}`,e.target.value)}/>}
{sessionGroup?.hasAhkam!==false&&<input style={S.input} placeholder="الأحكام /10" type="number" min="0" max="10" value={form[`ahk_${s.id}`]||""} onChange={e=>set(`ahk_${s.id}`,e.target.value)}/>}</div>
<input style={S.input} placeholder="ملاحظة على الطالب" value={form[`note_${s.id}`]||""} onChange={e=>set(`note_${s.id}`,e.target.value)}/>
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{
add("recitations",{studentId:s.id,groupId:sessionGroupId,date:sessionDateText,surah:form[`surah_${s.id}`]||SURAHS[0],grade:form[`grade_${s.id}`]||"ممتاز",notes:form[`note_${s.id}`]||""});
add("evaluations",{studentId:s.id,date:sessionDateText,memorization:Math.min(10,Number(form[`mem_${s.id}`]||0)),review:Math.min(10,Number(form[`rev_${s.id}`]||0)),behavior:Math.min(10,Number(form[`beh_${s.id}`]||10)),ahkam:Math.min(10,Number(form[`ahk_${s.id}`]||0)),notes:form[`note_${s.id}`]||""});
setMessage(`اتسجل ${s.name} بتاريخ ${sessionDateText} ۞`);}}>حفظ التسميع والدرجات</button>
{quickWa(s)}</div>);})}</div>)}

{menu==="requests"&&(<div style={S.card}><h3>✉ طلبات الانضمام</h3>
{(isAdmin?pending:pending.filter(s=>visibleGroups.some(g=>g.id===s.groupId))).map(s=>(
<div key={s.id} style={{borderBottom:"1px solid #e5d9b8",padding:"10px 0"}}><p><b>{s.name}</b> | {s.phone} | {s.age} سنة | حافظ {s.juz} جزء</p>
{groupSelect(`reqGroup_${s.id}`,visibleGroups)}
<button style={S.button} onClick={()=>update("students",s.id,{status:"approved",groupId:Number(form[`reqGroup_${s.id}`]||s.groupId)})}>قبول وربطه بالمجموعة</button>
<button style={S.danger} onClick={()=>update("students",s.id,{status:"rejected"})}>رفض</button></div>))}
{!pending.length&&<p>مفيش طلبات مستنية ۞</p>}</div>)}

{menu==="students"&&(<div style={S.card}><h3>☰ {isAdmin?"إدارة الطلاب":"طلاب مجموعتي"}</h3>
{input("newName","اسم طالب جديد")}{input("newPhone","رقم ولي الأمر","tel")}
<div style={S.grid2}><div>{input("newAge","العمر","number")}</div><div>{input("newJuz","الأجزاء","number")}</div></div>
{input("newAddress","محل سكن الطالب")}{input("newGuardianJob","شغل ولي الأمر")}
{groupSelect("newGroupId",visibleGroups)}{passInput("newPassword","كلمة مرور الطالب")}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>addStudent("new")}>✦ إضافة طالب</button><hr/>
{input("searchStudent","ابحث بالاسم أو رقم التليفون")}
{(isAdmin?db.students:visibleStudents).filter(s=>!form.searchStudent||s.name.includes(form.searchStudent)||s.phone.includes(form.searchStudent)).map(s=>{
const r=regOf(s,db),g=groupOf(s.groupId);return(
<div key={s.id} style={{borderBottom:"1px solid #e5d9b8",padding:"10px 0"}}>
<p><b>{s.name}</b> | {s.age} سنة | {s.phone} | {s.password}</p>
<p style={{fontSize:14}}>{g?.name||"بدون مجموعة"} | {g?g.days.map(d=>DAY_NAMES[d]).join(" و"):""} | المعلم: {titleOf(teacherOf(g?.teacherId))||"—"} | {s.juz} جزء | {r.regular?"منتظم":"غير منتظم"}</p>
<input style={S.input} placeholder="تعديل اسم الطالب" value={form[`editName_${s.id}`]??s.name} onChange={e=>set(`editName_${s.id}`,e.target.value)}/>
{groupSelect(`move_${s.id}`,visibleGroups)}
<button style={S.button} onClick={()=>{update("students",s.id,{name:form[`editName_${s.id}`]??s.name,groupId:Number(form[`move_${s.id}`]||s.groupId),status:"approved"});setMessage(`اتحفظت بيانات ${s.name} ۞`);}}>حفظ التعديل والنقل</button>
<button style={S.button} onClick={()=>update("students",s.id,{juz:Math.min(30,s.juz+1)})}>جزء حفظ</button>
{quickWa(s)}<button style={S.danger} onClick={()=>{if(confirm(`حذف ${s.name} نهائيا؟`))remove("students",s.id);}}>حذف الطالب</button></div>);})}</div>)}

{menu==="certificates"&&(<div><div style={S.card}><h3>۩ شهادات تكريم</h3>{studentSelect("certStudent")}
{select("certType",["شهادة تكريم","شهادة تقدير","شهادة تفوق","شهادة إتمام جزء","شهادة ختم القرآن","شهادة حسن سلوك","شهادة انتظام في الحضور"])}
{input("certReason","سبب التكريم")}
{certStudent&&<><Certificate student={certStudent} group={certGroup} teacherName={titleOf(teacherOf(certGroup?.teacherId))} type={certType} reason={certReason}/>
<button style={S.button} onClick={()=>saveItem("certificates",{studentId:certStudent.id,type:certType,reason:certReason,groupId:certStudent.groupId},"اتسجلت الشهادة ۩")}>{form.editCol==="certificates"?"حفظ تعديل الشهادة":"حفظ الشهادة في القائمة"}</button>
<button style={S.gold} onClick={()=>printCert(certStudent,certType,certReason)}>طباعة / حفظ الشهادة PDF</button>
<a href={wa(certStudent.phone,`السلام عليكم، نبارك للطالب ${certStudent.name} حصوله على ${certType} من مدرسة النور ۞`)} target="_blank" rel="noreferrer"><button style={S.button}>إخبار ولي الأمر واتساب</button></a></>}</div>
<div style={S.card}><h3>▣ الشهادات المحفوظة</h3>
{pdfBtn("الشهادات المحفوظة",["الطالب","المجموعة","نوع الشهادة","سبب التكريم","التاريخ"],
db.certificates.filter(c=>isAdmin||visibleStudents.some(s=>s.id===c.studentId)).map(c=>[studentOf(c.studentId)?.name,groupOf(c.groupId)?.name,c.type,c.reason,c.date]))}
{db.certificates.filter(c=>isAdmin||visibleStudents.some(s=>s.id===c.studentId)).slice().reverse().map(c=>(
<div key={c.id} style={{borderBottom:"1px solid #e5d9b8",padding:"9px 0"}}>
<p><b>{c.type}</b> | {studentOf(c.studentId)?.name} | {groupOf(c.groupId)?.name||""} | {c.date}</p><p style={{fontSize:14}}>{c.reason}</p>
<button style={S.gold} onClick={()=>startEdit("certificates",c,{certStudent:c.studentId,certType:c.type,certReason:c.reason})}>تعديل</button>
<button style={S.danger} onClick={()=>remove("certificates",c.id)}>حذف</button>
<button style={S.button} onClick={()=>{const st=studentOf(c.studentId);if(st)printCert(st,c.type,c.reason);}}>طباعة PDF</button>
</div>))}
{!db.certificates.length&&<p>لسه مفيش شهادات محفوظة</p>}</div></div>)}

{menu==="homework"&&(<div style={S.card}><h3>❦ واجب حفظ ومراجعة</h3>{studentSelect()}
<div style={S.grid2}><div>{input("hwMemorization","الحفظ الجديد")}</div><div>{input("hwReview","المراجعة")}</div></div>{input("hwNotes","ملاحظة")}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{add("homework",{studentId:targetId(),memorization:form.hwMemorization||"",review:form.hwReview||"",notes:form.hwNotes||""});setMessage("اتنزل الواجب ۞");}}>تنزيل الواجب</button></div>)}

{menu==="voice"&&(<div><div style={S.card}><h3>◎ {form.editCol==="voiceNotes"?"تعديل تسجيل صوتي":"تسجيلات صوتية"}</h3>
<p style={{fontSize:14,color:"#5b6b62"}}>حدد الريكورد يفضل ظاهر للطلاب لحد امتى، وبعدها يختفي لوحده</p>
{input("voiceTitle","عنوان التسجيل")}
{select("voiceKind",["قراءة الجديد","تصحيح أخطاء","مراجعة","موعظة قصيرة"])}
{select("voiceTarget",["الكل",...visibleGroups.map(g=>g.name),...visibleStudents.map(s=>s.name)])}
{input("voiceLink","لينك تسجيل Google Drive")}
{expiryInput("voiceExpiresAt")}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{const target=form.voiceTarget||"الكل",st=visibleStudents.find(s=>s.name===target),g=visibleGroups.find(x=>x.name===target);
saveItem("voiceNotes",{title:form.voiceTitle||"",kind:form.voiceKind||"قراءة الجديد",link:form.voiceLink||"",studentId:st?st.id:0,groupId:g?g.id:0,expiresAt:form.voiceExpiresAt||""},"اتبعت التسجيل ۞");}}>{form.editCol==="voiceNotes"?"حفظ التعديل":"إرسال التسجيل"}</button></div>
<div style={S.card}><h3>▣ التسجيلات المرسلة</h3>
{db.voiceNotes.filter(v=>isAdmin||v.groupId===0||visibleGroups.some(g=>g.id===v.groupId)||visibleStudents.some(s=>s.id===v.studentId)).slice().reverse().map(v=>(
<div key={v.id} style={{borderBottom:"1px solid #e5d9b8",padding:"9px 0"}}>
<p><b>{v.kind}: {v.title}</b> ({v.date}) {!stillShown(v)&&<span style={S.badge}>انتهى ظهوره</span>}</p>
<p style={{fontSize:14}}>لمين: {v.studentId?studentOf(v.studentId)?.name:v.groupId?groupOf(v.groupId)?.name:"الكل"} | يظهر لحد: {v.expiresAt||"على طول"}</p>
<audio controls style={{width:"100%"}} src={audioLink(v.link)}/>
<button style={S.gold} onClick={()=>startEdit("voiceNotes",v,{voiceTitle:v.title,voiceKind:v.kind,voiceLink:v.link,voiceTarget:v.studentId?studentOf(v.studentId)?.name:v.groupId?groupOf(v.groupId)?.name:"الكل",voiceExpiresAt:v.expiresAt})}>تعديل</button>
<button style={S.danger} onClick={()=>remove("voiceNotes",v.id)}>حذف</button></div>))}
{!db.voiceNotes.length&&<p>لسه مفيش تسجيلات</p>}</div></div>)}

{menu==="quiz"&&(<div><div style={S.card}><h3>؟ {form.editCol==="quiz"?"تعديل سؤال مسابقة":"سؤال مسابقة"}</h3>
<p style={{fontSize:14,color:"#5b6b62"}}>المسابقة العامة للمدير بس، والخاصة بمجموعة لمعلم المجموعة، وكل مسابقة ليها مدة ظهور</p>
{pdfBtn("المسابقات",["السؤال","النوع","النقط","الإجابة الصح","تظهر لحد","التاريخ"],
db.quiz.filter(q=>canManageQuiz(q)||isAdmin).map(q=>[q.question,!q.scope||q.scope==="عام"?"عامة":`خاصة: ${groupOf(Number(q.scope))?.name||""}`,q.points,q.answer,q.expiresAt||"على طول",q.date]))}
{canQuiz&&<><select style={S.input} value={form.quizScope||(isAdmin?"عام":String(visibleGroups[0]?.id||""))} onChange={e=>set("quizScope",e.target.value)}>
{isAdmin&&<option value="عام">مسابقة عامة للمدرسة كلها</option>}
{visibleGroups.map(g=>(<option key={g.id} value={g.id}>خاصة: {g.name}</option>))}</select>
{input("question","السؤال")}
<div style={S.grid2}><div>{input("option1","الاختيار الأول")}</div><div>{input("option2","الاختيار التاني")}</div>
<div>{input("option3","الاختيار التالت")}</div><div>{input("points","النقط","number")}</div></div>
{input("answer","الإجابة الصح زي الاختيار بالظبط")}
{expiryInput("quizExpiresAt")}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{
const scope=form.quizScope||(isAdmin?"عام":String(visibleGroups[0]?.id||"عام"));
if(scope==="عام"&&!isAdmin)return setMessage("المسابقة العامة للمدير بس");
saveItem("quiz",{question:form.question||"",option1:form.option1||"",option2:form.option2||"",option3:form.option3||"",answer:form.answer||"",points:Number(form.points||10),scope,groupId:scope==="عام"?0:Number(scope),expiresAt:form.quizExpiresAt||""},"اتنشر سؤال المسابقة ؟");}}>{form.editCol==="quiz"?"حفظ التعديل":"نشر السؤال"}</button></>}</div>
<div style={S.card}><h3>▣ أسئلة المسابقات</h3>
{db.quiz.slice().reverse().map(q=>(
<div key={q.id} style={{borderBottom:"1px solid #e5d9b8",padding:"9px 0"}}>
<p><b>{q.question}</b> ({q.points} نقطة) <span style={S.badge}>{!q.scope||q.scope==="عام"?"عامة":`خاصة: ${groupOf(Number(q.scope))?.name||""}`}</span>{!stillShown(q)&&<span style={S.badge}>انتهى ظهورها</span>}</p>
<p style={{fontSize:14}}>{q.option1} | {q.option2} | {q.option3} | الصح: {q.answer} | تظهر لحد: {q.expiresAt||"على طول"}</p>
{canManageQuiz(q)&&<><button style={S.gold} onClick={()=>startEdit("quiz",q,{quizScope:q.scope||"عام",question:q.question,option1:q.option1,option2:q.option2,option3:q.option3,answer:q.answer,points:q.points,quizExpiresAt:q.expiresAt})}>تعديل</button>
<button style={S.danger} onClick={()=>remove("quiz",q.id)}>حذف</button></>}
</div>))}
{!db.quiz.length&&<p>لسه مفيش مسابقات</p>}</div></div>)}

{menu==="board"&&(<div><div style={S.card}><h3>✒ {form.editCol==="board"?"تعديل درس السبورة":"سبورة المعلم"}</h3>
<p style={{fontSize:14,color:"#5b6b62"}}>حدد الدرس يفضل ظاهر لحد امتى، وبعدها يختفي وتنزل غيره مكانه</p>
{input("boardTitle","عنوان الدرس")}{input("boardBody","شرح الدرس")}
{input("boardLink","لينك شرح أو فيديو إن وجد")}
{select("boardTarget",["الكل",...visibleGroups.map(g=>g.name)])}
{expiryInput("boardExpiresAt")}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{const target=form.boardTarget||"الكل",g=visibleGroups.find(x=>x.name===target);
saveItem("board",{title:form.boardTitle||"",body:form.boardBody||"",link:form.boardLink||"",groupId:g?g.id:0,expiresAt:form.boardExpiresAt||""},"اتنشر درس السبورة ✒");}}>{form.editCol==="board"?"حفظ التعديل":"نشر على السبورة"}</button></div>
<div style={S.card}><h3>▣ دروس السبورة</h3>
{db.board.filter(b=>isAdmin||b.groupId===0||visibleGroups.some(g=>g.id===b.groupId)).slice().reverse().map(b=>(
<div key={b.id} style={{borderBottom:"1px solid #e5d9b8",padding:"9px 0"}}>
<p><b>{b.title}</b> ({b.date}) <span style={S.badge}>{b.groupId?groupOf(b.groupId)?.name:"الكل"}</span>{!stillShown(b)&&<span style={S.badge}>انتهى ظهوره</span>}</p>
<p>{b.body}</p>{b.link&&<a href={b.link} target="_blank" rel="noreferrer">افتح الشرح</a>}
<p style={{fontSize:14}}>يظهر لحد: {b.expiresAt||"على طول"}</p>
<button style={S.gold} onClick={()=>startEdit("board",b,{boardTitle:b.title,boardBody:b.body,boardLink:b.link,boardTarget:b.groupId?groupOf(b.groupId)?.name:"الكل",boardExpiresAt:b.expiresAt})}>تعديل</button>
<button style={S.danger} onClick={()=>remove("board",b.id)}>حذف</button></div>))}
{!db.board.length&&<p>لسه مفيش دروس على السبورة</p>}</div></div>)}

{menu==="messages"&&(<div style={S.card}><h3>✉ الرسائل</h3>{studentSelect()}
{db.messages.filter(m=>m.studentId===targetId()).slice().reverse().map(m=>(<p key={m.id}><b>{m.sender==="student"?studentOf(m.studentId)?.name:"أنا"}:</b> {m.body} <span style={{fontSize:12,color:"#5b6b62"}}>{m.date}</span></p>))}
{input("teacherMessage","ابعت رسالة للطالب")}
<button style={S.button} onClick={()=>{if(form.teacherMessage)add("messages",{sender:"teacher",studentId:targetId(),groupId:studentOf(targetId())?.groupId||0,body:form.teacherMessage});set("teacherMessage","");}}>إرسال</button></div>)}

{menu==="announcements"&&(<div><div style={S.card}><h3>۩ {form.editCol==="announcements"?"تعديل إعلان أو امتحان":"إعلانات وامتحانات"}</h3>
<p style={{fontSize:14,color:"#5b6b62"}}>المدير، والمعلمين بسماح المدير، يضيفوا ويعدلوا ويحذفوا ويحددوا مدة الظهور</p>
{pdfBtn("الإعلانات والامتحانات",["النوع","العنوان","التفاصيل","الموعد","لمين","يظهر لحد","التاريخ"],
db.announcements.map(a=>[a.examType||"إعلان",a.title,a.body,a.examDate,a.target==="مجموعة"?groupOf(a.groupId)?.name:a.target,a.expiresAt||"على طول",a.date]))}
{canAnn&&<>{select("annKind",["إعلان","امتحان حفظ","امتحان مراجعة","امتحان أحكام","مسابقة قرآنية"])}
{input("annTitle","عنوان الإعلان أو الامتحان")}{input("annBody","التفاصيل")}
{input("annExamDate","موعد الامتحان إن وجد")}
{select("annTarget",["الكل","المعلمين",...visibleGroups.map(g=>g.name)])}
{expiryInput("annExpiresAt")}
<button style={{...S.gold,width:"100%",padding:12}} onClick={()=>{const target=form.annTarget||"الكل",g=visibleGroups.find(x=>x.name===target),kind=form.annKind||"إعلان";
saveItem("announcements",{examType:kind==="إعلان"?"":kind,title:form.annTitle||"",body:form.annBody||"",examDate:form.annExamDate||"",target:g?"مجموعة":target,groupId:g?g.id:0,expiresAt:form.annExpiresAt||""},"اتنشر الإعلان ۩");}}>{form.editCol==="announcements"?"حفظ التعديل":"نشر"}</button></>}</div>
<div style={S.card}><h3>▣ الإعلانات والامتحانات المنشورة</h3>
{db.announcements.slice().reverse().map(a=>(
<div key={a.id} style={{borderBottom:"1px solid #e5d9b8",padding:"9px 0"}}>
<p><b>{a.examType?`${a.examType}: `:"إعلان: "}{a.title}</b> ({a.date}){!stillShown(a)&&<span style={S.badge}>انتهى ظهوره</span>}</p>
<p>{a.body}</p>{a.examDate&&<p style={{fontWeight:"bold"}}>◷ الموعد: {a.examDate}</p>}
<p style={{fontSize:14}}>لمين: {a.target==="مجموعة"?groupOf(a.groupId)?.name:a.target} | يظهر لحد: {a.expiresAt||"على طول"}</p>
{canAnn&&<><button style={S.gold} onClick={()=>startEdit("announcements",a,{annKind:a.examType||"إعلان",annTitle:a.title,annBody:a.body,annExamDate:a.examDate,annTarget:a.target==="مجموعة"?groupOf(a.groupId)?.name:a.target,annExpiresAt:a.expiresAt})}>تعديل</button>
<button style={S.danger} onClick={()=>remove("announcements",a.id)}>حذف</button></>}
</div>))}
{!db.announcements.length&&<p>لسه مفيش إعلانات</p>}</div></div>)}

{isAdmin&&menu==="documents"&&(<div style={S.card}><h3>▣ رفع مستندات الأحكام والتربوي</h3>
{input("docTitle","عنوان المستند")}{select("docKind",["أحكام","تربوي"])}
<input style={S.input} type="file" onChange={uploadDoc}/>
<p style={{fontSize:14}}>المستند بيظهر للطالب حسب مجموعته عليها أحكام أو تربوي ولا لأ</p>{docsCard(null)}</div>)}

{isAdmin&&menu==="manage"&&(<div>
<div style={S.card}><h3>⚙ سماح المعلمين</h3>
<p style={{fontSize:14,color:"#5b6b62"}}>افتح أو اقفل للمعلمين الإضافة والتعديل والحذف في كل قسم</p>
{[["events","الرحلات والحفلات"],["announcements","الإعلانات والامتحانات"],["quiz","المسابقات"]].map(([k,label])=>(
<label key={k} style={{display:"block",padding:6,fontWeight:"bold"}}>
<input type="checkbox" checked={db.permissions?.[k]!==false}
onChange={e=>setDb(d=>({...d,permissions:{...d.permissions,[k]:e.target.checked}}))}/> {label}</label>))}</div>
<div style={S.card}><h3>⚙ إضافة معلم</h3>{input("teacherName","اسم المعلم")}{input("teacherPhone","رقم التليفون","tel")}
<select style={S.input} value={form.teacherGender||"ذكر"} onChange={e=>set("teacherGender",e.target.value)}><option>ذكر</option><option>أنثى</option></select>
{passInput("teacherPassword","كلمة سر المعلم")}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{
if(!form.teacherName)return setMessage("اكتب اسم المعلم");
add("teachers",{name:norm(form.teacherName),phone:form.teacherPhone||"",password:form.teacherPassword||"1234",gender:form.teacherGender||"ذكر",certified:"غير مجاز",residence:"",qualification:"",otherJob:"",nationalId:"",ijaza:""});
set("teacherName","");setMessage("اتضاف المعلم ۞");}}>إضافة المعلم</button>
{db.teachers.map(t=>(<p key={t.id}>{titleOf(t)} | {t.phone}
<button style={S.danger} onClick={()=>{if(confirm(`حذف ${titleOf(t)}؟`))remove("teachers",t.id);}}>حذف</button></p>))}</div>
<div style={S.card}><h3>⚙ {form.editCol==="groups"?"تعديل مجموعة":"إضافة مجموعة"}</h3>
{input("groupName","اسم المجموعة")}{input("groupTime","ميعاد الحلقة")}
<select style={S.input} value={form.groupTeacher||db.teachers[0]?.id||""} onChange={e=>set("groupTeacher",Number(e.target.value))}>
{db.teachers.map(t=>(<option key={t.id} value={t.id}>{titleOf(t)}</option>))}</select>
<div>{DAY_NAMES.map((d,i)=>(<label key={d} style={{margin:6,display:"inline-block"}}>
<input type="checkbox" checked={(form.groupDays||[]).includes(i)}
onChange={e=>set("groupDays",e.target.checked?[...(form.groupDays||[]),i]:(form.groupDays||[]).filter(x=>x!==i))}/> {d}</label>))}</div>
<label style={{margin:6}}><input type="checkbox" checked={form.groupAhkam!==false} onChange={e=>set("groupAhkam",e.target.checked)}/> عليها أحكام</label>
<label style={{margin:6}}><input type="checkbox" checked={form.groupTarbawi!==false} onChange={e=>set("groupTarbawi",e.target.checked)}/> عليها تربوي</label>
<button style={{...S.gold,width:"100%",padding:12}} onClick={()=>{
if(!form.groupName)return setMessage("اكتب اسم المجموعة");
saveItem("groups",{name:form.groupName,time:form.groupTime||"",teacherId:Number(form.groupTeacher||db.teachers[0]?.id||0),days:form.groupDays||[],hasAhkam:form.groupAhkam!==false,hasTarbawi:form.groupTarbawi!==false},"اتضافت المجموعة ۞");}}>{form.editCol==="groups"?"حفظ تعديل المجموعة":"إضافة المجموعة"}</button>
{db.groups.map(g=>(<div key={g.id} style={{borderBottom:"1px solid #e5d9b8",padding:"8px 0"}}>
<p><b>{g.name}</b> | {titleOf(teacherOf(g.teacherId))} | {g.days.map(d=>DAY_NAMES[d]).join(" و")} {g.time||""} | {approved.filter(s=>s.groupId===g.id).length} طالب</p>
<button style={S.gold} onClick={()=>startEdit("groups",g,{groupName:g.name,groupTime:g.time,groupTeacher:g.teacherId,groupDays:g.days,groupAhkam:g.hasAhkam!==false,groupTarbawi:g.hasTarbawi!==false})}>تعديل</button>
<button style={S.danger} onClick={()=>{if(confirm(`حذف مجموعة ${g.name}؟`))remove("groups",g.id);}}>حذف</button></div>))}</div>
<div style={S.card}><h3>⚙ تغيير كلمة سر المدير</h3>{passInput("newAdminPassword","كلمة السر الجديدة")}
<button style={{...S.gold,width:"100%",padding:12}} onClick={()=>{
if(!form.newAdminPassword||form.newAdminPassword.length<4)return setMessage("اكتب كلمة سر 4 حروف على الأقل");
setDb(d=>({...d,adminPassword:form.newAdminPassword}));setMessage("اتغيرت كلمة سر المدير ۞");}}>حفظ كلمة السر الجديدة</button></div>
</div>)}

{isAdmin&&menu==="meet"&&(<div style={S.card}><h3>▣ الحلقة الأونلاين</h3>
{input("meetLinkInput","لينك الحلقة الأونلاين")}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{setDb(d=>({...d,meetLink:form.meetLinkInput||""}));setMessage("اتحفظ لينك الحلقة ۞");}}>حفظ اللينك</button>
{db.meetLink&&<p>اللينك الحالي: <a href={db.meetLink} target="_blank" rel="noreferrer">{db.meetLink}</a></p>}</div>)}
</>}
{tab==="messages"&&(<div style={S.card}><h2>✉ الرسائل</h2>
{db.messages.slice().reverse().slice(0,30).map(m=>(<p key={m.id}><b>{m.sender==="student"?studentOf(m.studentId)?.name:"المعلم"}:</b> {m.body} <span style={{fontSize:12,color:"#5b6b62"}}>{m.date}</span></p>))}
<button style={S.button} onClick={()=>{setTab("home");setMenu("messages");}}>افتح رسائل الطلاب</button></div>)}
{tab==="mushaf"&&mushafTab}{tab==="adhkar"&&adhkarTab}
{tab==="more"&&(<div style={S.card}><h2>❖ المزيد</h2>
<p>{isAdmin?"المدير: كل المجموعات والبيانات":`${titleOf(myTeacher)}: مجموعاتك ${visibleGroups.map(g=>g.name).join("، ")}`}</p>
{MOTIVATION.map(t=><p key={t}>{t}</p>)}<button style={S.danger} onClick={()=>setSession(null)}>تسجيل الخروج</button></div>)}
{bottomNav}</main>);
}
