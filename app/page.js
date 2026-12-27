"use client";
import { useEffect, useRef, useState } from "react";

// مدرسة النور لتحفيظ القرآن الكريم بالجارحي
// جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم
const ADMIN_PASSWORD = "1234";
const DAY_NAMES = ["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
const MONTH_NAMES = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
const SURAHS = ["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];
const RECITERS = {"محمود خليل الحصري":"https://server13.mp3quran.net/husr/","محمد صديق المنشاوي":"https://server10.mp3quran.net/minsh/","عبد الباسط عبد الصمد (مرتل)":"https://server7.mp3quran.net/basit/","عبد الباسط عبد الصمد (مجود)":"https://server13.mp3quran.net/basit_mjwd/","مصطفى إسماعيل":"https://server8.mp3quran.net/mustafa/","محمود علي البنا":"https://server8.mp3quran.net/banna/","عبد الرحمن السديس":"https://server11.mp3quran.net/sds/","ماهر المعيقلي":"https://server12.mp3quran.net/maher/","سعد الغامدي":"https://server7.mp3quran.net/s_gmd/","ياسر الدوسري":"https://server11.mp3quran.net/yasser/","مشاري راشد العفاسي":"https://server8.mp3quran.net/afs/"};
const MOTIVATION = ["قال ﷺ: «خيركم من تعلم القرآن وعلمه» رواه البخاري ۞","قال ﷺ: «الماهر بالقرآن مع السفرة الكرام البررة» متفق عليه ۞","قال ﷺ: «اقرؤوا القرآن فإنه يأتي يوم القيامة شفيعا لأصحابه» رواه مسلم ۞","﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾ [المزمل: 4] ۞","﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾ [طه: 114] ۞","﴿أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾ [الرعد: 28] ۞"];
const ADHKAR = [{text:"سبحان الله",count:33},{text:"الحمد لله",count:33},{text:"الله أكبر",count:33},{text:"لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير",count:10},{text:"أستغفر الله العظيم وأتوب إليه",count:100},{text:"اللهم صل وسلم على نبينا محمد",count:10}];
const EMPTY_DB = {teachers:[],groups:[],students:[],attendance:[],recitations:[],evaluations:[],homework:[],messages:[],board:[],quiz:[],answers:[],voiceNotes:[],announcements:[],documents:[],meetLink:""};
const today = new Date();
const isoOf = d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const dateTextOf = d=>`${DAY_NAMES[d.getDay()]} ${d.getDate()} ${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`;
const todayText = dateTextOf(today);
const quote = MOTIVATION[today.getDate() % MOTIVATION.length];
const whatsappLink = (phone,text)=>{let d=String(phone||"").replace(/\D/g,"");if(d.startsWith("0"))d="20"+d.slice(1);return `https://wa.me/${d}?text=${encodeURIComponent(text)}`;};
const directAudioLink = url=>{const m=String(url).match(/\/d\/([\w-]+)/);return m?`https://drive.google.com/uc?export=download&id=${m[1]}`:url;};
const normalizeName = n=>String(n||"").trim().replace(/\s+/g," ");
const rankOf = s=>s.juz>=30?"۞ خاتم القرآن":s.juz>=25?"❖ حافظ متقن":s.juz>=20?"✦ نجم الحلقة":s.juz>=15?"✧ رفيق حفظ":s.juz>=10?"❀ طالب متميز":s.juz>=5?"❁ طالب مجتهد":s.juz>=1?"✿ بطل صاعد":"❧ بطل صغير";
function badgesOf(student,db){const b=[];[[1,"❧","أول جزء"],[5,"❁","خمسة أجزاء"],[10,"✦","عشرة أجزاء"],[15,"۞","نصف القرآن"],[20,"❖","عشرون جزءا"],[25,"✧","قرب الختمة"],[30,"۩","الختمة"]].forEach(([n,icon,label])=>{if(student.juz>=n)b.push({icon,label});});
  if(db.answers.filter(a=>a.studentId===student.id).reduce((x,a)=>x+a.points,0)>=50)b.push({icon:"؟",label:"بطل المسابقات"});
  if(db.attendance.filter(a=>a.studentId===student.id&&a.status==="حاضر").length>=10)b.push({icon:"◷",label:"ملتزم بالحضور"});return b;}
function starsOf(student,db){const e=db.evaluations.filter(x=>x.studentId===student.id);if(!e.length)return Math.min(5,Math.ceil(student.juz/6));return Math.max(1,Math.min(5,Math.round(e.reduce((x,y)=>x+y.memorization,0)/e.length/2)));}
function regularityOf(student,db){const r=db.attendance.filter(a=>a.studentId===student.id);const present=r.filter(a=>a.status==="حاضر").length;const absent=r.filter(a=>a.status==="غائب").length;const rate=r.length?Math.round(present/r.length*100):null;return{present,absent,rate,regular:rate===null||rate>=80};}

const C={green:"#0f3d33",greenSoft:"#e6f0ea",gold:"#b8860b",cream:"#fdf6e9",ink:"#22312c"};
// أحجام صغيرة ومتوسطة مناسبة للموبايل
const S={
  page:{direction:"rtl",fontFamily:"Georgia,'Traditional Arabic',serif",fontSize:15,lineHeight:1.55,color:C.ink,minHeight:"100vh",padding:"10px 10px 84px",background:"linear-gradient(180deg,#f7f3ea,#eef3ee)"},
  hero:{background:"linear-gradient(160deg,#0f3d33,#17594a 65%,#0f3d33)",color:"#fdf6e9",padding:"14px 16px",borderRadius:"56px 56px 20px 20px",textAlign:"center",marginBottom:10,border:`2px solid ${C.gold}`,boxShadow:"0 10px 22px rgba(15,61,51,.28)"},
  card:{background:"#fff",border:"1px solid #e3ddcf",borderRadius:16,padding:12,marginBottom:10,boxShadow:"0 4px 12px rgba(15,61,51,.07)"},
  input:{width:"100%",padding:"8px 11px",margin:"4px 0 8px",borderRadius:"3px 13px 3px 13px",border:"1px solid #c9b98a",fontSize:15,boxSizing:"border-box",background:"#fffaf0",fontFamily:"inherit"},
  button:{background:"linear-gradient(180deg,#17594a,#0f3d33)",color:"#f6e7bd",border:"1px solid #b8860b",borderRadius:"3px 14px 3px 14px",padding:"7px 14px",fontSize:14,fontWeight:"bold",cursor:"pointer",margin:3,boxShadow:"0 3px 0 #08251f",fontFamily:"inherit"},
  goldButton:{background:"linear-gradient(180deg,#e3bc55,#b8860b)",color:"#0f3d33",border:"1px solid #7c5a06",borderRadius:"14px 3px 14px 3px",padding:"7px 14px",fontSize:14,fontWeight:"bold",cursor:"pointer",margin:3,boxShadow:"0 3px 0 #7c5a06",fontFamily:"inherit"},
  danger:{background:"linear-gradient(180deg,#a63d40,#7f1d1d)",color:"#fdf6e9",border:"1px solid #5f1212",borderRadius:"3px 14px 3px 14px",padding:"7px 14px",fontSize:14,fontWeight:"bold",cursor:"pointer",margin:3,boxShadow:"0 3px 0 #450a0a",fontFamily:"inherit"},
  bottomNav:{position:"fixed",bottom:0,right:0,left:0,background:"linear-gradient(180deg,#17594a,#0f3d33)",display:"flex",justifyContent:"space-around",padding:"6px 2px",zIndex:10,borderTop:`3px solid ${C.gold}`},
  navButton:{background:"transparent",color:"#fdf6e9",border:0,fontSize:13,fontWeight:"bold",cursor:"pointer",padding:"5px 6px",borderRadius:10,fontFamily:"inherit"},
  navActive:{background:"linear-gradient(180deg,#e3bc55,#b8860b)",color:"#0f3d33",border:0,fontSize:13,fontWeight:"bold",cursor:"pointer",padding:"5px 6px",borderRadius:10,fontFamily:"inherit"},
  badge:{display:"inline-block",background:C.cream,border:"1px solid #c9b98a",borderRadius:12,padding:"3px 10px",margin:2,fontWeight:"bold",fontSize:13},
  sideItem:{display:"block",width:"100%",textAlign:"right",background:"transparent",color:"#e9f2ec",border:0,borderRadius:11,padding:"8px 11px",fontSize:14,fontWeight:"bold",cursor:"pointer",marginBottom:3,fontFamily:"inherit"},
  sideActive:{display:"block",width:"100%",textAlign:"right",background:"linear-gradient(180deg,#e3bc55,#b8860b)",color:"#0f3d33",border:0,borderRadius:11,padding:"8px 11px",fontSize:14,fontWeight:"bold",cursor:"pointer",marginBottom:3,fontFamily:"inherit"},
  grid2:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8},
};
function Medal({badge}){return(<span style={{display:"inline-flex",flexDirection:"column",alignItems:"center",margin:4,width:64}}>
  <span style={{width:44,height:44,borderRadius:"50% 50% 50% 7px",background:"linear-gradient(135deg,#e3bc55,#17594a)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:21,color:"#fff",border:"2px solid #b8860b",transform:"rotate(-45deg)"}}><span style={{transform:"rotate(45deg)"}}>{badge.icon}</span></span>
  <span style={{fontSize:11,fontWeight:"bold",marginTop:6}}>{badge.label}</span></span>);}
function GradeCard({label,value,color}){return(<div style={{textAlign:"center",borderRadius:14,padding:9,background:color,border:"1px solid #e3ddcf"}}>
  <div style={{fontSize:24,fontWeight:"bold"}}>{value ?? "—"}</div><div style={{fontWeight:"bold",fontSize:13}}>{label}</div>
  <div style={{fontSize:11,color:"#5b6b62"}}>من 10</div></div>);}

function Certificate({student,group,teacherName,type,reason}){
  const logo={width:76,height:76,borderRadius:"50%",border:"3px solid #b8860b",objectFit:"cover",background:"#fff"};
  return(
    <div style={{borderRadius:22,padding:8,marginBottom:10,background:"linear-gradient(135deg,#b8860b,#f6e7bd 35%,#17594a 70%,#b8860b)",boxShadow:"0 14px 30px rgba(15,61,51,.25)"}}>
      <div style={{position:"relative",border:"3px double #b8860b",borderRadius:18,padding:"16px 18px 20px",textAlign:"center",color:"#0f3d33",
        background:"radial-gradient(circle at 92% 8%,rgba(227,188,85,.38) 0 80px,transparent 81px),linear-gradient(160deg,#fffdf4,#fdf6e9 55%,#eef5ee)"}}>
        <div style={{position:"absolute",top:8,left:12,color:"#b8860b"}}>۞ ❖ ۞</div>
        <div style={{display:"flex",justifyContent:"flex-start",gap:12}}>
          {[["/12345.PNG","مدرسة النور"],["/26765.PNG","جمعية تنمية المجتمع"]].map(([src,label])=>(
            <div key={src} style={{textAlign:"center"}}>
              <img src={src} alt={label} style={logo} onError={e=>{e.currentTarget.style.display="none";}}/>
              <div style={{fontSize:11,fontWeight:"bold"}}>{label}</div></div>))}
        </div>
        <p style={{margin:"6px 0 0",color:"#b8860b",letterSpacing:4}}>✦ ۞ ✦ ۞ ✦</p>
        <h3 style={{margin:"3px 0",fontSize:19}}>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</h3>
        <p style={{margin:2,fontSize:13}}>بالتعاون مع جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم</p>
        <h2 style={{margin:"10px 0 3px",fontSize:30,color:"#17594a"}}>۞ {type} ۞</h2>
        <p style={{margin:3}}>تتشرف إدارة المدرسة بمنح هذه الشهادة إلى الطالب</p>
        <div style={{display:"inline-block",minWidth:"65%",padding:"6px 22px",margin:"6px 0",borderBottom:"3px solid #b8860b",borderTop:"1px solid #e3bc55",background:"linear-gradient(90deg,transparent,rgba(246,231,189,.85),transparent)"}}>
          <span style={{fontSize:28,fontWeight:"bold",color:"#b8860b"}}>{student.name}</span></div>
        <p style={{fontSize:16,lineHeight:1.8,margin:"6px 12px"}}>{reason}</p>
        <p style={{margin:3,fontSize:13}}>{group?`المجموعة: ${group.name} | `:""}حفظ {student.juz} جزء | {rankOf(student)}</p>
        <p style={{margin:3,fontSize:13}}>حررت في: {todayText}</p>
        <div style={{display:"flex",gap:8,marginTop:34,flexWrap:"wrap"}}>
          {[["المشرف العام",""],["معلم الحلقة",teacherName||""],["مدير المدرسة",""]].map(([role,name])=>(
            <div key={role} style={{flex:1,textAlign:"center",minWidth:90}}>
              <div style={{height:28,fontWeight:"bold"}}>{name}</div>
              <div style={{borderTop:"2px solid #17594a",paddingTop:5,fontWeight:"bold"}}>{role}</div>
              <div style={{fontSize:11,color:"#5b6b62"}}>التوقيع</div></div>))}
        </div>
      </div>
    </div>);
}
function VoiceRecorder({onSave}){
  const[recording,setRecording]=useState(false);const[audioUrl,setAudioUrl]=useState("");
  const recorderRef=useRef(null);const chunksRef=useRef([]);
  async function start(){try{
    const stream=await navigator.mediaDevices.getUserMedia({audio:true});
    const recorder=new MediaRecorder(stream);chunksRef.current=[];
    recorder.ondataavailable=e=>chunksRef.current.push(e.data);
    recorder.onstop=()=>{const reader=new FileReader();
      reader.onload=()=>setAudioUrl(reader.result);
      reader.readAsDataURL(new Blob(chunksRef.current,{type:"audio/webm"}));
      stream.getTracks().forEach(t=>t.stop());};
    recorderRef.current=recorder;recorder.start();setRecording(true);
  }catch{alert("اسمح للمنصة تستخدم الميكروفون");}}
  return(<div style={{border:"1px dashed #b8860b",borderRadius:16,padding:10,textAlign:"center",background:"#fffaf0"}}>
    <p style={{fontWeight:"bold"}}>◉ سجل بصوتك دلوقتي</p>
    {!recording?<button style={S.danger} onClick={start}>◉ ابدأ التسجيل</button>
      :<button style={S.button} onClick={()=>{recorderRef.current?.stop();setRecording(false);}}>■ وقف التسجيل</button>}
    {audioUrl&&<><audio controls src={audioUrl} style={{width:"100%",marginTop:8}}/>
      <button style={S.button} onClick={()=>onSave(audioUrl)}>حفظ وإرسال للطالب</button></>}
  </div>);
}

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
    if(isAdmin||a.target==="الكل")return true;
    if(me)return a.groupId===me.groupId;
    if(myTeacher)return a.target==="المعلمين"||visibleGroups.some(g=>g.id===a.groupId);
    return false;}).slice().reverse();
  const duplicateStudent=(name,phone)=>db.students.some(s=>
    normalizeName(s.name)===normalizeName(name)&&s.phone===String(phone||"").trim());

  function registerStudent(){
    if(!form.name||!form.phone||!form.password||form.password.length<4)
      return setMessage("اكتب الاسم ورقم التليفون وكلمة سر 4 حروف على الأقل");
    if(duplicateStudent(form.name,form.phone))
      return setMessage("الطالب ده مسجل قبل كده بنفس الاسم ورقم التليفون");
    if(db.students.some(s=>s.phone===form.phone.trim()))
      return setMessage("رقم التليفون ده مسجل قبل كده");
    add("students",{name:normalizeName(form.name),phone:form.phone.trim(),age:Number(form.age||12),
      juz:Number(form.juz||0),password:form.password,
      groupId:Number(form.groupId||db.groups[0]?.id||0),status:"pending"});
    setMessage("وصل طلبك للمشرف، استنى موافقته");
  }
  function addStudentByStaff(){
    if(!form.newName||!form.newPhone||!form.newPassword)
      return setMessage("اكتب اسم الطالب ورقم التليفون وكلمة المرور");
    if(duplicateStudent(form.newName,form.newPhone))
      return setMessage("الطالب ده موجود بنفس الاسم ورقم التليفون");
    if(db.students.some(s=>s.phone===form.newPhone.trim()))
      return setMessage("رقم التليفون ده مسجل قبل كده");
    add("students",{name:normalizeName(form.newName),phone:form.newPhone.trim(),
      age:Number(form.newAge||12),juz:Number(form.newJuz||0),
      groupId:Number(form.newGroupId||visibleGroups[0]?.id||0),
      password:form.newPassword,status:"approved"});
    setMessage(`اتضاف الطالب ${normalizeName(form.newName)} ۞`);
  }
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
      setSession({type:"student",id:found.id});
    }
    setTab("home");setMenu("dashboard");setMessage("");
  }
  function printCertificate(student){
    const type=form.certType||"شهادة تكريم";
    const reason=form.certReason||`لتميزه في حفظ القرآن الكريم، وقد أتم حفظ ${student.juz} جزء، سائلين الله أن يجعله من أهل القرآن وخاصته`;
    const group=groupOf(student.groupId);
    const teacherName=teacherOf(group?.teacherId)?.name||"";
    const w=window.open("","_blank");
    if(!w)return alert("اسمح بفتح النوافذ عشان تطبع الشهادة");
    w.document.write(`<html dir="rtl"><head><title>${type} - ${student.name}</title>
    <style>@page{size:A4 landscape;margin:10mm}
      body{font-family:Georgia,'Traditional Arabic',serif;color:#0f3d33;margin:0;padding:16px}
      .outer{border-radius:26px;padding:9px;background:linear-gradient(135deg,#b8860b,#f6e7bd 35%,#17594a 70%,#b8860b)}
      .cert{position:relative;border:3px double #b8860b;border-radius:20px;padding:22px 32px;text-align:center;
        background:radial-gradient(circle at 92% 8%,rgba(227,188,85,.38) 0 85px,transparent 86px),
        linear-gradient(160deg,#fffdf4,#fdf6e9 55%,#eef5ee)}
      .logos{display:flex;justify-content:flex-start;gap:16px}
      .logo{text-align:center;font-size:12px;font-weight:bold}
      .logo img{width:92px;height:92px;border-radius:50%;border:3px solid #b8860b;object-fit:cover;background:#fff}
      .orn{position:absolute;top:12px;left:18px;color:#b8860b;font-size:24px}
      h1{font-size:42px;color:#17594a;margin:10px 0 4px}
      .name{display:inline-block;min-width:60%;font-size:36px;font-weight:bold;color:#b8860b;padding:7px 28px;
        border-top:1px solid #e3bc55;border-bottom:3px solid #b8860b;
        background:linear-gradient(90deg,transparent,rgba(246,231,189,.9),transparent)}
      .reason{font-size:20px;line-height:1.9;margin:10px 28px}
      .signs{display:flex;gap:18px;margin-top:44px}.sign{flex:1;text-align:center}
      .who{height:34px;font-weight:bold}.role{border-top:2px solid #17594a;padding-top:7px;font-weight:bold;font-size:18px}
      .hint{font-size:12px;color:#5b6b62}</style></head><body>
    <div class="outer"><div class="cert"><div class="orn">۞ ❖ ۞</div>
      <div class="logos">
        <div class="logo"><img src="${location.origin}/12345.PNG"><div>مدرسة النور</div></div>
        <div class="logo"><img src="${location.origin}/26765.PNG"><div>جمعية تنمية المجتمع</div></div>
      </div>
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
    w.document.close();
  }
  function uploadDocument(e){
    const file=e.target.files?.[0];if(!file)return;
    if(file.size>3*1024*1024)return setMessage("الملف كبير، اختار أصغر من 3 ميجا");
    const reader=new FileReader();
    reader.onload=()=>{add("documents",{title:form.docTitle||file.name,
      kind:form.docKind||"أحكام",fileName:file.name,dataUrl:reader.result});
      setMessage("اترفع المستند ۞");};
    reader.readAsDataURL(file);
  }

  const input=(key,placeholder,type="text")=>(
    <input style={S.input} type={type} placeholder={placeholder}
      value={form[key]||""} onChange={e=>set(key,e.target.value)}/>);
  const passwordInput=(key,placeholder)=>(
    <div style={{position:"relative"}}>
      <input style={{...S.input,paddingLeft:48}} type={showPassword[key]?"text":"password"}
        placeholder={placeholder} value={form[key]||""} onChange={e=>set(key,e.target.value)}/>
      <button type="button" title={showPassword[key]?"اخفي كلمة المرور":"اظهر كلمة المرور"}
        onClick={()=>setShowPassword(v=>({...v,[key]:!v[key]}))}
        style={{position:"absolute",left:6,top:8,width:36,height:36,borderRadius:"50%",
          border:"1px solid #c9b98a",background:"#fdf6e9",fontSize:18,cursor:"pointer"}}>
        {showPassword[key]?"🙈":"👁️"}</button></div>);
  const select=(key,options)=>(
    <select style={S.input} value={form[key]||options[0]} onChange={e=>set(key,e.target.value)}>
      {options.map(o=><option key={o} value={o}>{o}</option>)}</select>);
  const groupSelect=(key="groupId",groups=db.groups)=>(
    <select style={S.input} value={form[key]||groups[0]?.id||""}
      onChange={e=>set(key,Number(e.target.value))}>
      {groups.map(g=><option key={g.id} value={g.id}>
        {g.name} ({g.days.map(d=>DAY_NAMES[d]).join(" و")}) {g.time||""}</option>)}</select>);
  const studentSelect=(key="targetStudent")=>(
    <select style={S.input} value={form[key]||visibleStudents[0]?.id||""}
      onChange={e=>set(key,Number(e.target.value))}>
      {visibleStudents.map(s=><option key={s.id} value={s.id}>
        {s.name} ({groupOf(s.groupId)?.name||""})</option>)}</select>);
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
      {db.documents.filter(d=>!group||(d.kind==="أحكام"&&group.hasAhkam!==false)||
        (d.kind==="تربوي"&&group.hasTarbawi!==false)).slice().reverse().map(d=>(
        <p key={d.id}><b>{d.kind}: {d.title}</b> ({d.date}){" "}
          <a href={d.dataUrl} download={d.fileName} target="_blank" rel="noreferrer">
            <button style={S.button}>فتح / تنزيل</button></a>
          {isAdmin&&<button style={S.danger} onClick={()=>remove("documents",d.id)}>حذف</button>}</p>))}
      {!db.documents.length&&<p>المدير لسه مرفعش مستندات</p>}</div>);

  if(!loaded)return<main style={S.page}>جاري التحميل... ۞</main>;

  const header=(<>
    <style>{`
      *{-webkit-tap-highlight-color:transparent}
      h1{font-size:20px} h2{font-size:18px} h3{font-size:16px} h4{font-size:15px}
      button{transition:transform .15s ease,filter .15s ease}
      button:hover{transform:translateY(-1px);filter:brightness(1.07)}
      input:focus,select:focus{outline:none;border-color:#b8860b!important;box-shadow:0 0 0 3px rgba(184,134,11,.22)}
      @keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
      main>div{animation:fadeUp .3s ease both}
      @keyframes logoSpin{0%{transform:perspective(500px) rotateY(0)}50%{transform:perspective(500px) rotateY(180deg) scale(1.05)}100%{transform:perspective(500px) rotateY(360deg)}}
      @keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
      @keyframes shine{0%{background-position:200% center}100%{background-position:-200% center}}
      .spinning-logo{animation:logoSpin 6s ease-in-out infinite}
      .spinning-logo-delay{animation:logoSpin 6s ease-in-out 1.5s infinite}
      .floaty{animation:floaty 3s ease-in-out infinite}
    `}</style>
    <div style={S.hero}>
      <div style={{display:"flex",justifyContent:"flex-start",gap:10}}>
        {[["/12345.PNG","مدرسة النور","spinning-logo"],["/26765.PNG","جمعية تنمية المجتمع","spinning-logo-delay"]]
          .map(([src,label,cls])=>(
          <div key={src} style={{textAlign:"center"}}>
            <img className={cls} src={src} alt={label} width="58" height="58"
              style={{borderRadius:"50% 50% 50% 8px",border:`2px solid ${C.gold}`,background:"#fff",objectFit:"cover"}}
              onError={e=>{e.currentTarget.style.display="none";}}/>
            <p style={{margin:2,fontSize:10}}>{label}</p></div>))}
      </div>
      <h1 style={{color:"#f6e7bd",margin:"4px 0"}}>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</h1>
      <p style={{margin:2,fontSize:13}}>بالتعاون مع جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم</p>
      <p style={{margin:2,fontSize:13}}>﴿خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ﴾</p>
      <p style={{margin:2,fontWeight:"bold"}}>◷ {todayText}</p>
    </div>
    {visibleAnnouncements.slice(0,3).map(a=>(
      <div key={a.id} style={{...S.card,background:"linear-gradient(135deg,#fdf6e9,#f6e7bd)",
        border:`2px solid ${C.gold}`,textAlign:"center"}}>
        <h3 style={{margin:"2px 0"}}>۩ {a.examType?`${a.examType}: `:"إعلان: "}{a.title}</h3>
        <p style={{margin:3}}>{a.body}</p>
        {a.examDate&&<p style={{fontWeight:"bold",margin:3}}>◷ الموعد: {a.examDate}</p>}
        <p style={{fontSize:12,color:"#5b6b62",margin:2}}>
          {a.target==="الكل"?"للمدرسة كلها":a.target==="المعلمين"?"للمعلمين":groupOf(a.groupId)?.name||""} | {a.date}</p>
      </div>))}
    <div style={{...S.card,textAlign:"center",background:C.cream,padding:9}}>۞ {quote}</div>
    <div style={{...S.card,textAlign:"center",padding:9}}>
      <p style={{margin:2}}>{todayGroups.length
        ?`حلقات النهارده: ${todayGroups.map(g=>`${g.name} ${g.time||""}`).join("، ")}`
        :"مفيش حلقات النهارده، راجع وردك في البيت"}</p>
      {db.groups.map(g=>(
        <span key={g.id} style={S.badge}>{g.name}: {g.days.map(d=>DAY_NAMES[d]).join(" و")} {g.time||""}
          {g.hasAhkam!==false?" | أحكام":""}{g.hasTarbawi!==false?" | تربوي":""}</span>))}
    </div>
    {message&&<div style={{...S.card,textAlign:"center",padding:9}}>{message}</div>}
  </>);
  const bottomNav=session&&(
    <nav style={S.bottomNav}>
      {[["home","⌂ الرئيسية"],["messages","✉ الرسائل"],["mushaf","۞ المصحف"],
        ["adhkar","❀ الأذكار"],["more","❖ المزيد"]].map(([key,label])=>(
        <button key={key} style={tab===key?S.navActive:S.navButton}
          onClick={()=>setTab(key)}>{label}</button>))}</nav>);
  const mushafTab=(
    <div style={S.card}><h2>۞ المصحف والتلاوات العطرة</h2>
      {select("reciter",Object.keys(RECITERS))}{select("listenSurah",SURAHS)}
      <audio controls style={{width:"100%"}}
        src={`${RECITERS[form.reciter||Object.keys(RECITERS)[0]]}${String(SURAHS.indexOf(form.listenSurah||SURAHS[0])+1).padStart(3,"0")}.mp3`}/>
      <p>اسمع وردد ورا الشيخ، وبعدين سمع لنفسك</p></div>);
  const adhkarTab=(
    <div style={S.card}><h2>❀ الأذكار</h2>
      {ADHKAR.map((dhikr,i)=>{const done=dhikrCounts[i]||0;return(
        <div key={i} style={{borderBottom:"1px solid #e5d9b8",padding:"8px 0"}}>
          <p style={{margin:"4px 0"}}>{dhikr.text}</p>
          <button style={done>=dhikr.count?S.goldButton:S.button}
            onClick={()=>setDhikrCounts(c=>({...c,[i]:Math.min(dhikr.count,done+1)}))}>
            {done>=dhikr.count?"تم بحمد الله ۞":`عد: ${done} / ${dhikr.count}`}</button>
        </div>);})}</div>);

  if(!session)return(<main style={S.page}>{header}
    <div style={S.card}><h2>۩ تسجيل الدخول</h2>
      {select("loginType",["طالب","معلم","مدير"])}
      {(form.loginType||"طالب")!=="مدير"&&input("loginName",
        (form.loginType||"طالب")==="معلم"?"اسم المعلم":"اسم الطالب")}
      {(form.loginType||"طالب")!=="مدير"&&input("loginPhone","رقم التليفون","tel")}
      {passwordInput("loginPassword","كلمة المرور")}
      <button style={S.button} onClick={login}>دخول ۞</button></div>
    <div style={S.card}><h2>✦ تسجيل طالب جديد</h2>
      <div style={S.grid2}><div>{input("name","اسم الطالب الثلاثي")}</div>
        <div>{input("phone","رقم ولي الأمر (واتساب)","tel")}</div>
        <div>{input("age","عمر الطالب","number")}</div>
        <div>{input("juz","حافظ كام جزء؟","number")}</div></div>
      {db.groups.length>0&&groupSelect("groupId")}
      {passwordInput("password","اعمل كلمة مرور")}
      <button style={S.goldButton} onClick={registerStudent}>إرسال طلب الانضمام</button></div>
  </main>);

  if(me){
    const myGroup=groupOf(me.groupId);
    const myMessages=db.messages.filter(m=>m.studentId===me.id||m.groupId===0||m.groupId===me.groupId);
    const lastHomework=db.homework.filter(h=>h.studentId===me.id).at(-1);
    const myGrades=db.evaluations.filter(e=>e.studentId===me.id);
    const lastGrade=myGrades.at(-1);
    const groupIds=approved.filter(s=>s.groupId===me.groupId).map(s=>s.id);
    const lastSessionDate=[
      ...db.attendance.filter(a=>a.groupId===me.groupId).map(a=>a.date),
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
        <div style={{borderRadius:"48px 48px 18px 18px",padding:16,marginBottom:10,color:"#fdf6e9",
          textAlign:"center",border:`2px solid ${C.gold}`,
          background:"radial-gradient(circle at 85% 15%,rgba(227,188,85,.45) 0 60px,transparent 61px),linear-gradient(150deg,#0f3d33,#1d6a55 60%,#0f3d33)"}}>
          <div className="floaty" style={{width:62,height:62,margin:"0 auto",borderRadius:"50% 50% 50% 11px",
            background:"linear-gradient(135deg,#e3bc55,#b8860b)",color:"#0f3d33",display:"flex",
            alignItems:"center",justifyContent:"center",fontSize:30,fontWeight:"bold",border:"3px solid #fdf6e9"}}>
            {me.name.trim()[0]}</div>
          <h2 style={{margin:"6px 0 2px"}}>أهلا ببطل القرآن {me.name}</h2>
          <p style={{color:"#f6e7bd",margin:2}}>{rankOf(me)} ۞ {myGroup?.name||""}</p>
          <p style={{margin:2}}>{nextDate
            ?`حلقتك الجاية: ${dateTextOf(nextDate)} ${myGroup?.time||""}`
            :"اسأل معلمك عن ميعاد حلقتك"}</p>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:6,marginTop:10}}>
            {[[`${me.juz}/30`,"أجزاء"],[myPoints,"نقطة"],[myPresent,"حضور"],
              [myRankPlace?`#${myRankPlace}`:"—","ترتيبك"]].map(([value,label])=>(
              <div key={label} style={{background:"rgba(253,246,233,.14)",
                border:"1px solid rgba(227,188,85,.6)",borderRadius:12,padding:7}}>
                <div style={{fontSize:18,fontWeight:"bold",color:"#f6e7bd"}}>{value}</div>
                <div style={{fontSize:11}}>{label}</div></div>))}
          </div>
          <p style={{fontWeight:"bold",margin:"8px 0 4px"}}>رحلتك للختمة: {Math.round(me.juz/30*100)}٪</p>
          <div style={{background:"rgba(253,246,233,.25)",borderRadius:999,height:16,overflow:"hidden",border:"1px solid #e3bc55"}}>
            <div style={{width:`${me.juz/30*100}%`,height:"100%",
              background:"linear-gradient(90deg,#b8860b,#f6e7bd,#b8860b)",
              backgroundSize:"200% auto",animation:"shine 3s linear infinite"}}/></div>
          <div>{badgesOf(me,db).map(b=><Medal key={b.label} badge={b}/>)}</div>
          {db.meetLink&&<a href={db.meetLink} target="_blank" rel="noreferrer">
            <button style={S.goldButton}>ادخل الحلقة الأونلاين</button></a>}
        </div>
        <div style={S.card}><h3>✦ مهمة النهارده ({doneCount}/{missions.length})</h3>
          {missions.map(([key,label])=>(
            <label key={key} style={{display:"block",padding:"8px 11px",marginBottom:6,cursor:"pointer",
              borderRadius:12,background:missionDone[key]?"#e6f0ea":"#fffaf0",
              border:`1px solid ${missionDone[key]?"#17594a":"#c9b98a"}`,
              textDecoration:missionDone[key]?"line-through":"none"}}>
              <input type="checkbox" checked={!!missionDone[key]}
                onChange={e=>setMissionDone(m=>({...m,[key]:e.target.checked}))}/>
              {" "}{missionDone[key]?"۞ ":""}{label}</label>))}
          <button style={S.button} onClick={()=>setTab("mushaf")}>اسمع من المصحف</button>
          <button style={S.goldButton} onClick={()=>setTab("adhkar")}>قول الأذكار</button></div>
        <div style={S.card}><h3>✧ درجاتي من 10 {lastGrade?`| ${lastGrade.date}`:""}</h3>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(105px,1fr))",gap:8}}>
            <GradeCard label="الحفظ" value={lastGrade?.memorization} color="#e6f0ea"/>
            <GradeCard label="المراجعة" value={lastGrade?.review} color="#fdf6e9"/>
            {myGroup?.hasTarbawi!==false&&<GradeCard label="التربوية" value={lastGrade?.behavior} color="#f6e8ec"/>}
            {myGroup?.hasAhkam!==false&&<GradeCard label="الأحكام" value={lastGrade?.ahkam} color="#e8eef2"/>}
          </div>
          {lastGrade?.notes&&<p><b>ملاحظة المعلم:</b> {lastGrade.notes}</p>}
          {myGrades.slice().reverse().map(e=>(
            <p key={e.id} style={{borderBottom:"1px solid #eee5cf",padding:"5px 0",margin:2,fontSize:13}}>
              {e.date} | حفظ {e.memorization}/10 | مراجعة {e.review}/10
              {myGroup?.hasTarbawi!==false?` | تربوية ${e.behavior}/10`:""}
              {myGroup?.hasAhkam!==false?` | أحكام ${e.ahkam??"—"}/10`:""} {e.notes}</p>))}
        </div>
        {documentsCard(myGroup)}
        <div style={S.card}><h3>◷ آخر حلقة {myGroup?`(${myGroup.name})`:""}</h3>
          {lastSessionDate?<>
            <p><b>اليوم والتاريخ:</b> {lastSessionDate} {myGroup?.time||""}</p>
            <p><b>حضورك:</b> {myLastAttendance
              ?myLastAttendance.status==="حاضر"?"كنت حاضر ۞"
                :`كنت ${myLastAttendance.status}، شوف زمايلك خدوا إيه تحت`:"مش متسجل حضورك"}</p>
            <p><b>زمايلك سمعوا:</b> {lastSurahs.length?lastSurahs.join("، "):"لسه مفيش تسميع"}</p>
            {lastGroupHomework.map(h=>(
              <p key={h.id}><b>حفظ جديد:</b> {h.memorization||"—"} |
                <b> مراجعة:</b> {h.review||"—"}{h.notes?` | ${h.notes}`:""}</p>))}
            {lastBoard.map(b=>(
              <div key={b.id}><p><b>درس السبورة: {b.title}</b></p><p>{b.body}</p>
                {b.link&&<a href={b.link} target="_blank" rel="noreferrer">افتح الشرح</a>}</div>))}
          </>:<p>لسه مفيش حلقة متسجلة</p>}</div>
        <div style={S.card}><h3>❦ وردي</h3>
          {lastHomework?<><p><b>الحفظ:</b> {lastHomework.memorization}</p>
            <p><b>المراجعة:</b> {lastHomework.review}</p><p>{lastHomework.notes}</p></>
            :<p>كمل من آخر مكان وقفت عنده، 5 آيات بإتقان</p>}</div>
        <div style={S.card}><h3>◉ تسجيلات المعلم</h3>
          {db.voiceNotes.filter(v=>v.studentId===me.id||v.groupId===0||v.groupId===me.groupId)
            .slice().reverse().map(v=>(
            <div key={v.id}><p><b>{v.kind}: {v.title}</b> ({v.date})</p>
              <audio controls style={{width:"100%"}} src={directAudioLink(v.link)}/></div>))}</div>
        <div style={S.card}><h3>؟ المسابقات</h3>
          {db.quiz.filter(q=>(q.groupId===0||q.groupId===me.groupId)&&
            !db.answers.some(a=>a.studentId===me.id&&a.questionId===q.id)).map(q=>(
            <div key={q.id}><p><b>{q.question}</b> ({q.points} نقطة)</p>
              {[q.option1,q.option2,q.option3].map(option=>(
                <button key={option} style={S.button} onClick={()=>{
                  const correct=option===q.answer;
                  add("answers",{studentId:me.id,questionId:q.id,correct,points:correct?q.points:0});
                  setMessage(correct?`إجابة صح، كسبت ${q.points} نقطة ۞`:`مش صح، الإجابة: ${q.answer}`);
                }}>{option}</button>))}</div>))}</div>
        <div style={S.card}><h3>۩ لوحة التكريم</h3>
          {[...approved].sort((a,b)=>b.juz-a.juz).slice(0,10).map((s,i)=>(
            <p key={s.id} style={{margin:3,...(s.id===me.id?{background:"#fdf6e9",borderRadius:10,padding:"3px 8px",fontWeight:"bold"}:{})}}>
              {["۞","❖","✦"][i]||`${i+1}.`} {s.name}: {s.juz} جزء {rankOf(s)}
              {s.id===me.id?" (ده انت)":""}</p>))}</div>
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
  const groupSessionDates=sessionGroup
    ?Array.from({length:21},(_,i)=>new Date(today.getFullYear(),today.getMonth(),today.getDate()-7+i))
      .filter(d=>sessionGroup.days.includes(d.getDay())):[];
  const certStudent=studentOf(Number(form.certStudent||visibleStudents[0]?.id||0));
  const certGroup=certStudent?groupOf(certStudent.groupId):null;

  return(<main style={S.page}>{header}
    {tab==="home"&&(
      <div style={{display:"flex",gap:10,alignItems:"flex-start",flexWrap:"wrap"}}>
        <aside style={{flex:"0 1 190px",minWidth:165,background:"linear-gradient(180deg,#0f3d33,#08251f)",
          borderRadius:18,padding:11,color:"#fdf6e9"}}>
          <div style={{display:"flex",gap:6,justifyContent:"center"}}>
            {[["/12345.PNG","spinning-logo"],["/26765.PNG","spinning-logo-delay"]].map(([src,cls])=>(
              <img key={src} className={cls} src={src} alt="" width="42" height="42"
                style={{borderRadius:"50%",border:`2px solid ${C.gold}`,background:"#fff",objectFit:"cover"}}
                onError={e=>{e.currentTarget.style.display="none";}}/>))}
          </div>
          <h3 style={{textAlign:"center",margin:"5px 0"}}>حلقات النور</h3>
          <p style={{textAlign:"center",fontSize:11,color:"#cfe0d6",margin:"2px 0 8px"}}>
            {isAdmin?"المدير: كل المجموعات":`أستاذ ${myTeacher?.name||""}: مجموعاتك بس`}</p>
          {menuTiles.map(([key,label])=>(
            <button key={key} style={menu===key?S.sideActive:S.sideItem}
              onClick={()=>setMenu(key)}>{label}</button>))}
          <button style={{...S.sideItem,color:"#f2b8b5"}}
            onClick={()=>setSession(null)}>تسجيل الخروج</button>
        </aside>

        <section style={{flex:"1 1 300px",minWidth:260}}>
          {menu==="dashboard"&&<>
            <h2 style={{margin:"2px 0"}}>لوحة التحكم</h2>
            <p style={{color:"#5b6b62",margin:"2px 0 8px",fontSize:13}}>{todayText} ۞ {isAdmin?"صلاحيات كاملة"
              :`مجموعاتك: ${visibleGroups.map(g=>g.name).join("، ")}`}</p>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))",gap:8,marginBottom:10}}>
              {[["☰",visibleStudents.length,"الطلاب",pending.length?`${pending.length} طلب جديد`:"لا طلبات","#e6f0ea"],
                ["✓",presentToday.length,"حاضرون اليوم","","#e2f0ee"],
                ["۞",recitedToday.length,"تسميعات اليوم",`الإجمالي ${db.recitations.length}`,"#fdf6e9"],
                ["!",absentToday.length,"غائبون اليوم","","#f9e8e8"]]
                .map(([icon,value,label,note,color])=>(
                <div key={label} style={{...S.card,marginBottom:0,textAlign:"center",padding:9}}>
                  <div style={{fontSize:18}}>{icon}</div>
                  <div style={{fontSize:24,fontWeight:"bold"}}>{value}</div>
                  <div style={{fontWeight:"bold",fontSize:13}}>{label}</div>
                  <div style={{fontSize:11,background:color,borderRadius:999,padding:"1px 7px"}}>{note}</div>
                </div>))}
            </div>
            <div style={S.card}><h3>۩ أفضل الطلاب</h3>
              {[...visibleStudents].sort((a,b)=>b.juz-a.juz).slice(0,6).map(s=>(
                <p key={s.id} style={{margin:4}}><b>{s.name}</b> | {groupOf(s.groupId)?.name||""} | {s.juz} جزء |
                  <span style={{color:C.gold}}> {"★".repeat(starsOf(s,db))}</span></p>))}</div>
            <div style={S.card}><h3>◷ المنتظم وغير المنتظم</h3>
              {visibleStudents.map(s=>{const reg=regularityOf(s,db);return(
                <div key={s.id} style={{borderBottom:"1px solid #eee5cf",padding:"7px 0"}}>
                  <p style={{margin:3}}><b>{s.name}</b> | {groupOf(s.groupId)?.name||""} |
                    حضر {reg.present} | غاب {reg.absent}{reg.rate!==null?` | ${reg.rate}٪`:""}{" "}
                    <span style={{background:reg.regular?"#e6f0ea":"#f9e8e8",borderRadius:999,
                      padding:"1px 8px",fontWeight:"bold",fontSize:12}}>
                      {reg.regular?"منتظم ۞":"غير منتظم"}</span></p>
                  {!reg.regular&&quickWhatsApp(s)}</div>);})}</div>
            <div style={S.card}><h3>! غائبون اليوم</h3>
              {absentToday.filter(a=>isAdmin||visibleStudents.some(s=>s.id===a.studentId)).map(a=>(
                <div key={a.id}><p style={{margin:3}}><b>{studentOf(a.studentId)?.name}</b></p>
                  {studentOf(a.studentId)&&quickWhatsApp(studentOf(a.studentId))}</div>))}
              {!absentToday.length&&<p>لا غياب مسجل اليوم ۞</p>}</div>
            {documentsCard(null)}
          </>}

          {menu==="session"&&(
            <div style={S.card}><h3>◉ الحضور والتسميع</h3>
              {groupSelect("sessionGroup",visibleGroups)}
              <div style={S.grid2}>
                <div>
                  <label style={{fontWeight:"bold",fontSize:13}}>تاريخ الحلقة</label>
                  <input style={S.input} type="date" value={sessionDateISO}
                    onChange={e=>set("sessionDate",e.target.value)}/>
                </div>
                <div style={{background:C.cream,border:"1px solid #c9b98a",borderRadius:13,
                  padding:"8px 11px",alignSelf:"center",textAlign:"center"}}>
                  <b>{sessionDateText}</b>
                  {sessionGroup&&<div style={{fontSize:12}}>
                    {sessionGroup.days.includes(sessionDate.getDay())
                      ?`يوم حلقة ${sessionGroup.name} ${sessionGroup.time||""}`
                      :`تنبيه: ${sessionGroup.name} أيامها ${sessionGroup.days.map(d=>DAY_NAMES[d]).join(" و")}`}
                  </div>}
                </div>
              </div>
              {groupSessionDates.length>0&&<div>
                <p style={{margin:"4px 0",fontWeight:"bold",fontSize:13}}>
                  أيام حلقة {sessionGroup.name} بالتواريخ:</p>
                {groupSessionDates.map(d=>(
                  <button key={isoOf(d)}
                    style={isoOf(d)===sessionDateISO?S.goldButton:S.button}
                    onClick={()=>set("sessionDate",isoOf(d))}>{dateTextOf(d)}</button>))}
              </div>}
              {sessionGroup&&<div style={{marginTop:6}}>
                <label style={{margin:6}}><input type="checkbox" checked={sessionGroup.hasAhkam!==false}
                  onChange={e=>update("groups",sessionGroup.id,{hasAhkam:e.target.checked})}/> عليها أحكام</label>
                <label style={{margin:6}}><input type="checkbox" checked={sessionGroup.hasTarbawi!==false}
                  onChange={e=>update("groups",sessionGroup.id,{hasTarbawi:e.target.checked})}/> عليها تربوي</label>
              </div>}
              {sessionStudents.map(s=>{
                const savedAttendance=db.attendance.filter(a=>a.studentId===s.id&&a.date===sessionDateText).at(-1);
                const savedGrade=db.evaluations.filter(e=>e.studentId===s.id&&e.date===sessionDateText).at(-1);
                return(
                <div key={s.id} style={{border:"1px solid #e3ddcf",borderRadius:15,padding:10,marginTop:10,background:"#fffdf7"}}>
                  <div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:6}}>
                    <b>{s.name}</b><span style={{fontSize:12}}>{rankOf(s)} | {s.juz} جزء</span>
                    {savedAttendance&&<span style={S.badge}>{savedAttendance.status}</span>}
                    {savedGrade&&<span style={S.badge}>
                      حفظ {savedGrade.memorization}/10 | مراجعة {savedGrade.review}/10</span>}
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:6,margin:"6px 0"}}>
                    {["حاضر","غائب","معتذر"].map(status=>(
                      <button key={status} style={{...(status==="حاضر"?S.button:status==="غائب"?S.danger:S.goldButton),margin:0}}
                        onClick={()=>{add("attendance",{studentId:s.id,groupId:sessionGroupId,status,date:sessionDateText});
                          setMessage(`${s.name}: ${status} | ${sessionDateText}`);}}>{status}</button>))}
                  </div>
                  <div style={S.grid2}>
                    <select style={S.input} value={form[`surah_${s.id}`]||SURAHS[0]}
                      onChange={e=>set(`surah_${s.id}`,e.target.value)}>
                      {SURAHS.map(surah=><option key={surah} value={surah}>{surah}</option>)}</select>
                    <select style={S.input} value={form[`grade_${s.id}`]||"ممتاز"}
                      onChange={e=>set(`grade_${s.id}`,e.target.value)}>
                      {["يحتاج إعادة","جيد","جيد جدا","ممتاز"].map(g=>
                        <option key={g} value={g}>{g}</option>)}</select>
                    <input style={S.input} placeholder="الحفظ /10" type="number" min="0" max="10"
                      value={form[`mem_${s.id}`]||""} onChange={e=>set(`mem_${s.id}`,e.target.value)}/>
                    <input style={S.input} placeholder="المراجعة /10" type="number" min="0" max="10"
                      value={form[`rev_${s.id}`]||""} onChange={e=>set(`rev_${s.id}`,e.target.value)}/>
                    {sessionGroup?.hasTarbawi!==false&&
                      <input style={S.input} placeholder="التربوية /10" type="number" min="0" max="10"
                        value={form[`beh_${s.id}`]||""} onChange={e=>set(`beh_${s.id}`,e.target.value)}/>}
                    {sessionGroup?.hasAhkam!==false&&
                      <input style={S.input} placeholder="الأحكام /10" type="number" min="0" max="10"
                        value={form[`ahk_${s.id}`]||""} onChange={e=>set(`ahk_${s.id}`,e.target.value)}/>}
                  </div>
                  <input style={S.input} placeholder="ملاحظة على الطالب"
                    value={form[`note_${s.id}`]||""} onChange={e=>set(`note_${s.id}`,e.target.value)}/>
                  <button style={S.button} onClick={()=>{
                    add("recitations",{studentId:s.id,groupId:sessionGroupId,date:sessionDateText,
                      surah:form[`surah_${s.id}`]||SURAHS[0],grade:form[`grade_${s.id}`]||"ممتاز",
                      notes:form[`note_${s.id}`]||""});
                    add("evaluations",{studentId:s.id,date:sessionDateText,
                      memorization:Math.min(10,Number(form[`mem_${s.id}`]||0)),
                      review:Math.min(10,Number(form[`rev_${s.id}`]||0)),
                      behavior:Math.min(10,Number(form[`beh_${s.id}`]||10)),
                      ahkam:Math.min(10,Number(form[`ahk_${s.id}`]||0)),
                      notes:form[`note_${s.id}`]||""});
                    setMessage(`اتسجل ${s.name} بتاريخ ${sessionDateText} ۞`);
                  }}>حفظ التسميع والدرجات</button>
                  {quickWhatsApp(s)}
                </div>);})}
            </div>)}

          {menu==="requests"&&(
            <div style={S.card}><h3>✉ طلبات الانضمام</h3>
              {(isAdmin?pending:pending.filter(s=>visibleGroups.some(g=>g.id===s.groupId))).map(s=>(
                <div key={s.id} style={{borderBottom:"1px solid #e5d9b8",padding:8}}>
                  <p style={{margin:3}}>{s.name} | {s.phone} | {s.age} سنة | حافظ {s.juz} جزء</p>
                  {groupSelect(`reqGroup_${s.id}`,visibleGroups)}
                  <button style={S.button} onClick={()=>update("students",s.id,
                    {status:"approved",groupId:Number(form[`reqGroup_${s.id}`]||s.groupId)})}>
                    قبول وربطه بالمجموعة</button>
                  <button style={S.danger} onClick={()=>update("students",s.id,{status:"rejected"})}>رفض</button>
                </div>))}
              {!pending.length&&<p>مفيش طلبات مستنية ۞</p>}</div>)}

          {menu==="students"&&(
            <div style={S.card}><h3>☰ {isAdmin?"إدارة الطلاب (كل المجموعات)":"طلاب مجموعتي بس"}</h3>
              <div style={S.grid2}>
                <div>{input("newName","اسم طالب جديد")}</div>
                <div>{input("newPhone","رقم ولي الأمر","tel")}</div>
                <div>{input("newAge","العمر","number")}</div>
                <div>{input("newJuz","الأجزاء","number")}</div>
              </div>
              {groupSelect("newGroupId",visibleGroups)}
              {passwordInput("newPassword","كلمة مرور الطالب")}
              <button style={S.button} onClick={addStudentByStaff}>✦ إضافة طالب</button><hr/>
              {input("searchStudent","ابحث بالاسم أو رقم التليفون")}
              {(isAdmin?db.students:visibleStudents)
                .filter(s=>!form.searchStudent||s.name.includes(form.searchStudent)||s.phone.includes(form.searchStudent))
                .map(s=>{const reg=regularityOf(s,db);return(
                <div key={s.id} style={{borderBottom:"1px solid #e5d9b8",padding:8}}>
                  <p style={{margin:3}}><b>{s.name}</b> | {s.phone} | {s.password} |
                    {groupOf(s.groupId)?.name||"بدون مجموعة"} | {s.juz} جزء |
                    {reg.regular?" منتظم":" غير منتظم"}</p>
                  {groupSelect(`move_${s.id}`,visibleGroups)}
                  <button style={S.button} onClick={()=>update("students",s.id,
                    {groupId:Number(form[`move_${s.id}`]||s.groupId),status:"approved"})}>نقل للمجموعة</button>
                  <button style={S.button} onClick={()=>update("students",s.id,{juz:Math.min(30,s.juz+1)})}>جزء حفظ</button>
                  {quickWhatsApp(s)}
                  <button style={S.danger} onClick={()=>{
                    if(confirm(`حذف ${s.name} نهائيا؟`))remove("students",s.id);}}>حذف الطالب</button>
                </div>);})}
            </div>)}

          {menu==="certificates"&&(
            <div style={S.card}><h3>۩ شهادات تكريم احترافية</h3>
              {studentSelect("certStudent")}
              {select("certType",["شهادة تكريم","شهادة تقدير","شهادة تفوق","شهادة إتمام جزء",
                "شهادة ختم القرآن","شهادة حسن سلوك","شهادة انتظام في الحضور"])}
              {input("certReason","سبب التكريم")}
              {certStudent&&<>
                <Certificate student={certStudent} group={certGroup}
                  teacherName={teacherOf(certGroup?.teacherId)?.name||""}
                  type={form.certType||"شهادة تكريم"}
                  reason={form.certReason||`لتميزه في حفظ القرآن الكريم، وقد أتم حفظ ${certStudent.juz} جزء، سائلين الله أن يجعله من أهل القرآن وخاصته`}/>
                <button style={S.goldButton} onClick={()=>printCertificate(certStudent)}>
                  طباعة / حفظ الشهادة PDF</button>
                <a href={whatsappLink(certStudent.phone,
                  `السلام عليكم، نبارك للطالب ${certStudent.name} حصوله على ${form.certType||"شهادة تكريم"} من مدرسة النور ۞`)}
                  target="_blank" rel="noreferrer">
                  <button style={S.button}>إخبار ولي الأمر واتساب</button></a>
              </>}
            </div>)}

          {menu==="homework"&&(
            <div style={S.card}><h3>❦ واجب حفظ ومراجعة</h3>
              {studentSelect()}
              <div style={S.grid2}><div>{input("hwMemorization","الحفظ الجديد")}</div>
                <div>{input("hwReview","المراجعة")}</div></div>
              {input("hwNotes","ملاحظة")}
              <button style={S.button} onClick={()=>add("homework",
                {studentId:targetId(),memorization:form.hwMemorization||"",
                 review:form.hwReview||"",notes:form.hwNotes||""})}>تنزيل الواجب</button></div>)}

          {menu==="voice"&&(
            <div style={S.card}><h3>◎ تسجيلات صوتية</h3>
              {input("voiceTitle","عنوان التسجيل")}
              {select("voiceKind",["قراءة الجديد","تصحيح أخطاء","مراجعة","موعظة قصيرة"])}
              {select("voiceTarget",["الكل",...visibleGroups.map(g=>g.name),...visibleStudents.map(s=>s.name)])}
              <VoiceRecorder onSave={dataUrl=>{
                const target=form.voiceTarget||"الكل";
                const student=visibleStudents.find(s=>s.name===target);
                const group=visibleGroups.find(g=>g.name===target);
                add("voiceNotes",{title:form.voiceTitle||"تسجيل المعلم",
                  kind:form.voiceKind||"قراءة الجديد",link:dataUrl,
                  studentId:student?student.id:0,groupId:group?group.id:0});
                setMessage("اتبعت تسجيلك الصوتي ۞");}}/>
              <hr/>{input("voiceLink","لينك تسجيل Google Drive")}
              <button style={S.button} onClick={()=>{
                const target=form.voiceTarget||"الكل";
                const student=visibleStudents.find(s=>s.name===target);
                const group=visibleGroups.find(g=>g.name===target);
                add("voiceNotes",{title:form.voiceTitle||"",kind:form.voiceKind||"قراءة الجديد",
                  link:form.voiceLink||"",studentId:student?student.id:0,groupId:group?group.id:0});
              }}>إرسال اللينك</button></div>)}

          {menu==="quiz"&&(
            <div style={S.card}><h3>؟ سؤال مسابقة</h3>
              {input("question","السؤال")}
              <div style={S.grid2}><div>{input("option1","الاختيار الأول")}</div>
                <div>{input("option2","الاختيار التاني")}</div>
                <div>{input("option3","الاختيار التالت")}</div>
                <div>{input("points","النقط","number")}</div></div>
              {input("answer","الإجابة الصح زي الاختيار بالظبط")}
              {select("quizTarget",["الكل",...visibleGroups.map(g=>g.name)])}
              <button style={S.button} onClick={()=>{
                const group=visibleGroups.find(g=>g.name===form.quizTarget);
                add("quiz",{question:form.question||"",option1:form.option1||"",
                  option2:form.option2||"",option3:form.option3||"",answer:form.answer||"",
                  points:Number(form.points||10),groupId:group?group.id:0});
              }}>نشر السؤال</button></div>)}

          {menu==="board"&&(
            <div style={S.card}><h3>✒ سبورة المعلم</h3>
              {input("boardTitle","عنوان الدرس")}{input("boardBody","الشرح")}
              {input("boardLink","لينك شرح أو تسجيل")}
              {select("boardTarget",["الكل",...visibleGroups.map(g=>g.name)])}
              <button style={S.button} onClick={()=>{
                const group=visibleGroups.find(g=>g.name===form.boardTarget);
                add("board",{title:form.boardTitle||"",body:form.boardBody||"",
                  link:form.boardLink||"",groupId:group?group.id:0});
              }}>نشر على السبورة</button></div>)}

          {menu==="messages"&&(
            <div style={S.card}><h3>✉ الرسائل</h3>
              {db.messages.slice().reverse().map(m=>(
                <p key={m.id} style={{margin:3}}>{m.date} | {m.sender==="student"?studentOf(m.studentId)?.name:"المعلم"}: {m.body}</p>))}
              {select("msgTarget",["الكل",...visibleGroups.map(g=>g.name),...visibleStudents.map(s=>s.name)])}
              {input("teacherMessage","رسالتك")}
              <button style={S.button} onClick={()=>{
                const target=form.msgTarget||"الكل";
                const student=visibleStudents.find(s=>s.name===target);
                const group=visibleGroups.find(g=>g.name===target);
                add("messages",{sender:"teacher",studentId:student?student.id:0,
                  groupId:group?group.id:0,body:form.teacherMessage||""});
              }}>إرسال</button></div>)}

          {isAdmin&&menu==="announcements"&&(
            <div style={S.card}><h3>۩ إعلانات وامتحانات: المدير بس</h3>
              {select("examType",["امتحان نصف العام","امتحان نهاية العام","امتحان دوري أول",
                "امتحان دوري ثاني","اختبار شهري","إعلان عام"])}
              {input("annTitle","عنوان الإعلان")}{input("annBody","التفاصيل")}
              {input("annDate","اليوم والميعاد")}
              {select("annTarget",["الكل","المعلمين",...db.groups.map(g=>g.name)])}
              <button style={S.goldButton} onClick={()=>{
                const target=form.annTarget||"الكل";
                const group=db.groups.find(g=>g.name===target);
                add("announcements",{examType:form.examType||"امتحان نصف العام",
                  title:form.annTitle||"",body:form.annBody||"",examDate:form.annDate||"",
                  target:group?"مجموعة":target,groupId:group?group.id:0});
                setMessage("اتنشر الإعلان ۩");
              }}>نشر الإعلان</button><hr/>
              {db.announcements.slice().reverse().map(a=>(
                <p key={a.id}><b>{a.examType}: {a.title}</b> | {a.examDate} |
                  {a.target==="مجموعة"?groupOf(a.groupId)?.name:a.target}
                  <button style={S.danger} onClick={()=>remove("announcements",a.id)}>حذف</button></p>))}
            </div>)}

          {isAdmin&&menu==="documents"&&(
            <div style={S.card}><h3>▣ رفع مستندات: المدير بس</h3>
              {select("docKind",["أحكام","تربوي"])}
              {input("docTitle","عنوان المستند")}
              <input style={S.input} type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,image/*"
                onChange={uploadDocument}/>
              <p style={{fontSize:13}}>PDF أو مستند أصغر من 3 ميجا</p>
              {documentsCard(null)}</div>)}

          {isAdmin&&menu==="manage"&&(
            <div style={S.card}><h3>⚙ المعلمين والمجموعات</h3>
              <h4>✦ إضافة معلم</h4>
              <div style={S.grid2}><div>{input("teacherName","اسم المعلم")}</div>
                <div>{input("teacherPhone","رقم التليفون","tel")}</div></div>
              {passwordInput("teacherPassword","كلمة مرور المعلم")}
              <button style={S.button} onClick={()=>{
                if(form.teacherName&&form.teacherPhone&&form.teacherPassword)
                  add("teachers",{name:normalizeName(form.teacherName),
                    phone:form.teacherPhone.trim(),password:form.teacherPassword});
              }}>إضافة المعلم</button>
              {db.teachers.map(t=>(
                <p key={t.id} style={{margin:4}}>۞ {t.name} | {t.phone} | {t.password} |
                  {db.groups.filter(g=>g.teacherId===t.id).map(g=>g.name).join("، ")||"لسه"}
                  <button style={S.danger} onClick={()=>{
                    if(confirm(`حذف المعلم ${t.name}؟`))remove("teachers",t.id);}}>حذف</button></p>))}
              <hr/><h4>✦ إضافة مجموعة</h4>
              <div style={S.grid2}><div>{input("groupName","اسم المجموعة")}</div>
                <div>{input("groupTime","ميعاد الحلقة")}</div></div>
              <select style={S.input} value={form.groupTeacher||db.teachers[0]?.id||""}
                onChange={e=>set("groupTeacher",Number(e.target.value))}>
                {db.teachers.map(t=><option key={t.id} value={t.id}>{t.name}</option>)}</select>
              <div>{DAY_NAMES.map((day,i)=>(
                <label key={day} style={{margin:5,display:"inline-block",fontSize:13}}>
                  <input type="checkbox" checked={(form.groupDays||[]).includes(i)}
                    onChange={e=>{const days=form.groupDays||[];
                      set("groupDays",e.target.checked?[...days,i]:days.filter(d=>d!==i));}}/>
                  {" "}{day}</label>))}</div>
              <label style={{margin:6}}><input type="checkbox" checked={form.groupAhkam!==false}
                onChange={e=>set("groupAhkam",e.target.checked)}/> عليها أحكام</label>
              <label style={{margin:6}}><input type="checkbox" checked={form.groupTarbawi!==false}
                onChange={e=>set("groupTarbawi",e.target.checked)}/> عليها تربوي</label><br/>
              <button style={S.goldButton} onClick={()=>{
                if(form.groupName)add("groups",{name:form.groupName,time:form.groupTime||"",
                  teacherId:Number(form.groupTeacher||db.teachers[0]?.id||0),
                  days:form.groupDays||[],hasAhkam:form.groupAhkam!==false,
                  hasTarbawi:form.groupTarbawi!==false});
              }}>إضافة المجموعة وربطها</button>
              {db.groups.map(g=>(
                <div key={g.id} style={{borderBottom:"1px solid #eee5cf",padding:"6px 0"}}>
                  <p style={{margin:3}}>۞ {g.name} | {g.days.map(d=>DAY_NAMES[d]).join(" و")} {g.time||""} |
                    {teacherOf(g.teacherId)?.name||"لسه"}</p>
                  <label style={{margin:6}}><input type="checkbox" checked={g.hasAhkam!==false}
                    onChange={e=>update("groups",g.id,{hasAhkam:e.target.checked})}/> أحكام</label>
                  <label style={{margin:6}}><input type="checkbox" checked={g.hasTarbawi!==false}
                    onChange={e=>update("groups",g.id,{hasTarbawi:e.target.checked})}/> تربوي</label>
                  <button style={S.danger} onClick={()=>{
                    if(confirm(`حذف مجموعة ${g.name}؟`))remove("groups",g.id);}}>حذف</button>
                </div>))}
            </div>)}

          {isAdmin&&menu==="meet"&&(
            <div style={S.card}><h3>▣ الحلقة الأونلاين</h3>
              {input("meetLink","لينك Google Meet")}
              <button style={S.button} onClick={()=>setDb(d=>({...d,meetLink:form.meetLink||""}))}>
                حفظ ونشر للطلاب</button>
              {db.meetLink&&<p style={{fontSize:13}}>اللينك الحالي: {db.meetLink}</p>}</div>)}
        </section>
      </div>)}
    {tab==="messages"&&(
      <div style={S.card}><h2>✉ الرسائل</h2>
        {isAdmin&&pending.length>0&&<p>عندك {pending.length} طلب انضمام</p>}
        {db.messages.slice().reverse().map(m=>(
          <p key={m.id} style={{margin:3}}>{m.date} | {m.sender==="student"?studentOf(m.studentId)?.name:"المعلم"}: {m.body}</p>))}</div>)}
    {tab==="mushaf"&&mushafTab}{tab==="adhkar"&&adhkarTab}
    {tab==="more"&&(
      <div style={S.card}><h2>❖ المزيد</h2>
        <p>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</p>
        {MOTIVATION.map(t=><p key={t}>{t}</p>)}
        <button style={S.danger} onClick={()=>setSession(null)}>تسجيل الخروج</button></div>)}
    {bottomNav}
  </main>);
}
