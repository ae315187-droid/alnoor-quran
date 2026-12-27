"use client";
import { useEffect, useState } from "react";

// مدرسة النور لتحفيظ القرآن الكريم بالجارحي
// جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم
const ADMIN_PASSWORD="1234";
const DAY_NAMES=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
const MONTH_NAMES=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
const SURAHS=["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];
const RECITERS={"محمود خليل الحصري":"https://server13.mp3quran.net/husr/","محمد صديق المنشاوي":"https://server10.mp3quran.net/minsh/","عبد الباسط عبد الصمد":"https://server7.mp3quran.net/basit/","مصطفى إسماعيل":"https://server8.mp3quran.net/mustafa/","محمود علي البنا":"https://server8.mp3quran.net/banna/","عبد الرحمن السديس":"https://server11.mp3quran.net/sds/","ماهر المعيقلي":"https://server12.mp3quran.net/maher/","سعد الغامدي":"https://server7.mp3quran.net/s_gmd/","مشاري راشد العفاسي":"https://server8.mp3quran.net/afs/"};
const MOTIVATION=["قال ﷺ: «خيركم من تعلم القرآن وعلمه» رواه البخاري ۞","قال ﷺ: «الماهر بالقرآن مع السفرة الكرام البررة» متفق عليه ۞","قال ﷺ: «اقرؤوا القرآن فإنه يأتي يوم القيامة شفيعا لأصحابه» رواه مسلم ۞","﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾ [المزمل: 4] ۞","﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾ [طه: 114] ۞"];
const ADHKAR=[{text:"سبحان الله",count:33},{text:"الحمد لله",count:33},{text:"الله أكبر",count:33},{text:"لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير",count:10},{text:"أستغفر الله العظيم وأتوب إليه",count:100},{text:"اللهم صل وسلم على نبينا محمد",count:10}];
const EMPTY_DB={teachers:[],groups:[],students:[],attendance:[],departures:[],teacherAttendance:[],recitations:[],evaluations:[],homework:[],messages:[],board:[],quiz:[],answers:[],voiceNotes:[],announcements:[],documents:[],meetLink:""};
const today=new Date();
const isoOf=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const dateTextOf=d=>`${DAY_NAMES[d.getDay()]} ${d.getDate()} ${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`;
const todayText=dateTextOf(today);
const nowTime=()=>new Date().toLocaleTimeString("ar-EG",{hour:"numeric",minute:"2-digit"});
const quote=MOTIVATION[today.getDate()%MOTIVATION.length];
const whatsappLink=(phone,text)=>{let d=String(phone||"").replace(/\D/g,"");if(d.startsWith("0"))d="20"+d.slice(1);return `https://wa.me/${d}?text=${encodeURIComponent(text)}`;};
const directAudioLink=url=>{const m=String(url).match(/\/d\/([\w-]+)/);return m?`https://drive.google.com/uc?export=download&id=${m[1]}`:url;};
const normalizeName=n=>String(n||"").trim().replace(/\s+/g," ");
const maskNationalId=id=>id?`••••••••••${String(id).slice(-4)}`:"مش متسجل";
const rankOf=s=>s.juz>=30?"۞ خاتم القرآن":s.juz>=25?"❖ حافظ متقن":s.juz>=20?"✦ نجم الحلقة":s.juz>=15?"✧ رفيق حفظ":s.juz>=10?"❀ طالب متميز":s.juz>=5?"❁ طالب مجتهد":s.juz>=1?"✿ بطل صاعد":"❧ بطل صغير";
function regularityOf(student,db){const r=db.attendance.filter(a=>a.studentId===student.id);const present=r.filter(a=>a.status==="حاضر").length;const absent=r.filter(a=>a.status==="غائب").length;const rate=r.length?Math.round(present/r.length*100):null;return{present,absent,rate,regular:rate===null||rate>=80};}

const C={gold:"#b8860b",cream:"#fdf6e9",ink:"#1e2b26",green:"#0f3d33"};
const S={
page:{direction:"rtl",fontFamily:"Georgia,'Traditional Arabic',serif",fontSize:16,lineHeight:1.65,color:C.ink,minHeight:"100vh",padding:"12px 12px 92px",background:"linear-gradient(180deg,#f8f4ea,#eef4ee)",maxWidth:760,margin:"0 auto"},
hero:{background:"linear-gradient(160deg,#0f3d33,#1a6350 65%,#0f3d33)",color:"#fdf6e9",padding:"18px 16px",borderRadius:"64px 64px 24px 24px",textAlign:"center",marginBottom:12,border:`2px solid ${C.gold}`,boxShadow:"0 12px 26px rgba(15,61,51,.28)"},
card:{background:"#fff",border:"1px solid #e6dfcd",borderRadius:20,padding:16,marginBottom:12,boxShadow:"0 6px 18px rgba(15,61,51,.08)"},
input:{width:"100%",padding:"11px 14px",margin:"5px 0 10px",borderRadius:"4px 16px 4px 16px",border:"1px solid #c9b98a",fontSize:16,boxSizing:"border-box",background:"#fffaf0",fontFamily:"inherit"},
button:{background:"linear-gradient(180deg,#1a6350,#0f3d33)",color:"#f6e7bd",border:"1px solid #b8860b",borderRadius:"4px 16px 4px 16px",padding:"9px 16px",fontSize:15,fontWeight:"bold",cursor:"pointer",margin:3,boxShadow:"0 4px 0 #08251f",fontFamily:"inherit"},
goldButton:{background:"linear-gradient(180deg,#e8c25e,#b8860b)",color:"#0f3d33",border:"1px solid #7c5a06",borderRadius:"16px 4px 16px 4px",padding:"9px 16px",fontSize:15,fontWeight:"bold",cursor:"pointer",margin:3,boxShadow:"0 4px 0 #7c5a06",fontFamily:"inherit"},
danger:{background:"linear-gradient(180deg,#a63d40,#7f1d1d)",color:"#fdf6e9",border:"1px solid #5f1212",borderRadius:"4px 16px 4px 16px",padding:"9px 16px",fontSize:15,fontWeight:"bold",cursor:"pointer",margin:3,boxShadow:"0 4px 0 #450a0a",fontFamily:"inherit"},
bottomNav:{position:"fixed",bottom:0,right:0,left:0,background:"linear-gradient(180deg,#1a6350,#0f3d33)",display:"flex",justifyContent:"space-around",padding:"8px 4px",zIndex:20,borderTop:`3px solid ${C.gold}`},
navButton:{background:"transparent",color:"#fdf6e9",border:0,fontSize:14,fontWeight:"bold",cursor:"pointer",padding:"7px 8px",borderRadius:12,fontFamily:"inherit"},
navActive:{background:"linear-gradient(180deg,#e8c25e,#b8860b)",color:"#0f3d33",border:0,fontSize:14,fontWeight:"bold",cursor:"pointer",padding:"7px 8px",borderRadius:12,fontFamily:"inherit"},
badge:{display:"inline-block",background:C.cream,border:"1px solid #c9b98a",borderRadius:999,padding:"4px 12px",margin:3,fontWeight:"bold",fontSize:14},
chip:{flex:"0 0 auto",background:"#fff",color:C.green,border:"1px solid #c9b98a",borderRadius:999,padding:"9px 16px",fontSize:15,fontWeight:"bold",cursor:"pointer",fontFamily:"inherit",boxShadow:"0 3px 8px rgba(15,61,51,.10)"},
chipActive:{flex:"0 0 auto",background:"linear-gradient(180deg,#e8c25e,#b8860b)",color:"#0f3d33",border:"1px solid #7c5a06",borderRadius:999,padding:"9px 16px",fontSize:15,fontWeight:"bold",cursor:"pointer",fontFamily:"inherit",boxShadow:"0 3px 8px rgba(184,134,11,.35)"},
grid2:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},
};
function GradeCard({label,value,color}){return(<div style={{textAlign:"center",borderRadius:16,padding:12,background:color,border:"1px solid #e3ddcf"}}>
<div style={{fontSize:28,fontWeight:"bold"}}>{value ?? "—"}</div><div style={{fontWeight:"bold"}}>{label}</div>
<div style={{fontSize:12,color:"#5b6b62"}}>من 10</div></div>);}
function InfoRow({label,value}){return(<div style={{display:"flex",justifyContent:"space-between",gap:10,padding:"7px 0",borderBottom:"1px solid #f0e8d2"}}>
<span style={{color:"#5b6b62",fontWeight:"bold"}}>{label}</span><span style={{fontWeight:"bold",textAlign:"left"}}>{value||"—"}</span></div>);}

function Certificate({student,group,teacherName,type,reason}){
const logo={width:76,height:76,borderRadius:"50%",border:"3px solid #b8860b",objectFit:"cover",background:"#fff"};
return(<div style={{borderRadius:22,padding:8,marginBottom:10,background:"linear-gradient(135deg,#b8860b,#f6e7bd 35%,#17594a 70%,#b8860b)"}}>
<div style={{position:"relative",border:"3px double #b8860b",borderRadius:18,padding:"16px 16px 20px",textAlign:"center",color:"#0f3d33",background:"linear-gradient(160deg,#fffdf4,#fdf6e9 55%,#eef5ee)"}}>
<div style={{position:"absolute",top:8,left:12,color:"#b8860b"}}>۞ ❖ ۞</div>
<div style={{display:"flex",justifyContent:"flex-start",gap:12}}>
{[["/12345.PNG","مدرسة النور"],["/26765.PNG","جمعية تنمية المجتمع"]].map(([src,label])=>(
<div key={src} style={{textAlign:"center"}}><img src={src} alt={label} style={logo} onError={e=>{e.currentTarget.style.display="none";}}/>
<div style={{fontSize:11,fontWeight:"bold"}}>{label}</div></div>))}</div>
<p style={{margin:"6px 0 0",color:"#b8860b",letterSpacing:4}}>✦ ۞ ✦ ۞ ✦</p>
<h3 style={{margin:"3px 0",fontSize:19}}>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</h3>
<p style={{margin:2,fontSize:13}}>بالتعاون مع جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم</p>
<h2 style={{margin:"10px 0 3px",fontSize:30,color:"#17594a"}}>۞ {type} ۞</h2>
<p style={{margin:3}}>تتشرف إدارة المدرسة بمنح هذه الشهادة إلى الطالب</p>
<div style={{display:"inline-block",minWidth:"65%",padding:"6px 20px",margin:"6px 0",borderBottom:"3px solid #b8860b",borderTop:"1px solid #e3bc55"}}>
<span style={{fontSize:27,fontWeight:"bold",color:"#b8860b"}}>{student.name}</span></div>
<p style={{fontSize:16,lineHeight:1.8,margin:"6px 10px"}}>{reason}</p>
<p style={{margin:3,fontSize:13}}>{group?`المجموعة: ${group.name} | `:""}حفظ {student.juz} جزء | {rankOf(student)}</p>
<p style={{margin:3,fontSize:13}}>حررت في: {todayText}</p>
<div style={{display:"flex",gap:8,marginTop:34,flexWrap:"wrap"}}>
{[["المشرف العام",""],["معلم الحلقة",teacherName||""],["مدير المدرسة",""]].map(([role,name])=>(
<div key={role} style={{flex:1,textAlign:"center",minWidth:90}}>
<div style={{height:28,fontWeight:"bold"}}>{name}</div>
<div style={{borderTop:"2px solid #17594a",paddingTop:5,fontWeight:"bold"}}>{role}</div>
<div style={{fontSize:11,color:"#5b6b62"}}>التوقيع</div></div>))}</div>
</div></div>);}

export default function Home(){
const[db,setDb]=useState(EMPTY_DB);const[loaded,setLoaded]=useState(false);
const[session,setSession]=useState(null);const[tab,setTab]=useState("home");
const[menu,setMenu]=useState("dashboard");const[form,setForm]=useState({});
const[message,setMessage]=useState("");const[dhikrCounts,setDhikrCounts]=useState({});
const[missionDone,setMissionDone]=useState({});const[showPassword,setShowPassword]=useState({});
useEffect(()=>{try{
const saved=localStorage.getItem("alnoor_db");if(saved)setDb({...EMPTY_DB,...JSON.parse(saved)});
const ss=localStorage.getItem("alnoor_session");if(ss)setSession(JSON.parse(ss));
const sm=localStorage.getItem(`alnoor_mission_${todayText}`);if(sm)setMissionDone(JSON.parse(sm));
}catch{}setLoaded(true);},[]);
useEffect(()=>{if(loaded)localStorage.setItem("alnoor_db",JSON.stringify(db));},[db,loaded]);
useEffect(()=>{if(!loaded)return;
if(session)localStorage.setItem("alnoor_session",JSON.stringify(session));
else localStorage.removeItem("alnoor_session");},[session,loaded]);
useEffect(()=>{if(loaded)localStorage.setItem(`alnoor_mission_${todayText}`,JSON.stringify(missionDone));},[missionDone,loaded]);

const set=(k,v)=>setForm(f=>({...f,[k]:v}));
const nextId=list=>list.length?Math.max(...list.map(x=>x.id))+1:1;
const add=(table,row)=>setDb(d=>({...d,[table]:[...d[table],{id:nextId(d[table]),date:todayText,...row}]}));
const update=(table,id,changes)=>setDb(d=>({...d,[table]:d[table].map(x=>x.id===id?{...x,...changes}:x)}));
const remove=(table,id)=>setDb(d=>({...d,[table]:d[table].filter(x=>x.id!==id)}));
const approved=db.students.filter(s=>s.status==="approved");
const pending=db.students.filter(s=>s.status==="pending");
const groupOf=id=>db.groups.find(g=>g.id===id);
const teacherOf=id=>db.teachers.find(t=>t.id===id);
const studentOf=id=>db.students.find(s=>s.id===id);
const me=session?.type==="student"?studentOf(session.id):null;
const myTeacher=session?.type==="teacher"?teacherOf(session.id):null;
const isAdmin=session?.type==="admin";
const visibleGroups=isAdmin?db.groups:db.groups.filter(g=>g.teacherId===session?.id);
const visibleStudents=isAdmin?approved:approved.filter(s=>visibleGroups.some(g=>g.id===s.groupId));
const todayGroups=db.groups.filter(g=>g.days.includes(today.getDay()));
const presentToday=db.attendance.filter(a=>a.date===todayText&&a.status==="حاضر");
const absentToday=db.attendance.filter(a=>a.date===todayText&&a.status==="غائب");
const recitedToday=db.recitations.filter(r=>r.date===todayText);
const visibleAnnouncements=db.announcements.filter(a=>{
if(!session)return false;
if(isAdmin||a.target==="الكل")return true;
if(me)return a.groupId===me.groupId;
if(myTeacher)return a.target==="المعلمين"||visibleGroups.some(g=>g.id===a.groupId);
return false;}).slice().reverse();
const duplicateStudent=(name,phone)=>db.students.some(s=>normalizeName(s.name)===normalizeName(name)&&s.phone===String(phone||"").trim());

function registerStudent(){
if(!form.name||!form.phone||!form.password||form.password.length<4)return setMessage("اكتب الاسم ورقم التليفون وكلمة سر 4 حروف على الأقل");
if(duplicateStudent(form.name,form.phone))return setMessage("الطالب ده مسجل قبل كده بنفس الاسم ورقم التليفون");
if(db.students.some(s=>s.phone===form.phone.trim()))return setMessage("رقم التليفون ده مسجل قبل كده");
add("students",{name:normalizeName(form.name),phone:form.phone.trim(),age:Number(form.age||12),address:form.address||"",guardianJob:form.guardianJob||"",juz:Number(form.juz||0),password:form.password,groupId:Number(form.groupId||db.groups[0]?.id||0),status:"pending"});
setMessage("وصل طلبك للمشرف، استنى موافقته");}
function addStudentByStaff(){
if(!form.newName||!form.newPhone||!form.newPassword)return setMessage("اكتب اسم الطالب ورقم التليفون وكلمة المرور");
if(duplicateStudent(form.newName,form.newPhone))return setMessage("الطالب ده موجود بنفس الاسم ورقم التليفون");
if(db.students.some(s=>s.phone===form.newPhone.trim()))return setMessage("رقم التليفون ده مسجل قبل كده");
add("students",{name:normalizeName(form.newName),phone:form.newPhone.trim(),age:Number(form.newAge||12),address:form.newAddress||"",guardianJob:form.newGuardianJob||"",juz:Number(form.newJuz||0),groupId:Number(form.newGroupId||visibleGroups[0]?.id||0),password:form.newPassword,status:"approved"});
setMessage(`اتضاف الطالب ${normalizeName(form.newName)} ۞`);}
function login(){
const type=form.loginType||"طالب";const loginName=normalizeName(form.loginName);
if(type==="مدير"){
if(form.loginPassword!==ADMIN_PASSWORD)return setMessage("كلمة سر المدير غلط");
setSession({type:"admin",id:0});
}else if(type==="معلم"){
const found=db.teachers.find(t=>normalizeName(t.name)===loginName&&t.phone===form.loginPhone&&t.password===form.loginPassword);
if(!found)return setMessage("الاسم أو رقم التليفون أو كلمة المرور غلط");
setSession({type:"teacher",id:found.id});
}else{
const found=db.students.find(s=>normalizeName(s.name)===loginName&&s.phone===form.loginPhone&&s.password===form.loginPassword);
if(!found)return setMessage("الاسم أو رقم التليفون أو كلمة المرور غلط");
if(found.status==="pending")return setMessage("طلبك لسه عند المشرف");
if(found.status==="rejected")return setMessage("المشرف موافقش على الطلب");
setSession({type:"student",id:found.id});}
setTab("home");setMenu("dashboard");setMessage("");}
function printCertificate(student){
const type=form.certType||"شهادة تكريم";
const reason=form.certReason||`لتميزه في حفظ القرآن الكريم، وقد أتم حفظ ${student.juz} جزء، سائلين الله أن يجعله من أهل القرآن وخاصته`;
const group=groupOf(student.groupId);const teacherName=teacherOf(group?.teacherId)?.name||"";
const w=window.open("","_blank");if(!w)return alert("اسمح بفتح النوافذ عشان تطبع الشهادة");
w.document.write(`<html dir="rtl"><head><title>${type} - ${student.name}</title>
<style>@page{size:A4 landscape;margin:10mm}body{font-family:Georgia,serif;color:#0f3d33;margin:0;padding:16px}
.outer{border-radius:26px;padding:9px;background:linear-gradient(135deg,#b8860b,#f6e7bd 35%,#17594a 70%,#b8860b)}
.cert{position:relative;border:3px double #b8860b;border-radius:20px;padding:22px 32px;text-align:center;background:linear-gradient(160deg,#fffdf4,#fdf6e9 55%,#eef5ee)}
.logos{display:flex;justify-content:flex-start;gap:16px}.logo{text-align:center;font-size:12px;font-weight:bold}
.logo img{width:92px;height:92px;border-radius:50%;border:3px solid #b8860b;object-fit:cover;background:#fff}
.orn{position:absolute;top:12px;left:18px;color:#b8860b;font-size:24px}
h1{font-size:42px;color:#17594a;margin:10px 0 4px}
.name{display:inline-block;min-width:60%;font-size:36px;font-weight:bold;color:#b8860b;padding:7px 28px;border-top:1px solid #e3bc55;border-bottom:3px solid #b8860b}
.reason{font-size:20px;line-height:1.9;margin:10px 28px}
.signs{display:flex;gap:18px;margin-top:44px}.sign{flex:1;text-align:center}
.who{height:34px;font-weight:bold}.role{border-top:2px solid #17594a;padding-top:7px;font-weight:bold;font-size:18px}
.hint{font-size:12px;color:#5b6b62}</style></head><body>
<div class="outer"><div class="cert"><div class="orn">۞ ❖ ۞</div>
<div class="logos"><div class="logo"><img src="${location.origin}/12345.PNG"><div>مدرسة النور</div></div>
<div class="logo"><img src="${location.origin}/26765.PNG"><div>جمعية تنمية المجتمع</div></div></div>
<p style="color:#b8860b;letter-spacing:5px">✦ ۞ ✦ ۞ ✦</p>
<h2>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</h2>
<p>بالتعاون مع جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم</p>
<h1>۞ ${type} ۞</h1><p>تتشرف إدارة المدرسة بمنح هذه الشهادة إلى الطالب</p>
<div class="name">${student.name}</div><p class="reason">${reason}</p>
<p>${group?`المجموعة: ${group.name} | `:""}حفظ ${student.juz} جزء | ${rankOf(student)}</p>
<p>حررت في: ${todayText}</p>
<div class="signs">
<div class="sign"><div class="who"></div><div class="role">المشرف العام</div><div class="hint">التوقيع</div></div>
<div class="sign"><div class="who">${teacherName}</div><div class="role">معلم الحلقة</div><div class="hint">التوقيع</div></div>
<div class="sign"><div class="who"></div><div class="role">مدير المدرسة</div><div class="hint">التوقيع</div></div>
</div></div></div>
<script>window.onload=()=>setTimeout(()=>window.print(),400)</script></body></html>`);
w.document.close();}
function uploadDocument(e){
const file=e.target.files?.[0];if(!file)return;
if(file.size>3*1024*1024)return setMessage("الملف كبير، اختار أصغر من 3 ميجا");
const reader=new FileReader();
reader.onload=()=>{add("documents",{title:form.docTitle||file.name,kind:form.docKind||"أحكام",fileName:file.name,dataUrl:reader.result});setMessage("اترفع المستند ۞");};
reader.readAsDataURL(file);}

const input=(key,placeholder,type="text")=>(
<input style={S.input} type={type} placeholder={placeholder} value={form[key]||""} onChange={e=>set(key,e.target.value)}/>);
const passwordInput=(key,placeholder)=>(
<div style={{position:"relative"}}>
<input style={{...S.input,paddingLeft:52}} type={showPassword[key]?"text":"password"} placeholder={placeholder} value={form[key]||""} onChange={e=>set(key,e.target.value)}/>
<button type="button" onClick={()=>setShowPassword(v=>({...v,[key]:!v[key]}))}
style={{position:"absolute",left:7,top:9,width:40,height:40,borderRadius:"50%",border:"1px solid #c9b98a",background:"#fdf6e9",fontSize:19,cursor:"pointer"}}>
{showPassword[key]?"🙈":"👁️"}</button></div>);
const select=(key,options)=>(
<select style={S.input} value={form[key]||options[0]} onChange={e=>set(key,e.target.value)}>
{options.map(o=><option key={o} value={o}>{o}</option>)}</select>);
const groupSelect=(key="groupId",groups=db.groups)=>(
<select style={S.input} value={form[key]||groups[0]?.id||""} onChange={e=>set(key,Number(e.target.value))}>
{groups.map(g=><option key={g.id} value={g.id}>{g.name} ({g.days.map(d=>DAY_NAMES[d]).join(" و")}) {g.time||""}</option>)}</select>);
const studentSelect=(key="targetStudent")=>(
<select style={S.input} value={form[key]||visibleStudents[0]?.id||""} onChange={e=>set(key,Number(e.target.value))}>
{visibleStudents.map(s=><option key={s.id} value={s.id}>{s.name} ({groupOf(s.groupId)?.name||""})</option>)}</select>);
const targetId=()=>Number(form.targetStudent||visibleStudents[0]?.id||0);
const quickWhatsApp=student=>(
<div>{[["مقصر في الحفظ",`السلام عليكم، الطالب ${student.name} مقصر في الحفظ في مدرسة النور، نرجو متابعته في البيت`],
["مقصر في المراجعة",`السلام عليكم، الطالب ${student.name} مقصر في المراجعة في مدرسة النور`],
["كثير الغياب",`السلام عليكم، الطالب ${student.name} غيابه كتر عن حلقات مدرسة النور، نرجو الاطمئنان عليه`],
["مقصر في الأحكام",`السلام عليكم، الطالب ${student.name} محتاج يركز في أحكام التجويد في مدرسة النور`]]
.map(([label,text])=>(
<a key={label} href={whatsappLink(student.phone,text)} target="_blank" rel="noreferrer">
<button style={S.goldButton}>واتساب: {label}</button></a>))}</div>);
const documentsCard=group=>(
<div style={S.card}><h3 style={{margin:"4px 0"}}>▣ مستندات الأحكام والتربوي</h3>
{db.documents.filter(d=>!group||(d.kind==="أحكام"&&group.hasAhkam!==false)||(d.kind==="تربوي"&&group.hasTarbawi!==false)).slice().reverse().map(d=>(
<p key={d.id}><b>{d.kind}: {d.title}</b> ({d.date}){" "}
<a href={d.dataUrl} download={d.fileName} target="_blank" rel="noreferrer"><button style={S.button}>فتح / تنزيل</button></a>
{isAdmin&&<button style={S.danger} onClick={()=>remove("documents",d.id)}>حذف</button>}</p>))}
{!db.documents.length&&<p>المدير لسه مرفعش مستندات</p>}</div>);
// نموذج بيانات المعلم الشخصية
const teacherProfileFields=(prefix,teacher)=>(
<div>
<input style={S.input} placeholder="محل السكن" value={form[`${prefix}Residence`]??teacher?.residence??""}
onChange={e=>set(`${prefix}Residence`,e.target.value)}/>
<input style={S.input} placeholder="المؤهل الدراسي" value={form[`${prefix}Qualification`]??teacher?.qualification??""}
onChange={e=>set(`${prefix}Qualification`,e.target.value)}/>
<input style={S.input} placeholder="شغلانة تانية جنب المدرسة" value={form[`${prefix}OtherJob`]??teacher?.otherJob??""}
onChange={e=>set(`${prefix}OtherJob`,e.target.value)}/>
<input style={S.input} placeholder="الرقم القومي" inputMode="numeric" value={form[`${prefix}NationalId`]??teacher?.nationalId??""}
onChange={e=>set(`${prefix}NationalId`,e.target.value.replace(/\D/g,"").slice(0,14))}/>
<select style={S.input} value={form[`${prefix}Certified`]??teacher?.certified??"غير مجاز"}
onChange={e=>set(`${prefix}Certified`,e.target.value)}>
<option value="مجاز">مجاز</option><option value="غير مجاز">غير مجاز</option></select>
<input style={S.input} placeholder="بيانات الإجازة: مجاز من مين؟ وبرواية إيه؟" value={form[`${prefix}Ijaza`]??teacher?.ijaza??""}
onChange={e=>set(`${prefix}Ijaza`,e.target.value)}/>
</div>);
const teacherProfileData=(prefix,teacher)=>({
residence:form[`${prefix}Residence`]??teacher?.residence??"",
qualification:form[`${prefix}Qualification`]??teacher?.qualification??"",
otherJob:form[`${prefix}OtherJob`]??teacher?.otherJob??"",
nationalId:form[`${prefix}NationalId`]??teacher?.nationalId??"",
certified:form[`${prefix}Certified`]??teacher?.certified??"غير مجاز",
ijaza:form[`${prefix}Ijaza`]??teacher?.ijaza??""});

if(!loaded)return<main style={S.page}>جاري التحميل... ۞</main>;

const header=(<>
<style>{`
*{ -webkit-tap-highlight-color:transparent;box-sizing:border-box}
h1{font-size:22px}h2{font-size:20px}h3{font-size:17px}h4{font-size:16px}
p{margin:6px 0}
button{transition:transform .15s ease,filter .15s ease}
button:hover{transform:translateY(-1px);filter:brightness(1.07)}
input:focus,select:focus{outline:none;border-color:#b8860b!important;box-shadow:0 0 0 3px rgba(184,134,11,.22)}
@keyframes logoSpin{0%{transform:perspective(500px) rotateY(0)}50%{transform:perspective(500px) rotateY(180deg) scale(1.05)}100%{transform:perspective(500px) rotateY(360deg)}}
@keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes shine{0%{background-position:200% center}100%{background-position:-200% center}}
.spinning-logo{animation:logoSpin 6s ease-in-out infinite}
.spinning-logo-delay{animation:logoSpin 6s ease-in-out 1.5s infinite}
.floaty{animation:floaty 3s ease-in-out infinite}
.menu-scroll::-webkit-scrollbar{display:none}
.menu-scroll{scrollbar-width:none}
`}</style>
<div style={S.hero}>
<div style={{display:"flex",justifyContent:"center",gap:16,marginBottom:6}}>
{[["/12345.PNG","مدرسة النور","spinning-logo"],["/26765.PNG","جمعية تنمية المجتمع","spinning-logo-delay"]].map(([src,label,cls])=>(
<div key={src} style={{textAlign:"center"}}>
<img className={cls} src={src} alt={label} width="68" height="68"
style={{borderRadius:"50% 50% 50% 10px",border:`3px solid ${C.gold}`,background:"#fff",objectFit:"cover"}}
onError={e=>{e.currentTarget.style.display="none";}}/>
<p style={{margin:3,fontSize:11}}>{label}</p></div>))}</div>
<p style={{margin:0,color:"#e8c25e",letterSpacing:4}}>۞ ❖ ۞</p>
<h1 style={{color:"#f6e7bd",margin:"5px 0"}}>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</h1>
<p style={{margin:3,fontSize:14}}>بالتعاون مع جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم</p>
<p style={{margin:3}}>﴿خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ﴾</p>
<p style={{margin:3,fontWeight:"bold"}}>◷ {todayText}</p>
</div>
{visibleAnnouncements.slice(0,3).map(a=>(
<div key={a.id} style={{...S.card,background:"linear-gradient(135deg,#fdf6e9,#f6e7bd)",border:`2px solid ${C.gold}`,textAlign:"center"}}>
<h3 style={{margin:"2px 0"}}>۩ {a.examType?`${a.examType}: `:"إعلان: "}{a.title}</h3>
<p>{a.body}</p>
{a.examDate&&<p style={{fontWeight:"bold"}}>◷ الموعد: {a.examDate}</p>}
<p style={{fontSize:13,color:"#5b6b62"}}>{a.target==="الكل"?"للمدرسة كلها":a.target==="المعلمين"?"للمعلمين":groupOf(a.groupId)?.name||""} | {a.date}</p>
</div>))}
<div style={{...S.card,textAlign:"center",background:C.cream,padding:12,fontSize:17}}>۞ {quote}</div>
{session&&(
<div style={{...S.card,textAlign:"center",padding:12}}>
<p style={{fontWeight:"bold"}}>{todayGroups.length?`حلقات النهارده: ${todayGroups.map(g=>`${g.name} ${g.time||""}`).join("، ")}`:"مفيش حلقات النهارده، راجع وردك في البيت"}</p>
{db.groups.map(g=>(
<span key={g.id} style={S.badge}>{g.name}: {g.days.map(d=>DAY_NAMES[d]).join(" و")} {g.time||""}{g.hasAhkam!==false?" | أحكام":""}{g.hasTarbawi!==false?" | تربوي":""}</span>))}
</div>)}
{message&&<div style={{...S.card,textAlign:"center",padding:12,fontWeight:"bold"}}>{message}</div>}
</>);
const bottomNav=session&&(
<nav style={S.bottomNav}>
{[["home","⌂ الرئيسية"],["messages","✉ الرسائل"],["mushaf","۞ المصحف"],["adhkar","❀ الأذكار"],["more","❖ المزيد"]].map(([key,label])=>(
<button key={key} style={tab===key?S.navActive:S.navButton} onClick={()=>setTab(key)}>{label}</button>))}</nav>);
const mushafTab=(
<div style={S.card}><h2>۞ المصحف والتلاوات العطرة</h2>
{select("reciter",Object.keys(RECITERS))}{select("listenSurah",SURAHS)}
<audio controls style={{width:"100%"}} src={`${RECITERS[form.reciter||Object.keys(RECITERS)[0]]}${String(SURAHS.indexOf(form.listenSurah||SURAHS[0])+1).padStart(3,"0")}.mp3`}/>
<p>اسمع وردد ورا الشيخ، وبعدين سمع لنفسك</p></div>);
const adhkarTab=(
<div style={S.card}><h2>❀ الأذكار</h2>
{ADHKAR.map((dhikr,i)=>{const done=dhikrCounts[i]||0;return(
<div key={i} style={{borderBottom:"1px solid #e5d9b8",padding:"10px 0"}}>
<p style={{fontSize:17}}>{dhikr.text}</p>
<button style={done>=dhikr.count?S.goldButton:S.button} onClick={()=>setDhikrCounts(c=>({...c,[i]:Math.min(dhikr.count,done+1)}))}>
{done>=dhikr.count?"تم بحمد الله ۞":`عد: ${done} / ${dhikr.count}`}</button>
</div>);})}</div>);

if(!session)return(<main style={S.page}>{header}
<div style={S.card}><h2>۩ تسجيل الدخول</h2>
{select("loginType",["طالب","معلم","مدير"])}
{(form.loginType||"طالب")!=="مدير"&&input("loginName",(form.loginType||"طالب")==="معلم"?"اسم المعلم":"اسم الطالب")}
{(form.loginType||"طالب")!=="مدير"&&input("loginPhone","رقم التليفون","tel")}
{passwordInput("loginPassword","كلمة المرور")}
<button style={{...S.button,width:"100%",padding:13,fontSize:17}} onClick={login}>دخول ۞</button></div>
<div style={S.card}><h2>✦ تسجيل طالب جديد</h2>
{input("name","اسم الطالب الثلاثي")}
{input("phone","رقم ولي الأمر (واتساب)","tel")}
<div style={S.grid2}><div>{input("age","عمر الطالب","number")}</div>
<div>{input("juz","حافظ كام جزء؟","number")}</div></div>
{input("address","محل سكن الطالب")}
{input("guardianJob","شغل ولي الأمر")}
{db.groups.length>0&&groupSelect("groupId")}
{passwordInput("password","اعمل كلمة مرور")}
<button style={{...S.goldButton,width:"100%",padding:13,fontSize:17}} onClick={registerStudent}>إرسال طلب الانضمام</button></div>
</main>);

if(me){
const myGroup=groupOf(me.groupId);
const myMessages=db.messages.filter(m=>m.studentId===me.id||m.groupId===0||m.groupId===me.groupId);
const lastHomework=db.homework.filter(h=>h.studentId===me.id).at(-1);
const myGrades=db.evaluations.filter(e=>e.studentId===me.id);
const lastGrade=myGrades.at(-1);
const groupIds=approved.filter(s=>s.groupId===me.groupId).map(s=>s.id);
const lastSessionDate=[...db.attendance.filter(a=>a.groupId===me.groupId).map(a=>a.date),
...db.recitations.filter(r=>r.groupId===me.groupId).map(r=>r.date),
...db.board.filter(b=>b.groupId===me.groupId||b.groupId===0).map(b=>b.date),
...db.homework.filter(h=>groupIds.includes(h.studentId)).map(h=>h.date)].at(-1);
const myLastAttendance=db.attendance.filter(a=>a.studentId===me.id&&a.date===lastSessionDate).at(-1);
const lastSurahs=[...new Set(db.recitations.filter(r=>r.groupId===me.groupId&&r.date===lastSessionDate).map(r=>r.surah))];
const lastBoard=db.board.filter(b=>(b.groupId===me.groupId||b.groupId===0)&&b.date===lastSessionDate);
const lastGroupHomework=db.homework.filter(h=>groupIds.includes(h.studentId)&&h.date===lastSessionDate);
const myPoints=db.answers.filter(a=>a.studentId===me.id).reduce((x,a)=>x+a.points,0);
const myPresent=db.attendance.filter(a=>a.studentId===me.id&&a.status==="حاضر").length;
const myRankPlace=[...approved].sort((a,b)=>b.juz-a.juz).findIndex(s=>s.id===me.id)+1;
const nextIn=myGroup?.days.length?Math.min(...myGroup.days.map(d=>(d-today.getDay()+7)%7)):null;
const nextDate=nextIn===null?null:new Date(today.getFullYear(),today.getMonth(),today.getDate()+nextIn);
const missions=[["listen","اسمع وردك من المصحف وردد ورا الشيخ"],
["memorize",lastHomework?`احفظ: ${lastHomework.memorization}`:"احفظ 5 آيات جديدة بإتقان"],
["review",lastHomework?`راجع: ${lastHomework.review}`:"راجع آخر سورة سمعتها"],
["adhkar","قول أذكارك من صفحة الأذكار"],["quiz","حل سؤال المسابقة لو موجود"]];
const doneCount=missions.filter(([k])=>missionDone[k]).length;
return(<main style={S.page}>{header}
{tab==="home"&&<>
<div style={{borderRadius:"56px 56px 22px 22px",padding:20,marginBottom:12,color:"#fdf6e9",textAlign:"center",border:`2px solid ${C.gold}`,background:"linear-gradient(150deg,#0f3d33,#1d6a55 60%,#0f3d33)",boxShadow:"0 12px 26px rgba(15,61,51,.28)"}}>
<div className="floaty" style={{width:72,height:72,margin:"0 auto",borderRadius:"50% 50% 50% 12px",background:"linear-gradient(135deg,#e8c25e,#b8860b)",color:"#0f3d33",display:"flex",alignItems:"center",justifyContent:"center",fontSize:34,fontWeight:"bold",border:"3px solid #fdf6e9"}}>{me.name.trim()[0]}</div>
<h2 style={{margin:"8px 0 3px",fontSize:24}}>أهلا ببطل القرآن {me.name}</h2>
<p style={{color:"#f6e7bd",fontSize:17}}>{rankOf(me)} ۞ {myGroup?.name||""}</p>
<p>{nextDate?`حلقتك الجاية: ${dateTextOf(nextDate)} ${myGroup?.time||""}`:"اسأل معلمك عن ميعاد حلقتك"}</p>
<div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginTop:12}}>
{[[`${me.juz}/30`,"أجزاء"],[myPoints,"نقطة"],[myPresent,"حضور"],[myRankPlace?`#${myRankPlace}`:"—","ترتيبك"]].map(([value,label])=>(
<div key={label} style={{background:"rgba(253,246,233,.15)",border:"1px solid rgba(232,194,94,.65)",borderRadius:14,padding:9}}>
<div style={{fontSize:19,fontWeight:"bold",color:"#f6e7bd"}}>{value}</div><div style={{fontSize:12}}>{label}</div></div>))}
</div>
<p style={{fontWeight:"bold"}}>رحلتك للختمة: {Math.round(me.juz/30*100)}٪</p>
<div style={{background:"rgba(253,246,233,.25)",borderRadius:999,height:18,overflow:"hidden",border:"1px solid #e8c25e"}}>
<div style={{width:`${me.juz/30*100}%`,height:"100%",background:"linear-gradient(90deg,#b8860b,#f6e7bd,#b8860b)",backgroundSize:"200% auto",animation:"shine 3s linear infinite"}}/></div>
{db.meetLink&&<a href={db.meetLink} target="_blank" rel="noreferrer"><button style={S.goldButton}>ادخل الحلقة الأونلاين</button></a>}
</div>
<div style={S.card}><h3>✦ مهمة النهارده ({doneCount}/{missions.length})</h3>
{missions.map(([key,label])=>(
<label key={key} style={{display:"block",padding:"11px 13px",marginBottom:8,cursor:"pointer",borderRadius:14,background:missionDone[key]?"#e6f0ea":"#fffaf0",border:`1px solid ${missionDone[key]?"#17594a":"#c9b98a"}`,textDecoration:missionDone[key]?"line-through":"none"}}>
<input type="checkbox" checked={!!missionDone[key]} onChange={e=>setMissionDone(m=>({...m,[key]:e.target.checked}))}/>
{" "}{missionDone[key]?"۞ ":""}{label}</label>))}
<button style={S.button} onClick={()=>setTab("mushaf")}>اسمع من المصحف</button>
<button style={S.goldButton} onClick={()=>setTab("adhkar")}>قول الأذكار</button></div>
<div style={S.card}><h3>✧ درجاتي من 10 {lastGrade?`| ${lastGrade.date}`:""}</h3>
<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))",gap:10}}>
<GradeCard label="الحفظ" value={lastGrade?.memorization} color="#e6f0ea"/>
<GradeCard label="المراجعة" value={lastGrade?.review} color="#fdf6e9"/>
{myGroup?.hasTarbawi!==false&&<GradeCard label="التربوية" value={lastGrade?.behavior} color="#f6e8ec"/>}
{myGroup?.hasAhkam!==false&&<GradeCard label="الأحكام" value={lastGrade?.ahkam} color="#e8eef2"/>}
</div>
{lastGrade?.notes&&<p><b>ملاحظة المعلم:</b> {lastGrade.notes}</p>}
{myGrades.slice().reverse().map(e=>(
<p key={e.id} style={{borderBottom:"1px solid #eee5cf",padding:"6px 0",fontSize:14}}>
{e.date} | حفظ {e.memorization}/10 | مراجعة {e.review}/10
{myGroup?.hasTarbawi!==false?` | تربوية ${e.behavior}/10`:""}
{myGroup?.hasAhkam!==false?` | أحكام ${e.ahkam??"—"}/10`:""} {e.notes}</p>))}
</div>
{documentsCard(myGroup)}
<div style={S.card}><h3>◷ آخر حلقة {myGroup?`(${myGroup.name})`:""}</h3>
{lastSessionDate?<>
<p><b>اليوم والتاريخ:</b> {lastSessionDate} {myGroup?.time||""}</p>
<p><b>حضورك:</b> {myLastAttendance?myLastAttendance.status==="حاضر"?"كنت حاضر ۞":`كنت ${myLastAttendance.status}، شوف زمايلك خدوا إيه تحت`:"مش متسجل حضورك"}</p>
<p><b>زمايلك سمعوا:</b> {lastSurahs.length?lastSurahs.join("، "):"لسه مفيش تسميع"}</p>
{lastGroupHomework.map(h=>(
<p key={h.id}><b>حفظ جديد:</b> {h.memorization||"—"} | <b>مراجعة:</b> {h.review||"—"}{h.notes?` | ${h.notes}`:""}</p>))}
{lastBoard.map(b=>(
<div key={b.id}><p><b>درس السبورة: {b.title}</b></p><p>{b.body}</p>
{b.link&&<a href={b.link} target="_blank" rel="noreferrer">افتح الشرح</a>}</div>))}
</>:<p>لسه مفيش حلقة متسجلة</p>}</div>
<div style={S.card}><h3>❦ وردي</h3>
{lastHomework?<><p><b>الحفظ:</b> {lastHomework.memorization}</p><p><b>المراجعة:</b> {lastHomework.review}</p><p>{lastHomework.notes}</p></>
:<p>كمل من آخر مكان وقفت عنده، 5 آيات بإتقان</p>}</div>
<div style={S.card}><h3>◉ تسجيلات المعلم</h3>
{db.voiceNotes.filter(v=>v.studentId===me.id||v.groupId===0||v.groupId===me.groupId).slice().reverse().map(v=>(
<div key={v.id}><p><b>{v.kind}: {v.title}</b> ({v.date})</p>
<audio controls style={{width:"100%"}} src={directAudioLink(v.link)}/></div>))}</div>
<div style={S.card}><h3>؟ المسابقات</h3>
{db.quiz.filter(q=>(q.groupId===0||q.groupId===me.groupId)&&!db.answers.some(a=>a.studentId===me.id&&a.questionId===q.id)).map(q=>(
<div key={q.id}><p><b>{q.question}</b> ({q.points} نقطة)</p>
{[q.option1,q.option2,q.option3].map(option=>(
<button key={option} style={S.button} onClick={()=>{
const correct=option===q.answer;
add("answers",{studentId:me.id,questionId:q.id,correct,points:correct?q.points:0});
setMessage(correct?`إجابة صح، كسبت ${q.points} نقطة ۞`:`مش صح، الإجابة: ${q.answer}`);
}}>{option}</button>))}</div>))}</div>
<div style={S.card}><h3>۩ لوحة التكريم</h3>
{[...approved].sort((a,b)=>b.juz-a.juz).slice(0,10).map((s,i)=>(
<p key={s.id} style={s.id===me.id?{background:"#fdf6e9",borderRadius:11,padding:"5px 9px",fontWeight:"bold"}:{}}>
{["۞","❖","✦"][i]||`${i+1}.`} {s.name}: {s.juz} جزء {rankOf(s)}{s.id===me.id?" (ده انت)":""}</p>))}</div>
</>}
{tab==="messages"&&(
<div style={S.card}><h2>✉ الرسائل</h2>
{db.board.filter(b=>b.groupId===0||b.groupId===me.groupId).slice().reverse().map(b=>(
<div key={b.id}><h4>❦ {b.title}</h4><p>{b.body}</p>
{b.link&&<a href={b.link} target="_blank" rel="noreferrer">افتح الشرح</a>}</div>))}
{myMessages.slice().reverse().map(m=>(
<p key={m.id}><b>{m.sender==="student"?"أنا":"المعلم"}:</b> {m.body}</p>))}
{input("myMessage","ابعت رسالة للمعلم")}
<button style={S.button} onClick={()=>{
if(form.myMessage)add("messages",{sender:"student",studentId:me.id,groupId:me.groupId,body:form.myMessage});
set("myMessage","");}}>إرسال</button></div>)}
{tab==="mushaf"&&mushafTab}{tab==="adhkar"&&adhkarTab}
{tab==="more"&&(
<div style={S.card}><h2>❖ المزيد</h2>
<p>◷ أيام حلقتك: {myGroup?`${myGroup.days.map(d=>DAY_NAMES[d]).join(" و")} ${myGroup.time||""}`:""}</p>
{MOTIVATION.map(t=><p key={t}>{t}</p>)}
<button style={S.danger} onClick={()=>setSession(null)}>تسجيل الخروج</button></div>)}
{bottomNav}</main>);
}

const menuTiles=[["dashboard","❖ لوحة التحكم"],["session","◉ الحضور والتسميع"],
["studentDb","▣ قاعدة بيانات الطلاب"],
...(isAdmin?[["teacherDb","▣ قاعدة بيانات المعلمين"]]:[["myProfile","✦ بياناتي الشخصية"]]),
["requests",`✉ طلبات الانضمام ${pending.length?`(${pending.length})`:""}`],
["students",isAdmin?"☰ إدارة الطلاب":"☰ طلاب مجموعتي"],
["certificates","۩ شهادات التكريم"],["homework","❦ الواجب والمراجعة"],
["voice","◎ تسجيلات صوتية"],["quiz","؟ المسابقات"],["board","✒ سبورة المعلم"],
["messages","✉ الرسائل"],
...(isAdmin?[["announcements","۩ إعلانات وامتحانات"],["documents","▣ رفع مستندات"],
["manage","⚙ المعلمين والمجموعات"],["meet","▣ الحلقة الأونلاين"]]:[])];
const sessionGroupId=Number(form.sessionGroup||visibleGroups[0]?.id||0);
const sessionGroup=groupOf(sessionGroupId);
const sessionStudents=visibleStudents.filter(s=>s.groupId===sessionGroupId);
const sessionDateISO=form.sessionDate||isoOf(today);
const sessionDate=new Date(`${sessionDateISO}T12:00:00`);
const sessionDateText=dateTextOf(sessionDate);
const groupSessionDates=sessionGroup?Array.from({length:21},(_,i)=>new Date(today.getFullYear(),today.getMonth(),today.getDate()-7+i)).filter(d=>sessionGroup.days.includes(d.getDay())):[];
const certStudent=studentOf(Number(form.certStudent||visibleStudents[0]?.id||0));
const certGroup=certStudent?groupOf(certStudent.groupId):null;

return(<main style={S.page}>{header}
{tab==="home"&&<>
<div style={{...S.card,padding:"12px 10px",background:"linear-gradient(160deg,#0f3d33,#1a6350)",border:`1px solid ${C.gold}`}}>
<div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10,padding:"0 6px"}}>
<img src="/12345.PNG" alt="" width="44" height="44" style={{borderRadius:"50%",border:`2px solid ${C.gold}`,background:"#fff",objectFit:"cover"}} onError={e=>{e.currentTarget.style.display="none";}}/>
<img src="/26765.PNG" alt="" width="44" height="44" style={{borderRadius:"50%",border:`2px solid ${C.gold}`,background:"#fff",objectFit:"cover"}} onError={e=>{e.currentTarget.style.display="none";}}/>
<div style={{color:"#fdf6e9"}}>
<div style={{fontWeight:"bold",fontSize:18}}>حلقات النور</div>
<div style={{fontSize:13,color:"#cfe0d6"}}>{isAdmin?"المدير: كل المجموعات":`أستاذ ${myTeacher?.name||""}: مجموعاتك بس`}</div>
</div>
<button style={{...S.danger,marginRight:"auto"}} onClick={()=>setSession(null)}>خروج</button>
</div>
<div className="menu-scroll" style={{display:"flex",gap:8,overflowX:"auto",padding:"2px 4px 8px"}}>
{menuTiles.map(([key,label])=>(
<button key={key} style={menu===key?S.chipActive:S.chip} onClick={()=>setMenu(key)}>{label}</button>))}
</div>
<p style={{color:"#cfe0d6",fontSize:13,textAlign:"center",margin:0}}>اسحب القائمة يمين وشمال واختار اللي عايزه</p>
</div>

{menu==="dashboard"&&<>
<h2 style={{margin:"4px 0"}}>لوحة التحكم</h2>
<p style={{color:"#5b6b62",fontSize:14}}>{todayText} ۞ {isAdmin?"صلاحيات كاملة":`مجموعاتك: ${visibleGroups.map(g=>g.name).join("، ")}`}</p>
<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>
{[["☰",visibleStudents.length,"الطلاب",pending.length?`${pending.length} طلب جديد`:"لا طلبات","#e6f0ea"],
["✓",presentToday.length,"حاضرون اليوم","","#e2f0ee"],
["۞",recitedToday.length,"تسميعات اليوم",`الإجمالي ${db.recitations.length}`,"#fdf6e9"],
["!",absentToday.length,"غائبون اليوم","","#f9e8e8"]].map(([icon,value,label,note,color])=>(
<div key={label} style={{...S.card,marginBottom:0,textAlign:"center"}}>
<div style={{fontSize:20}}>{icon}</div><div style={{fontSize:30,fontWeight:"bold"}}>{value}</div>
<div style={{fontWeight:"bold"}}>{label}</div>
<div style={{fontSize:12,background:color,borderRadius:999,padding:"2px 8px"}}>{note}</div>
</div>))}</div>
<div style={S.card}><h3>۩ أفضل الطلاب</h3>
{[...visibleStudents].sort((a,b)=>b.juz-a.juz).slice(0,6).map(s=>(
<p key={s.id}><b>{s.name}</b> | {groupOf(s.groupId)?.name||""} | {s.juz} جزء</p>))}</div>
<div style={S.card}><h3>◷ المنتظم وغير المنتظم</h3>
{visibleStudents.map(s=>{const reg=regularityOf(s,db);return(
<div key={s.id} style={{borderBottom:"1px solid #eee5cf",padding:"9px 0"}}>
<p><b>{s.name}</b> | حضر {reg.present} | غاب {reg.absent}{reg.rate!==null?` | ${reg.rate}٪`:""}{" "}
<span style={{background:reg.regular?"#e6f0ea":"#f9e8e8",borderRadius:999,padding:"2px 10px",fontWeight:"bold",fontSize:13}}>
{reg.regular?"منتظم ۞":"غير منتظم"}</span></p>
{!reg.regular&&quickWhatsApp(s)}</div>);})}</div>
<div style={S.card}><h3>! غائبون اليوم</h3>
{absentToday.filter(a=>isAdmin||visibleStudents.some(s=>s.id===a.studentId)).map(a=>(
<div key={a.id}><p><b>{studentOf(a.studentId)?.name}</b></p>
{studentOf(a.studentId)&&quickWhatsApp(studentOf(a.studentId))}</div>))}
{!absentToday.length&&<p>لا غياب مسجل اليوم ۞</p>}</div>
{documentsCard(null)}
</>}

{menu==="studentDb"&&(
<div>
<h2 style={{margin:"4px 0"}}>▣ قاعدة بيانات الطلاب</h2>
<p style={{color:"#5b6b62",fontSize:14}}>{isAdmin?"كل طلاب المدرسة":"طلاب مجموعاتك بس"} | العمر والمجموعة والمعلم والأيام والحضور والانصراف والدرجات</p>
{input("dbSearchStudent","ابحث باسم الطالب أو المجموعة أو المعلم")}
{visibleStudents.filter(s=>{
const g=groupOf(s.groupId);const t=teacherOf(g?.teacherId);
const q=form.dbSearchStudent||"";
return !q||s.name.includes(q)||(g?.name||"").includes(q)||(t?.name||"").includes(q);})
.map(s=>{
const g=groupOf(s.groupId);const t=teacherOf(g?.teacherId);const reg=regularityOf(s,db);
const departures=db.departures.filter(d=>d.studentId===s.id);
const grades=db.evaluations.filter(e=>e.studentId===s.id).slice().reverse();
const lastGrade=grades[0];
return(
<div key={s.id} style={S.card}>
<div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:6}}>
<h3 style={{margin:0,fontSize:19}}>{s.name}</h3>
<span style={S.badge}>{rankOf(s)}</span>
<span style={{...S.badge,background:reg.regular?"#e6f0ea":"#f9e8e8"}}>{reg.regular?"منتظم ۞":"غير منتظم"}</span>
</div>
<InfoRow label="العمر" value={`${s.age||"—"} سنة`}/>
<InfoRow label="المجموعة" value={g?.name}/>
<InfoRow label="المعلم التابع له" value={t?.name}/>
<InfoRow label="أيام الحلقة" value={g?g.days.map(d=>DAY_NAMES[d]).join(" و"):""}/>
<InfoRow label="ميعاد الحلقة" value={g?.time}/>
<InfoRow label="الأجزاء المحفوظة" value={`${s.juz} جزء`}/>
<InfoRow label="رقم ولي الأمر" value={s.phone}/>
<InfoRow label="محل السكن" value={s.address}/>
<InfoRow label="شغل ولي الأمر" value={s.guardianJob}/>
<InfoRow label="الحضور" value={`${reg.present} مرة${reg.rate!==null?` (${reg.rate}٪)`:""}`}/>
<InfoRow label="الغياب" value={`${reg.absent} مرة`}/>
<InfoRow label="الانصراف المسجل" value={`${departures.length} مرة${departures.at(-1)?` | آخر انصراف: ${departures.at(-1).date} ${departures.at(-1).time||""}`:""}`}/>
<InfoRow label="آخر درجات" value={lastGrade?`حفظ ${lastGrade.memorization}/10 | مراجعة ${lastGrade.review}/10${g?.hasTarbawi!==false?` | تربوية ${lastGrade.behavior}/10`:""}${g?.hasAhkam!==false?` | أحكام ${lastGrade.ahkam??"—"}/10`:""}`:"لسه مفيش درجات"}/>
{grades.slice(0,5).map(e=>(
<p key={e.id} style={{fontSize:14,borderBottom:"1px solid #f0e8d2",padding:"5px 0"}}>
{e.date} | حفظ {e.memorization}/10 | مراجعة {e.review}/10
{g?.hasTarbawi!==false?` | تربوية ${e.behavior}/10`:""}
{g?.hasAhkam!==false?` | أحكام ${e.ahkam??"—"}/10`:""} {e.notes}</p>))}
<div style={S.grid2}>
<div><input style={S.input} type="number" placeholder="تعديل العمر"
value={form[`dbAge_${s.id}`]??s.age??""} onChange={e=>set(`dbAge_${s.id}`,e.target.value)}/></div>
<div><input style={S.input} placeholder="تعديل محل السكن"
value={form[`dbAddress_${s.id}`]??s.address??""} onChange={e=>set(`dbAddress_${s.id}`,e.target.value)}/></div>
</div>
<button style={S.button} onClick={()=>{
update("students",s.id,{age:Number(form[`dbAge_${s.id}`]??s.age),address:form[`dbAddress_${s.id}`]??s.address??""});
setMessage(`اتحفظت بيانات ${s.name} ۞`);}}>حفظ بيانات الطالب</button>
{quickWhatsApp(s)}
</div>);})}
{!visibleStudents.length&&<div style={S.card}>لسه مفيش طلاب</div>}
</div>)}

{isAdmin&&menu==="teacherDb"&&(
<div>
<h2 style={{margin:"4px 0"}}>▣ قاعدة بيانات المعلمين</h2>
<p style={{color:"#5b6b62",fontSize:14}}>حضور وانصراف كل معلم، مجاز ولا غير مجاز، وبياناته الشخصية ومجموعاته</p>
{input("dbSearchTeacher","ابحث باسم المعلم")}
{db.teachers.filter(t=>!form.dbSearchTeacher||t.name.includes(form.dbSearchTeacher)).map(t=>{
const groups=db.groups.filter(g=>g.teacherId===t.id);
const records=db.teacherAttendance.filter(a=>a.teacherId===t.id);
const present=records.filter(a=>a.status==="حاضر").length;
const absent=records.filter(a=>a.status==="غائب").length;
const leaves=records.filter(a=>a.status==="إجازة").length;
const departures=records.filter(a=>a.departureTime);
const todayRecord=records.filter(a=>a.date===todayText).at(-1);
return(
<div key={t.id} style={S.card}>
<div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:6}}>
<h3 style={{margin:0,fontSize:19}}>أستاذ {t.name}</h3>
<span style={{...S.badge,background:t.certified==="مجاز"?"#e6f0ea":"#fdf6e9"}}>{t.certified||"غير مجاز"}</span>
{todayRecord&&<span style={S.badge}>النهارده: {todayRecord.status}</span>}
</div>
<InfoRow label="رقم التليفون" value={t.phone}/>
<InfoRow label="محل السكن" value={t.residence}/>
<InfoRow label="المؤهل الدراسي" value={t.qualification}/>
<InfoRow label="شغلانة تانية" value={t.otherJob}/>
<InfoRow label="الرقم القومي" value={maskNationalId(t.nationalId)}/>
<InfoRow label="الإجازة" value={t.certified==="مجاز"?(t.ijaza||"مجاز"):"غير مجاز"}/>
<InfoRow label="المجموعات" value={groups.map(g=>`${g.name} (${g.days.map(d=>DAY_NAMES[d]).join(" و")} ${g.time||""})`).join(" | ")}/>
<InfoRow label="عدد طلابه" value={`${approved.filter(s=>groups.some(g=>g.id===s.groupId)).length} طالب`}/>
<InfoRow label="الحضور" value={`${present} مرة`}/>
<InfoRow label="الغياب" value={`${absent} مرة`}/>
<InfoRow label="الإجازات" value={`${leaves} مرة`}/>
<InfoRow label="الانصراف المسجل" value={`${departures.length} مرة${departures.at(-1)?` | آخر انصراف: ${departures.at(-1).date} ${departures.at(-1).departureTime}`:""}`}/>
<p style={{fontWeight:"bold"}}>حضور وانصراف النهارده: {todayText}</p>
<div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:7}}>
{["حاضر","غائب","إجازة"].map(status=>(
<button key={status} style={{...(status==="حاضر"?S.button:status==="غائب"?S.danger:S.goldButton),margin:0,padding:10}}
onClick={()=>{add("teacherAttendance",{teacherId:t.id,status,arrivalTime:status==="حاضر"?nowTime():""});
setMessage(`أستاذ ${t.name}: ${status} | ${todayText}`);}}>{status}</button>))}
<button style={{...S.goldButton,margin:0,padding:10}} onClick={()=>{
add("teacherAttendance",{teacherId:t.id,status:"حاضر",departureTime:nowTime()});
setMessage(`انصراف أستاذ ${t.name}: ${nowTime()}`);}}>انصراف</button>
</div>
{records.slice().reverse().slice(0,5).map(a=>(
<p key={a.id} style={{fontSize:14,borderBottom:"1px solid #f0e8d2",padding:"5px 0"}}>
{a.date} | {a.status}{a.arrivalTime?` | حضور ${a.arrivalTime}`:""}{a.departureTime?` | انصراف ${a.departureTime}`:""}</p>))}
<p style={{fontWeight:"bold"}}>تعديل بياناته الشخصية:</p>
{teacherProfileFields(`dbTeacher_${t.id}_`,t)}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{
update("teachers",t.id,teacherProfileData(`dbTeacher_${t.id}_`,t));
setMessage(`اتحفظت بيانات أستاذ ${t.name} ۞`);}}>حفظ بيانات المعلم</button>
</div>);})}
{!db.teachers.length&&<div style={S.card}>لسه مفيش معلمين، ضيفهم من المعلمين والمجموعات</div>}
</div>)}

{!isAdmin&&myTeacher&&menu==="myProfile"&&(
<div style={S.card}>
<h3>✦ بياناتي الشخصية</h3>
<p style={{color:"#5b6b62",fontSize:14}}>أستاذ {myTeacher.name} | {myTeacher.phone}</p>
{teacherProfileFields("my_",myTeacher)}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{
update("teachers",myTeacher.id,teacherProfileData("my_",myTeacher));
setMessage("اتحفظت بياناتك الشخصية ۞");}}>حفظ بياناتي</button>
<h4>مجموعاتي وأيامها</h4>
{visibleGroups.map(g=>(
<p key={g.id}>۞ <b>{g.name}</b> | {g.days.map(d=>DAY_NAMES[d]).join(" و")} {g.time||""} |
{approved.filter(s=>s.groupId===g.id).length} طالب</p>))}
<h4>حضوري وانصرافي</h4>
<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7}}>
<button style={{...S.button,margin:0,padding:11}} onClick={()=>{
add("teacherAttendance",{teacherId:myTeacher.id,status:"حاضر",arrivalTime:nowTime()});
setMessage(`اتسجل حضورك ${nowTime()} ۞`);}}>تسجيل حضور</button>
<button style={{...S.goldButton,margin:0,padding:11}} onClick={()=>{
add("teacherAttendance",{teacherId:myTeacher.id,status:"حاضر",departureTime:nowTime()});
setMessage(`اتسجل انصرافك ${nowTime()} ۞`);}}>تسجيل انصراف</button>
</div>
{db.teacherAttendance.filter(a=>a.teacherId===myTeacher.id).slice().reverse().slice(0,7).map(a=>(
<p key={a.id} style={{fontSize:14,borderBottom:"1px solid #f0e8d2",padding:"5px 0"}}>
{a.date} | {a.status}{a.arrivalTime?` | حضور ${a.arrivalTime}`:""}{a.departureTime?` | انصراف ${a.departureTime}`:""}</p>))}
</div>)}

{menu==="session"&&(
<div style={S.card}><h3>◉ الحضور والتسميع</h3>
{groupSelect("sessionGroup",visibleGroups)}
<label style={{fontWeight:"bold"}}>تاريخ الحلقة</label>
<input style={S.input} type="date" value={sessionDateISO} onChange={e=>set("sessionDate",e.target.value)}/>
<div style={{background:C.cream,border:"1px solid #c9b98a",borderRadius:14,padding:11,textAlign:"center",marginBottom:10}}>
<b style={{fontSize:17}}>{sessionDateText}</b>
{sessionGroup&&<div style={{fontSize:14}}>
{sessionGroup.days.includes(sessionDate.getDay())?`يوم حلقة ${sessionGroup.name} ${sessionGroup.time||""}`:`تنبيه: أيامها ${sessionGroup.days.map(d=>DAY_NAMES[d]).join(" و")}`}
</div>}</div>
{groupSessionDates.length>0&&<div>
<p style={{fontWeight:"bold"}}>أيام حلقة {sessionGroup.name} بالتواريخ:</p>
{groupSessionDates.map(d=>(
<button key={isoOf(d)} style={isoOf(d)===sessionDateISO?S.goldButton:S.button}
onClick={()=>set("sessionDate",isoOf(d))}>{dateTextOf(d)}</button>))}</div>}
{sessionGroup&&<div style={{marginTop:8}}>
<label style={{margin:6}}><input type="checkbox" checked={sessionGroup.hasAhkam!==false}
onChange={e=>update("groups",sessionGroup.id,{hasAhkam:e.target.checked})}/> عليها أحكام</label>
<label style={{margin:6}}><input type="checkbox" checked={sessionGroup.hasTarbawi!==false}
onChange={e=>update("groups",sessionGroup.id,{hasTarbawi:e.target.checked})}/> عليها تربوي</label>
</div>}
{sessionStudents.map(s=>{
const savedAttendance=db.attendance.filter(a=>a.studentId===s.id&&a.date===sessionDateText).at(-1);
const savedDeparture=db.departures.filter(d=>d.studentId===s.id&&d.date===sessionDateText).at(-1);
const savedGrade=db.evaluations.filter(e=>e.studentId===s.id&&e.date===sessionDateText).at(-1);
return(
<div key={s.id} style={{border:"1px solid #e3ddcf",borderRadius:16,padding:13,marginTop:12,background:"#fffdf7"}}>
<div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:6,alignItems:"center"}}>
<b style={{fontSize:18}}>{s.name}</b><span style={{fontSize:13}}>{s.age} سنة | {rankOf(s)} | {s.juz} جزء</span>
{savedAttendance&&<span style={S.badge}>{savedAttendance.status}</span>}
{savedDeparture&&<span style={S.badge}>انصرف {savedDeparture.time}</span>}
{savedGrade&&<span style={S.badge}>حفظ {savedGrade.memorization}/10 | مراجعة {savedGrade.review}/10</span>}
</div>
<div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:7,margin:"9px 0"}}>
{["حاضر","غائب","معتذر"].map(status=>(
<button key={status} style={{...(status==="حاضر"?S.button:status==="غائب"?S.danger:S.goldButton),margin:0,padding:11}}
onClick={()=>{add("attendance",{studentId:s.id,groupId:sessionGroupId,status,date:sessionDateText,time:nowTime()});
setMessage(`${s.name}: ${status} | ${sessionDateText}`);}}>{status}</button>))}
<button style={{...S.goldButton,margin:0,padding:11}} onClick={()=>{
add("departures",{studentId:s.id,groupId:sessionGroupId,date:sessionDateText,time:nowTime()});
setMessage(`انصراف ${s.name}: ${nowTime()} | ${sessionDateText}`);}}>انصراف</button>
</div>
<div style={S.grid2}>
<select style={S.input} value={form[`surah_${s.id}`]||SURAHS[0]} onChange={e=>set(`surah_${s.id}`,e.target.value)}>
{SURAHS.map(surah=><option key={surah} value={surah}>{surah}</option>)}</select>
<select style={S.input} value={form[`grade_${s.id}`]||"ممتاز"} onChange={e=>set(`grade_${s.id}`,e.target.value)}>
{["يحتاج إعادة","جيد","جيد جدا","ممتاز"].map(g=><option key={g} value={g}>{g}</option>)}</select>
<input style={S.input} placeholder="الحفظ /10" type="number" min="0" max="10" value={form[`mem_${s.id}`]||""} onChange={e=>set(`mem_${s.id}`,e.target.value)}/>
<input style={S.input} placeholder="المراجعة /10" type="number" min="0" max="10" value={form[`rev_${s.id}`]||""} onChange={e=>set(`rev_${s.id}`,e.target.value)}/>
{sessionGroup?.hasTarbawi!==false&&<input style={S.input} placeholder="التربوية /10" type="number" min="0" max="10" value={form[`beh_${s.id}`]||""} onChange={e=>set(`beh_${s.id}`,e.target.value)}/>}
{sessionGroup?.hasAhkam!==false&&<input style={S.input} placeholder="الأحكام /10" type="number" min="0" max="10" value={form[`ahk_${s.id}`]||""} onChange={e=>set(`ahk_${s.id}`,e.target.value)}/>}
</div>
<input style={S.input} placeholder="ملاحظة على الطالب" value={form[`note_${s.id}`]||""} onChange={e=>set(`note_${s.id}`,e.target.value)}/>
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{
add("recitations",{studentId:s.id,groupId:sessionGroupId,date:sessionDateText,surah:form[`surah_${s.id}`]||SURAHS[0],grade:form[`grade_${s.id}`]||"ممتاز",notes:form[`note_${s.id}`]||""});
add("evaluations",{studentId:s.id,date:sessionDateText,memorization:Math.min(10,Number(form[`mem_${s.id}`]||0)),review:Math.min(10,Number(form[`rev_${s.id}`]||0)),behavior:Math.min(10,Number(form[`beh_${s.id}`]||10)),ahkam:Math.min(10,Number(form[`ahk_${s.id}`]||0)),notes:form[`note_${s.id}`]||""});
setMessage(`اتسجل ${s.name} بتاريخ ${sessionDateText} ۞`);
}}>حفظ التسميع والدرجات</button>
{quickWhatsApp(s)}
</div>);})}
</div>)}

{menu==="requests"&&(
<div style={S.card}><h3>✉ طلبات الانضمام</h3>
{(isAdmin?pending:pending.filter(s=>visibleGroups.some(g=>g.id===s.groupId))).map(s=>(
<div key={s.id} style={{borderBottom:"1px solid #e5d9b8",padding:"10px 0"}}>
<p><b>{s.name}</b> | {s.phone} | {s.age} سنة | حافظ {s.juz} جزء</p>
{groupSelect(`reqGroup_${s.id}`,visibleGroups)}
<button style={S.button} onClick={()=>update("students",s.id,{status:"approved",groupId:Number(form[`reqGroup_${s.id}`]||s.groupId)})}>قبول وربطه بالمجموعة</button>
<button style={S.danger} onClick={()=>update("students",s.id,{status:"rejected"})}>رفض</button>
</div>))}
{!pending.length&&<p>مفيش طلبات مستنية ۞</p>}</div>)}

{menu==="students"&&(
<div style={S.card}><h3>☰ {isAdmin?"إدارة الطلاب":"طلاب مجموعتي"}</h3>
{input("newName","اسم طالب جديد")}{input("newPhone","رقم ولي الأمر","tel")}
<div style={S.grid2}><div>{input("newAge","العمر","number")}</div>
<div>{input("newJuz","الأجزاء","number")}</div></div>
{input("newAddress","محل سكن الطالب")}
{input("newGuardianJob","شغل ولي الأمر")}
{groupSelect("newGroupId",visibleGroups)}
{passwordInput("newPassword","كلمة مرور الطالب")}
<button style={{...S.button,width:"100%",padding:12}} onClick={addStudentByStaff}>✦ إضافة طالب</button><hr/>
{input("searchStudent","ابحث بالاسم أو رقم التليفون")}
{(isAdmin?db.students:visibleStudents).filter(s=>!form.searchStudent||s.name.includes(form.searchStudent)||s.phone.includes(form.searchStudent))
.map(s=>{const reg=regularityOf(s,db);const g=groupOf(s.groupId);return(
<div key={s.id} style={{borderBottom:"1px solid #e5d9b8",padding:"10px 0"}}>
<p><b>{s.name}</b> | {s.age} سنة | {s.phone} | {s.password}</p>
<p style={{fontSize:14}}>{g?.name||"بدون مجموعة"} | {g?g.days.map(d=>DAY_NAMES[d]).join(" و"):""} |
المعلم: {teacherOf(g?.teacherId)?.name||"—"} | {s.juz} جزء | {reg.regular?"منتظم":"غير منتظم"}</p>
{groupSelect(`move_${s.id}`,visibleGroups)}
<button style={S.button} onClick={()=>update("students",s.id,{groupId:Number(form[`move_${s.id}`]||s.groupId),status:"approved"})}>نقل للمجموعة</button>
<button style={S.button} onClick={()=>update("students",s.id,{juz:Math.min(30,s.juz+1)})}>جزء حفظ</button>
{quickWhatsApp(s)}
<button style={S.danger} onClick={()=>{if(confirm(`حذف ${s.name} نهائيا؟`))remove("students",s.id);}}>حذف الطالب</button>
</div>);})}
</div>)}

{menu==="certificates"&&(
<div style={S.card}><h3>۩ شهادات تكريم</h3>
{studentSelect("certStudent")}
{select("certType",["شهادة تكريم","شهادة تقدير","شهادة تفوق","شهادة إتمام جزء","شهادة ختم القرآن","شهادة حسن سلوك","شهادة انتظام في الحضور"])}
{input("certReason","سبب التكريم")}
{certStudent&&<>
<Certificate student={certStudent} group={certGroup} teacherName={teacherOf(certGroup?.teacherId)?.name||""}
type={form.certType||"شهادة تكريم"}
reason={form.certReason||`لتميزه في حفظ القرآن الكريم، وقد أتم حفظ ${certStudent.juz} جزء، سائلين الله أن يجعله من أهل القرآن وخاصته`}/>
<button style={{...S.goldButton,width:"100%",padding:12}} onClick={()=>printCertificate(certStudent)}>طباعة / حفظ الشهادة PDF</button>
<a href={whatsappLink(certStudent.phone,`السلام عليكم، نبارك للطالب ${certStudent.name} حصوله على ${form.certType||"شهادة تكريم"} من مدرسة النور ۞`)} target="_blank" rel="noreferrer">
<button style={S.button}>إخبار ولي الأمر واتساب</button></a>
</>}
</div>)}

{menu==="homework"&&(
<div style={S.card}><h3>❦ واجب حفظ ومراجعة</h3>
{studentSelect()}
<div style={S.grid2}><div>{input("hwMemorization","الحفظ الجديد")}</div>
<div>{input("hwReview","المراجعة")}</div></div>
{input("hwNotes","ملاحظة")}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>add("homework",{studentId:targetId(),memorization:form.hwMemorization||"",review:form.hwReview||"",notes:form.hwNotes||""})}>تنزيل الواجب</button></div>)}

{menu==="voice"&&(
<div style={S.card}><h3>◎ تسجيلات صوتية</h3>
{input("voiceTitle","عنوان التسجيل")}
{select("voiceKind",["قراءة الجديد","تصحيح أخطاء","مراجعة","موعظة قصيرة"])}
{select("voiceTarget",["الكل",...visibleGroups.map(g=>g.name),...visibleStudents.map(s=>s.name)])}
{input("voiceLink","لينك تسجيل Google Drive")}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{
const target=form.voiceTarget||"الكل";
const student=visibleStudents.find(s=>s.name===target);
const group=visibleGroups.find(g=>g.name===target);
add("voiceNotes",{title:form.voiceTitle||"",kind:form.voiceKind||"قراءة الجديد",link:form.voiceLink||"",studentId:student?student.id:0,groupId:group?group.id:0});
setMessage("اتبعت التسجيل ۞");}}>إرسال التسجيل</button></div>)}

{menu==="quiz"&&(
<div style={S.card}><h3>؟ سؤال مسابقة</h3>
{input("question","السؤال")}
<div style={S.grid2}><div>{input("option1","الاختيار الأول")}</div>
<div>{input("option2","الاختيار التاني")}</div>
<div>{input("option3","الاختيار التالت")}</div>
<div>{input("points","النقط","number")}</div></div>
{input("answer","الإجابة الصح زي الاختيار بالظبط")}
{select("quizTarget",["الكل",...visibleGroups.map(g=>g.name)])}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{
const group=visibleGroups.find(g=>g.name===form.quizTarget);
add("quiz",{question:form.question||"",option1:form.option1||"",option2:form.option2||"",option3:form.option3||"",answer:form.answer||"",points:Number(form.points||10),groupId:group?group.id:0});
}}>نشر السؤال</button></div>)}

{menu==="board"&&(
<div style={S.card}><h3>✒ سبورة المعلم</h3>
{input("boardTitle","عنوان الدرس")}{input("boardBody","الشرح")}
{input("boardLink","لينك شرح أو تسجيل")}
{select("boardTarget",["الكل",...visibleGroups.map(g=>g.name)])}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{
const group=visibleGroups.find(g=>g.name===form.boardTarget);
add("board",{title:form.boardTitle||"",body:form.boardBody||"",link:form.boardLink||"",groupId:group?group.id:0});
}}>نشر على السبورة</button></div>)}

{menu==="messages"&&(
<div style={S.card}><h3>✉ الرسائل</h3>
{db.messages.slice().reverse().map(m=>(
<p key={m.id}>{m.date} | {m.sender==="student"?studentOf(m.studentId)?.name:"المعلم"}: {m.body}</p>))}
{select("msgTarget",["الكل",...visibleGroups.map(g=>g.name),...visibleStudents.map(s=>s.name)])}
{input("teacherMessage","رسالتك")}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{
const target=form.msgTarget||"الكل";
const student=visibleStudents.find(s=>s.name===target);
const group=visibleGroups.find(g=>g.name===target);
add("messages",{sender:"teacher",studentId:student?student.id:0,groupId:group?group.id:0,body:form.teacherMessage||""});
}}>إرسال</button></div>)}

{isAdmin&&menu==="announcements"&&(
<div style={S.card}><h3>۩ إعلانات وامتحانات: المدير بس</h3>
{select("examType",["امتحان نصف العام","امتحان نهاية العام","امتحان دوري أول","امتحان دوري ثاني","اختبار شهري","إعلان عام"])}
{input("annTitle","عنوان الإعلان")}{input("annBody","التفاصيل")}
{input("annDate","اليوم والميعاد")}
{select("annTarget",["الكل","المعلمين",...db.groups.map(g=>g.name)])}
<button style={{...S.goldButton,width:"100%",padding:12}} onClick={()=>{
const target=form.annTarget||"الكل";
const group=db.groups.find(g=>g.name===target);
add("announcements",{examType:form.examType||"امتحان نصف العام",title:form.annTitle||"",body:form.annBody||"",examDate:form.annDate||"",target:group?"مجموعة":target,groupId:group?group.id:0});
setMessage("اتنشر الإعلان ۩");}}>نشر الإعلان</button><hr/>
{db.announcements.slice().reverse().map(a=>(
<p key={a.id}><b>{a.examType}: {a.title}</b> | {a.examDate} | {a.target==="مجموعة"?groupOf(a.groupId)?.name:a.target}
<button style={S.danger} onClick={()=>remove("announcements",a.id)}>حذف</button></p>))}
</div>)}

{isAdmin&&menu==="documents"&&(
<div style={S.card}><h3>▣ رفع مستندات: المدير بس</h3>
{select("docKind",["أحكام","تربوي"])}
{input("docTitle","عنوان المستند")}
<input style={S.input} type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,image/*" onChange={uploadDocument}/>
<p style={{fontSize:14}}>PDF أو مستند أصغر من 3 ميجا</p>
{documentsCard(null)}</div>)}

{isAdmin&&menu==="manage"&&(
<div style={S.card}><h3>⚙ المعلمين والمجموعات</h3>
<h4>✦ إضافة معلم وبياناته الشخصية</h4>
{input("teacherName","اسم المعلم")}{input("teacherPhone","رقم التليفون","tel")}
{passwordInput("teacherPassword","كلمة مرور المعلم")}
{teacherProfileFields("newTeacher_",null)}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>{
if(form.teacherName&&form.teacherPhone&&form.teacherPassword)
add("teachers",{name:normalizeName(form.teacherName),phone:form.teacherPhone.trim(),password:form.teacherPassword,...teacherProfileData("newTeacher_",null)});
}}>إضافة المعلم</button>
{db.teachers.map(t=>(
<p key={t.id}>۞ <b>{t.name}</b> | {t.phone} | {t.certified||"غير مجاز"}<br/>
<span style={{fontSize:14}}>{db.groups.filter(g=>g.teacherId===t.id).map(g=>g.name).join("، ")||"لسه مفيش مجموعات"}</span>
<button style={S.danger} onClick={()=>{if(confirm(`حذف المعلم ${t.name}؟`))remove("teachers",t.id);}}>حذف</button></p>))}
<hr/><h4>✦ إضافة مجموعة</h4>
<div style={S.grid2}><div>{input("groupName","اسم المجموعة")}</div>
<div>{input("groupTime","ميعاد الحلقة")}</div></div>
<select style={S.input} value={form.groupTeacher||db.teachers[0]?.id||""} onChange={e=>set("groupTeacher",Number(e.target.value))}>
{db.teachers.map(t=><option key={t.id} value={t.id}>{t.name}</option>)}</select>
<div>{DAY_NAMES.map((day,i)=>(
<label key={day} style={{margin:5,display:"inline-block"}}>
<input type="checkbox" checked={(form.groupDays||[]).includes(i)}
onChange={e=>{const days=form.groupDays||[];set("groupDays",e.target.checked?[...days,i]:days.filter(d=>d!==i));}}/>
{" "}{day}</label>))}</div>
<label style={{margin:6}}><input type="checkbox" checked={form.groupAhkam!==false} onChange={e=>set("groupAhkam",e.target.checked)}/> عليها أحكام</label>
<label style={{margin:6}}><input type="checkbox" checked={form.groupTarbawi!==false} onChange={e=>set("groupTarbawi",e.target.checked)}/> عليها تربوي</label><br/>
<button style={{...S.goldButton,width:"100%",padding:12}} onClick={()=>{
if(form.groupName)add("groups",{name:form.groupName,time:form.groupTime||"",teacherId:Number(form.groupTeacher||db.teachers[0]?.id||0),days:form.groupDays||[],hasAhkam:form.groupAhkam!==false,hasTarbawi:form.groupTarbawi!==false});
}}>إضافة المجموعة وربطها</button>
{db.groups.map(g=>(
<div key={g.id} style={{borderBottom:"1px solid #eee5cf",padding:"9px 0"}}>
<p>۞ <b>{g.name}</b> | {g.days.map(d=>DAY_NAMES[d]).join(" و")} {g.time||""} | {teacherOf(g.teacherId)?.name||"لسه"}</p>
<label style={{margin:6}}><input type="checkbox" checked={g.hasAhkam!==false} onChange={e=>update("groups",g.id,{hasAhkam:e.target.checked})}/> أحكام</label>
<label style={{margin:6}}><input type="checkbox" checked={g.hasTarbawi!==false} onChange={e=>update("groups",g.id,{hasTarbawi:e.target.checked})}/> تربوي</label>
<button style={S.danger} onClick={()=>{if(confirm(`حذف مجموعة ${g.name}؟`))remove("groups",g.id);}}>حذف</button>
</div>))}
</div>)}

{isAdmin&&menu==="meet"&&(
<div style={S.card}><h3>▣ الحلقة الأونلاين</h3>
{input("meetLink","لينك Google Meet")}
<button style={{...S.button,width:"100%",padding:12}} onClick={()=>setDb(d=>({...d,meetLink:form.meetLink||""}))}>حفظ ونشر للطلاب</button>
{db.meetLink&&<p style={{fontSize:14}}>اللينك الحالي: {db.meetLink}</p>}</div>)}
</>}
{tab==="messages"&&(
<div style={S.card}><h2>✉ الرسائل</h2>
{isAdmin&&pending.length>0&&<p>عندك {pending.length} طلب انضمام</p>}
{db.messages.slice().reverse().map(m=>(
<p key={m.id}>{m.date} | {m.sender==="student"?studentOf(m.studentId)?.name:"المعلم"}: {m.body}</p>))}</div>)}
{tab==="mushaf"&&mushafTab}{tab==="adhkar"&&adhkarTab}
{tab==="more"&&(
<div style={S.card}><h2>❖ المزيد</h2>
<p>مدرسة النور لتحفيظ القرآن الكريم بالجارحي، بالتعاون مع جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم</p>
{MOTIVATION.map(t=><p key={t}>{t}</p>)}
<button style={S.danger} onClick={()=>setSession(null)}>تسجيل الخروج</button></div>)}
{bottomNav}
</main>);
}
