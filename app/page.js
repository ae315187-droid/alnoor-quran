"use client";

import { useEffect, useRef, useState } from "react";

// ============================================================
// مدرسة النور لتحفيظ القرآن الكريم بالجارحي
// جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم
// مدير: صلاحيات كاملة | معلم: مجموعاته بس | طالب: صفحته بس
// ============================================================

const ADMIN_PASSWORD = "1234"; // كلمة سر المدير
const DAY_NAMES = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
const MONTH_NAMES = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
const SURAHS = ["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];
const RECITERS = {
  "محمود خليل الحصري": "https://server13.mp3quran.net/husr/",
  "محمد صديق المنشاوي": "https://server10.mp3quran.net/minsh/",
  "عبد الباسط عبد الصمد (مرتل)": "https://server7.mp3quran.net/basit/",
  "عبد الباسط عبد الصمد (مجود)": "https://server13.mp3quran.net/basit_mjwd/",
  "مصطفى إسماعيل": "https://server8.mp3quran.net/mustafa/",
  "محمود علي البنا": "https://server8.mp3quran.net/banna/",
  "عبد الرحمن السديس": "https://server11.mp3quran.net/sds/",
  "أحمد بن علي العجمي": "https://server10.mp3quran.net/ajm/",
  "ماهر المعيقلي": "https://server12.mp3quran.net/maher/",
  "سعد الغامدي": "https://server7.mp3quran.net/s_gmd/",
  "ياسر الدوسري": "https://server11.mp3quran.net/yasser/",
  "أبو بكر الشاطري": "https://server11.mp3quran.net/shatri/",
  "علي الحذيفي": "https://server9.mp3quran.net/hthfi/",
  "محمد أيوب": "https://server8.mp3quran.net/ayyub/",
  "ناصر القطامي": "https://server6.mp3quran.net/qtm/",
  "خالد الجليل": "https://server10.mp3quran.net/jleel/",
  "أحمد النفيس": "https://server16.mp3quran.net/nufais/Rewayat-Hafs-A-n-Assem/",
  "مشاري راشد العفاسي": "https://server8.mp3quran.net/afs/",
  "هاني الرفاعي": "https://server8.mp3quran.net/hani/",
  "إدريس أبكر": "https://server6.mp3quran.net/abkr/",
};
const MOTIVATION = [
  "قال ﷺ: «خيركم من تعلم القرآن وعلمه» رواه البخاري ۞",
  "قال ﷺ: «الماهر بالقرآن مع السفرة الكرام البررة، والذي يقرأ القرآن ويتتعتع فيه وهو عليه شاق له أجران» متفق عليه ۞",
  "قال ﷺ: «اقرؤوا القرآن فإنه يأتي يوم القيامة شفيعا لأصحابه» رواه مسلم ۞",
  "قال ﷺ: «تعاهدوا هذا القرآن، فوالذي نفس محمد بيده لهو أشد تفلتا من الإبل في عقلها» متفق عليه ۞",
  "قال ﷺ: «لا حسد إلا في اثنتين: رجل آتاه الله القرآن فهو يقوم به آناء الليل وآناء النهار» متفق عليه ۞",
  "قال ﷺ: «إن الله يرفع بهذا الكتاب أقواما ويضع به آخرين» رواه مسلم ۞",
  "قال ﷺ: «اقرؤوا الزهراوين: البقرة وسورة آل عمران، فإنهما تأتيان يوم القيامة كأنهما غمامتان تحاجان عن صاحبهما» رواه مسلم ۞",
  "قال ﷺ: «من قرأ بالآيتين من آخر سورة البقرة في ليلة كفتاه» متفق عليه ۞",
  "قال ﷺ: «من حفظ عشر آيات من أول سورة الكهف عصم من الدجال» رواه مسلم ۞",
  "﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾ [المزمل: 4] ۞",
  "﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾ [طه: 114] ۞",
  "﴿إِنَّ هَٰذَا الْقُرْآنَ يَهْدِي لِلَّتِي هِيَ أَقْوَمُ﴾ [الإسراء: 9] ۞",
  "﴿كِتَابٌ أَنزَلْنَاهُ إِلَيْكَ مُبَارَكٌ لِّيَدَّبَّرُوا آيَاتِهِ﴾ [ص: 29] ۞",
  "﴿وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ﴾ [القمر: 17] ۞",
  "﴿أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾ [الرعد: 28] ۞",
];
const ADHKAR = [
  { text: "سبحان الله", count: 33 },
  { text: "الحمد لله", count: 33 },
  { text: "الله أكبر", count: 33 },
  { text: "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير", count: 10 },
  { text: "أستغفر الله العظيم وأتوب إليه", count: 100 },
  { text: "اللهم صل وسلم على نبينا محمد", count: 10 },
];
const EMPTY_DB = {
  teachers: [], groups: [], students: [], attendance: [], recitations: [],
  evaluations: [], homework: [], messages: [], board: [], quiz: [],
  answers: [], voiceNotes: [], meetLink: "",
};

const today = new Date();
const todayText = `${DAY_NAMES[today.getDay()]} ${today.getDate()} ${MONTH_NAMES[today.getMonth()]} ${today.getFullYear()}`;
const quote = MOTIVATION[today.getDate() % MOTIVATION.length];

function whatsappLink(phone, text) {
  let digits = String(phone || "").replace(/\D/g, "");
  if (digits.startsWith("0")) digits = "20" + digits.slice(1);
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
function directAudioLink(url) {
  const match = String(url).match(/\/d\/([\w-]+)/);
  return match ? `https://drive.google.com/uc?export=download&id=${match[1]}` : url;
}
function normalizeName(name) {
  return String(name || "").trim().replace(/\s+/g, " ");
}
function rankOf(student) {
  if (student.juz >= 30) return "۞ خاتم القرآن";
  if (student.juz >= 25) return "❖ حافظ متقن";
  if (student.juz >= 20) return "✦ نجم الحلقة";
  if (student.juz >= 15) return "✧ رفيق حفظ";
  if (student.juz >= 10) return "❀ طالب متميز";
  if (student.juz >= 5) return "❁ طالب مجتهد";
  if (student.juz >= 1) return "✿ بطل صاعد";
  return "❧ بطل صغير";
}
function badgesOf(student, db) {
  const badges = [];
  if (student.juz >= 1) badges.push({ icon: "❧", label: "أول جزء", color: "linear-gradient(135deg,#b7d7c5,#2f6f5e)" });
  if (student.juz >= 5) badges.push({ icon: "❁", label: "خمسة أجزاء", color: "linear-gradient(135deg,#7fb69e,#14532d)" });
  if (student.juz >= 10) badges.push({ icon: "✦", label: "عشرة أجزاء", color: "linear-gradient(135deg,#f2d492,#b8860b)" });
  if (student.juz >= 15) badges.push({ icon: "۞", label: "نصف القرآن", color: "linear-gradient(135deg,#e8b4a0,#9a3412)" });
  if (student.juz >= 20) badges.push({ icon: "❖", label: "عشرون جزءا", color: "linear-gradient(135deg,#a8c8d8,#155e75)" });
  if (student.juz >= 25) badges.push({ icon: "✧", label: "قرب الختمة", color: "linear-gradient(135deg,#cbb7dd,#581c87)" });
  if (student.juz >= 30) badges.push({ icon: "۩", label: "الختمة", color: "linear-gradient(135deg,#f6d365,#b45309)" });
  const points = db.answers.filter((a) => a.studentId === student.id).reduce((sum, a) => sum + a.points, 0);
  if (points >= 50) badges.push({ icon: "؟", label: "بطل المسابقات", color: "linear-gradient(135deg,#e7b7c8,#831843)" });
  const present = db.attendance.filter((a) => a.studentId === student.id && a.status === "حاضر").length;
  if (present >= 10) badges.push({ icon: "◷", label: "ملتزم بالحضور", color: "linear-gradient(135deg,#9fd8d2,#115e59)" });
  return badges;
}
function starsOf(student, db) {
  const evals = db.evaluations.filter((e) => e.studentId === student.id);
  if (!evals.length) return Math.min(5, Math.ceil(student.juz / 6));
  const avg = evals.reduce((sum, e) => sum + e.memorization, 0) / evals.length;
  return Math.max(1, Math.min(5, Math.round(avg / 20)));
}
function regularityOf(student, db) {
  const records = db.attendance.filter((a) => a.studentId === student.id);
  const present = records.filter((a) => a.status === "حاضر").length;
  const absent = records.filter((a) => a.status === "غائب").length;
  const rate = records.length ? Math.round((present / records.length) * 100) : null;
  return { present, absent, rate, regular: rate === null || rate >= 80 };
}

const C = { green: "#0f3d33", greenSoft: "#e6f0ea", gold: "#b8860b", cream: "#fdf6e9", card: "#ffffff", ink: "#22312c" };
const S = {
  page: { direction: "rtl", fontFamily: "Georgia, 'Traditional Arabic', serif", color: C.ink, minHeight: "100vh", padding: "16px 16px 110px", background: "linear-gradient(180deg,#f7f3ea,#eef3ee)" },
  hero: { position: "relative", background: "linear-gradient(160deg,#0f3d33,#17594a 65%,#0f3d33)", color: "#fdf6e9", padding: 22, borderRadius: "90px 90px 28px 28px", textAlign: "center", marginBottom: 14, border: `2px solid ${C.gold}`, outline: "1px solid rgba(184,134,11,.55)", outlineOffset: 5, boxShadow: "0 14px 30px rgba(15,61,51,.30)", overflow: "hidden" },
  card: { background: C.card, border: "1px solid #e3ddcf", borderRadius: 22, padding: 18, marginBottom: 14, boxShadow: "0 6px 18px rgba(15,61,51,.07)" },
  input: { width: "100%", padding: "12px 16px", margin: "6px 0 12px", borderRadius: "4px 18px 4px 18px", border: "1px solid #c9b98a", fontSize: 17, boxSizing: "border-box", background: "#fffaf0", fontFamily: "inherit" },
  button: { background: "linear-gradient(180deg,#17594a,#0f3d33)", color: "#f6e7bd", border: "1px solid #b8860b", borderRadius: "4px 20px 4px 20px", padding: "11px 22px", fontSize: 17, fontWeight: "bold", cursor: "pointer", margin: 4, boxShadow: "0 5px 0 #08251f, 0 9px 16px rgba(15,61,51,.25)", fontFamily: "inherit" },
  goldButton: { background: "linear-gradient(180deg,#e3bc55,#b8860b)", color: "#0f3d33", border: "1px solid #7c5a06", borderRadius: "20px 4px 20px 4px", padding: "11px 22px", fontSize: 17, fontWeight: "bold", cursor: "pointer", margin: 4, boxShadow: "0 5px 0 #7c5a06, 0 9px 16px rgba(184,134,11,.30)", fontFamily: "inherit" },
  danger: { background: "linear-gradient(180deg,#a63d40,#7f1d1d)", color: "#fdf6e9", border: "1px solid #5f1212", borderRadius: "4px 20px 4px 20px", padding: "11px 22px", fontSize: 17, fontWeight: "bold", cursor: "pointer", margin: 4, boxShadow: "0 5px 0 #450a0a, 0 9px 16px rgba(127,29,29,.25)", fontFamily: "inherit" },
  bottomNav: { position: "fixed", bottom: 0, right: 0, left: 0, background: "linear-gradient(180deg,#17594a,#0f3d33)", display: "flex", justifyContent: "space-around", padding: "8px 4px", zIndex: 10, borderTop: `3px solid ${C.gold}`, boxShadow: "0 -6px 18px rgba(15,61,51,.35)" },
  navButton: { background: "transparent", color: "#fdf6e9", border: 0, fontSize: 15, fontWeight: "bold", cursor: "pointer", padding: "6px 8px", borderRadius: "16px 16px 4px 4px", fontFamily: "inherit" },
  navActive: { background: "linear-gradient(180deg,#e3bc55,#b8860b)", color: "#0f3d33", border: 0, fontSize: 15, fontWeight: "bold", cursor: "pointer", padding: "6px 8px", borderRadius: "16px 16px 4px 4px", fontFamily: "inherit" },
  badge: { display: "inline-block", background: C.cream, border: "1px solid #c9b98a", borderRadius: "16px 16px 4px 4px", padding: "5px 13px", margin: 3, fontWeight: "bold" },
  sideItem: { display: "block", width: "100%", textAlign: "right", background: "transparent", color: "#e9f2ec", border: 0, borderRadius: 14, padding: "12px 14px", fontSize: 16, fontWeight: "bold", cursor: "pointer", marginBottom: 4, fontFamily: "inherit" },
  sideActive: { display: "block", width: "100%", textAlign: "right", background: "linear-gradient(180deg,#e3bc55,#b8860b)", color: "#0f3d33", border: 0, borderRadius: 14, padding: "12px 14px", fontSize: 16, fontWeight: "bold", cursor: "pointer", marginBottom: 4, fontFamily: "inherit" },
};

function Medal({ badge }) {
  return (
    <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", margin: 6, width: 76 }}>
      <span style={{ width: 56, height: 56, borderRadius: "50% 50% 50% 8px", background: badge.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 27, color: "#fff", border: "2px solid #b8860b", boxShadow: "0 5px 14px rgba(0,0,0,.22)", transform: "rotate(-45deg)" }}>
        <span style={{ transform: "rotate(45deg)" }}>{badge.icon}</span>
      </span>
      <span style={{ fontSize: 13, fontWeight: "bold", marginTop: 8, textAlign: "center" }}>{badge.label}</span>
    </span>
  );
}
function GradeCard({ label, value, color }) {
  return (
    <div style={{ textAlign: "center", borderRadius: 20, padding: 14, background: color, border: "1px solid #e3ddcf" }}>
      <div style={{ fontSize: 32, fontWeight: "bold" }}>{value ?? "—"}</div>
      <div style={{ fontWeight: "bold" }}>{label}</div>
      <div style={{ fontSize: 13, color: "#5b6b62" }}>من 100</div>
    </div>
  );
}
function VoiceRecorder({ onSave }) {
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState("");
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);
  async function start() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        const reader = new FileReader();
        reader.onload = () => setAudioUrl(reader.result);
        reader.readAsDataURL(blob);
        stream.getTracks().forEach((t) => t.stop());
      };
      recorderRef.current = recorder;
      recorder.start();
      setRecording(true);
    } catch { alert("اسمح للمنصة تستخدم الميكروفون عشان تسجل"); }
  }
  function stop() { recorderRef.current?.stop(); setRecording(false); }
  async function shareWhatsApp() {
    const blob = await (await fetch(audioUrl)).blob();
    const file = new File([blob], "تسجيل-المعلم.webm", { type: "audio/webm" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: "تسجيل المعلم" });
    } else alert("المشاركة المباشرة مش متاحة على الجهاز ده، احفظ التسجيل في المنصة والطالب هيسمعه من صفحته");
  }
  return (
    <div style={{ border: "1px dashed #b8860b", borderRadius: "28px 28px 14px 14px", padding: 14, marginTop: 10, textAlign: "center", background: "#fffaf0" }}>
      <p style={{ fontWeight: "bold" }}>◉ سجل بصوتك دلوقتي</p>
      {!recording
        ? <button style={S.danger} onClick={start}>◉ ابدأ التسجيل</button>
        : <button style={S.button} onClick={stop}>■ وقف التسجيل</button>}
      {audioUrl && (<>
        <audio controls src={audioUrl} style={{ width: "100%", marginTop: 10 }} />
        <button style={S.button} onClick={() => onSave(audioUrl)}>حفظ وإرسال للطالب</button>
        <button style={S.goldButton} onClick={shareWhatsApp}>مشاركة واتساب</button>
      </>)}
    </div>
  );
}

export default function Home() {
  const [db, setDb] = useState(EMPTY_DB);
  const [loaded, setLoaded] = useState(false);
  const [session, setSession] = useState(null);
  const [tab, setTab] = useState("home");
  const [menu, setMenu] = useState("dashboard");
  const [form, setForm] = useState({});
  const [message, setMessage] = useState("");
  const [dhikrCounts, setDhikrCounts] = useState({});
  const [missionDone, setMissionDone] = useState({});
  const [showPassword, setShowPassword] = useState({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem("alnoor_db");
      if (saved) setDb({ ...EMPTY_DB, ...JSON.parse(saved) });
      const savedSession = localStorage.getItem("alnoor_session");
      if (savedSession) setSession(JSON.parse(savedSession));
      const savedMission = localStorage.getItem(`alnoor_mission_${todayText}`);
      if (savedMission) setMissionDone(JSON.parse(savedMission));
    } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) localStorage.setItem("alnoor_db", JSON.stringify(db)); }, [db, loaded]);
  useEffect(() => {
    if (loaded) {
      if (session) localStorage.setItem("alnoor_session", JSON.stringify(session));
      else localStorage.removeItem("alnoor_session");
    }
  }, [session, loaded]);
  useEffect(() => {
    if (loaded) localStorage.setItem(`alnoor_mission_${todayText}`, JSON.stringify(missionDone));
  }, [missionDone, loaded]);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const nextId = (list) => (list.length ? Math.max(...list.map((x) => x.id)) + 1 : 1);
  const add = (table, row) => setDb((d) => ({ ...d, [table]: [...d[table], { id: nextId(d[table]), date: todayText, ...row }] }));
  const update = (table, id, changes) => setDb((d) => ({ ...d, [table]: d[table].map((x) => (x.id === id ? { ...x, ...changes } : x)) }));
  const remove = (table, id) => setDb((d) => ({ ...d, [table]: d[table].filter((x) => x.id !== id) }));

  const approved = db.students.filter((s) => s.status === "approved");
  const pending = db.students.filter((s) => s.status === "pending");
  const groupOf = (id) => db.groups.find((g) => g.id === id);
  const teacherOf = (id) => db.teachers.find((t) => t.id === id);
  const studentOf = (id) => db.students.find((s) => s.id === id);
  const me = session?.type === "student" ? studentOf(session.id) : null;
  const myTeacher = session?.type === "teacher" ? teacherOf(session.id) : null;
  const isAdmin = session?.type === "admin";
  const visibleGroups = isAdmin ? db.groups : db.groups.filter((g) => g.teacherId === session?.id);
  const visibleStudents = isAdmin ? approved : approved.filter((s) => visibleGroups.some((g) => g.id === s.groupId));
  const todayGroups = db.groups.filter((g) => g.days.includes(today.getDay()));
  const presentToday = db.attendance.filter((a) => a.date === todayText && a.status === "حاضر");
  const absentToday = db.attendance.filter((a) => a.date === todayText && a.status === "غائب");
  const recitedToday = db.recitations.filter((r) => r.date === todayText);

  function duplicateStudent(name, phone) {
    return db.students.some((s) =>
      normalizeName(s.name) === normalizeName(name) && s.phone === String(phone || "").trim()
    );
  }
  function registerStudent() {
    if (!form.name || !form.phone || !form.password || form.password.length < 4)
      return setMessage("اكتب الاسم ورقم التليفون وكلمة سر 4 حروف على الأقل");
    if (duplicateStudent(form.name, form.phone))
      return setMessage("الطالب ده مسجل قبل كده بنفس الاسم ورقم التليفون، مينفعش يسجل مرتين");
    if (db.students.some((s) => s.phone === form.phone.trim()))
      return setMessage("رقم التليفون ده مسجل قبل كده");
    add("students", { name: normalizeName(form.name), phone: form.phone.trim(), age: Number(form.age || 12), juz: Number(form.juz || 0), password: form.password, groupId: Number(form.groupId || db.groups[0]?.id || 0), status: "pending" });
    setMessage("وصل طلبك للمشرف، استنى موافقته");
  }
  function addStudentByStaff() {
    if (!form.newName || !form.newPhone || !form.newPassword)
      return setMessage("اكتب اسم الطالب ورقم التليفون وكلمة المرور");
    if (duplicateStudent(form.newName, form.newPhone))
      return setMessage("الطالب ده موجود قبل كده بنفس الاسم ورقم التليفون، مينفعش يتسجل مرتين");
    if (db.students.some((s) => s.phone === form.newPhone.trim()))
      return setMessage("رقم التليفون ده مسجل قبل كده");
    add("students", { name: normalizeName(form.newName), phone: form.newPhone.trim(), age: Number(form.newAge || 12), juz: Number(form.newJuz || 0), groupId: Number(form.newGroupId || visibleGroups[0]?.id || 0), password: form.newPassword, status: "approved" });
    setMessage(`اتضاف الطالب ${normalizeName(form.newName)} ۞`);
  }
  function login() {
    const type = form.loginType || "طالب";
    const loginName = normalizeName(form.loginName);
    if (type === "مدير") {
      if (form.loginPassword !== ADMIN_PASSWORD) return setMessage("كلمة سر المدير غلط");
      setSession({ type: "admin", id: 0 });
    } else if (type === "معلم") {
      if (!loginName) return setMessage("اكتب اسمك يا أستاذنا");
      const found = db.teachers.find((t) => normalizeName(t.name) === loginName && t.phone === form.loginPhone && t.password === form.loginPassword);
      if (!found) return setMessage("الاسم أو رقم التليفون أو كلمة المرور غلط، اكتب اسمك زي ما المدير سجله بالظبط");
      setSession({ type: "teacher", id: found.id });
    } else {
      if (!loginName) return setMessage("اكتب اسمك يا بطل");
      const found = db.students.find((s) => normalizeName(s.name) === loginName && s.phone === form.loginPhone && s.password === form.loginPassword);
      if (!found) return setMessage("الاسم أو رقم التليفون أو كلمة المرور غلط، اكتب اسمك زي ما سجلته بالظبط");
      if (found.status === "pending") return setMessage("طلبك لسه عند المشرف");
      if (found.status === "rejected") return setMessage("المشرف موافقش على الطلب");
      setSession({ type: "student", id: found.id });
    }
    setTab("home"); setMenu("dashboard"); setMessage("");
  }

  const input = (key, placeholder, type = "text") => (
    <input style={S.input} type={type} placeholder={placeholder} value={form[key] || ""} onChange={(e) => set(key, e.target.value)} />
  );
  const passwordInput = (key, placeholder) => (
    <div style={{ position: "relative" }}>
      <input style={{ ...S.input, paddingLeft: 52 }} type={showPassword[key] ? "text" : "password"}
        placeholder={placeholder} value={form[key] || ""} onChange={(e) => set(key, e.target.value)} />
      <button type="button" aria-label={showPassword[key] ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
        onClick={() => setShowPassword((v) => ({ ...v, [key]: !v[key] }))}
        style={{ position: "absolute", left: 10, top: 16, background: "transparent", border: 0, fontSize: 22, cursor: "pointer", padding: 4 }}>
        {showPassword[key] ? "🙈" : "👁️"}
      </button>
    </div>
  );
  const select = (key, options) => (
    <select style={S.input} value={form[key] || options[0]} onChange={(e) => set(key, e.target.value)}>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
  const groupSelect = (key = "groupId", groups = db.groups) => (
    <select style={S.input} value={form[key] || groups[0]?.id || ""} onChange={(e) => set(key, Number(e.target.value))}>
      {groups.map((g) => <option key={g.id} value={g.id}>{g.name} ({g.days.map((d) => DAY_NAMES[d]).join(" و")}) {g.time || ""}</option>)}
    </select>
  );
  const studentSelect = (key = "targetStudent") => (
    <select style={S.input} value={form[key] || visibleStudents[0]?.id || ""} onChange={(e) => set(key, Number(e.target.value))}>
      {visibleStudents.map((s) => <option key={s.id} value={s.id}>{s.name} ({groupOf(s.groupId)?.name || ""})</option>)}
    </select>
  );
  const targetId = () => Number(form.targetStudent || visibleStudents[0]?.id || 0);
  const quickWhatsApp = (student) => (
    <div>
      {[
        ["مقصر في الحفظ", `السلام عليكم، نلفت نظر حضرتك إن الطالب ${student.name} مقصر في الحفظ الفترة دي في مدرسة النور، نرجو متابعته في البيت وجزاكم الله خيرا`],
        ["مقصر في المراجعة", `السلام عليكم، الطالب ${student.name} مقصر في المراجعة في مدرسة النور، نرجو مساعدته يراجع ورده يوميا وجزاكم الله خيرا`],
        ["كثير الغياب", `السلام عليكم، الطالب ${student.name} غيابه كتر عن حلقات مدرسة النور، نرجو الاطمئنان عليه والالتزام بالحضور وجزاكم الله خيرا`],
        ["مقصر في الأحكام", `السلام عليكم، الطالب ${student.name} محتاج يركز أكتر في أحكام التجويد في مدرسة النور، نرجو متابعته وجزاكم الله خيرا`],
      ].map(([label, text]) => (
        <a key={label} href={whatsappLink(student.phone, text)} target="_blank" rel="noreferrer">
          <button style={S.goldButton}>واتساب: {label}</button>
        </a>
      ))}
    </div>
  );

  if (!loaded) return <main style={S.page}>جاري التحميل... ۞</main>;

  const header = (
    <>
      <style>{`
        * { -webkit-tap-highlight-color: transparent; }
        html { scroll-behavior: smooth; }
        button { transition: transform .15s ease, filter .15s ease; }
        button:hover { transform: translateY(-2px); filter: brightness(1.07); }
        button:active { transform: translateY(3px); }
        input, select { transition: border-color .15s ease, box-shadow .15s ease; }
        input:focus, select:focus { outline: none; border-color: #b8860b !important; box-shadow: 0 0 0 3px rgba(184,134,11,.22); }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        main > div { animation: fadeUp .35s ease both; }
        @keyframes logoSpin { 0% { transform: perspective(500px) rotateY(0deg); } 50% { transform: perspective(500px) rotateY(180deg) scale(1.06); } 100% { transform: perspective(500px) rotateY(360deg); } }
        @keyframes logoGlow { 0%,100% { box-shadow: 0 0 0 3px rgba(184,134,11,.9), 0 6px 18px rgba(0,0,0,.35); } 50% { box-shadow: 0 0 22px 6px rgba(227,188,85,.85), 0 6px 18px rgba(0,0,0,.35); } }
        @keyframes floaty { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }
        @keyframes shine { 0% { background-position: 200% center; } 100% { background-position: -200% center; } }
        .spinning-logo { animation: logoSpin 6s ease-in-out infinite, logoGlow 3s ease-in-out infinite; }
        .spinning-logo-delay { animation: logoSpin 6s ease-in-out 1.5s infinite, logoGlow 3s ease-in-out 1.5s infinite; }
        .floaty { animation: floaty 3s ease-in-out infinite; }
      `}</style>
      <div style={S.hero}>
        <div style={{ display: "flex", justifyContent: "flex-start", gap: 12, marginBottom: 6 }}>
          <div style={{ textAlign: "center" }}>
            <img className="spinning-logo" src="/12345.PNG" alt="شعار مدرسة النور" width="82" height="82"
              style={{ borderRadius: "50% 50% 50% 10px", border: `3px solid ${C.gold}`, background: "#fff", objectFit: "cover" }}
              onError={(e) => { e.currentTarget.style.display = "none"; }} />
            <p style={{ margin: 3, fontSize: 12 }}>مدرسة النور</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <img className="spinning-logo-delay" src="/26765.PNG" alt="شعار جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم" width="82" height="82"
              style={{ borderRadius: "50% 50% 50% 10px", border: `3px solid ${C.gold}`, background: "#fff", objectFit: "cover" }}
              onError={(e) => { e.currentTarget.style.display = "none"; }} />
            <p style={{ margin: 3, fontSize: 12 }}>جمعية تنمية المجتمع</p>
          </div>
        </div>
        <p style={{ margin: 0, color: "#e3bc55", letterSpacing: 4 }}>۞ ❖ ۞</p>
        <h1 style={{ color: "#f6e7bd", margin: "4px 0", fontSize: 26 }}>مدرسة النور لتحفيظ القرآن الكريم بالجارحي</h1>
        <p style={{ margin: 4 }}>بالتعاون مع جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم</p>
        <p style={{ margin: 4 }}>﴿خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ﴾</p>
        <p style={{ margin: 4, fontSize: 19, fontWeight: "bold" }}>◷ {todayText}</p>
      </div>
      <div style={{ ...S.card, textAlign: "center", fontSize: 19, background: C.cream }}>۞ {quote}</div>
      <div style={{ ...S.card, textAlign: "center" }}>
        {DAY_NAMES.map((day, i) => (
          <span key={day} style={{ ...S.badge, background: i === today.getDay() ? C.gold : C.cream, color: i === today.getDay() ? "#fff" : C.ink }}>{day}</span>
        ))}
        <p style={{ margin: "8px 0 0", fontSize: 18 }}>
          {todayGroups.length ? `حلقات النهارده: ${todayGroups.map((g) => `${g.name} ${g.time || ""}`).join("، ")}` : "مفيش حلقات النهارده، راجع وردك في البيت"}
        </p>
        <h4>◷ تقويم {MONTH_NAMES[today.getMonth()]} {today.getFullYear()}</h4>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 4 }}>
          {DAY_NAMES.map((d) => <b key={d} style={{ fontSize: 12 }}>{d}</b>)}
          {Array.from({ length: new Date(today.getFullYear(), today.getMonth(), 1).getDay() }).map((_, i) => <span key={`e${i}`} />)}
          {Array.from({ length: new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate() }, (_, i) => i + 1).map((day) => {
            const weekday = new Date(today.getFullYear(), today.getMonth(), day).getDay();
            const hasGroup = db.groups.some((g) => g.days.includes(weekday));
            return (
              <span key={day} style={{ padding: 6, borderRadius: "14px 14px 4px 4px", fontWeight: "bold", background: day === today.getDate() ? C.gold : hasGroup ? C.greenSoft : "#fff", color: day === today.getDate() ? "#fff" : C.ink, border: "1px solid #d9c48f" }}>
                {day}{hasGroup ? " ۞" : ""}
              </span>
            );
          })}
        </div>
        <p>الدهبي هو النهارده {today.getDate()} {MONTH_NAMES[today.getMonth()]}، واللي جنبه ۞ يوم حلقة</p>
        {db.groups.map((g) => (
          <p key={g.id} style={{ margin: 4 }}>۞ <b>{g.name}</b>: {g.days.map((d) => DAY_NAMES[d]).join(" و")} {g.time || ""}</p>
        ))}
      </div>
      {message && <div style={{ ...S.card, textAlign: "center" }}>{message}</div>}
    </>
  );

  const bottomNav = session && (
    <nav style={S.bottomNav}>
      {[["home", "⌂ الرئيسية"], ["messages", "✉ الرسائل"], ["mushaf", "۞ المصحف"], ["adhkar", "❀ الأذكار"], ["more", "❖ المزيد"]].map(([key, label]) => (
        <button key={key} style={tab === key ? S.navActive : S.navButton} onClick={() => setTab(key)}>{label}</button>
      ))}
    </nav>
  );

  const mushafTab = (
    <div style={S.card}>
      <h2>۞ المصحف والتلاوات العطرة</h2>
      {select("reciter", Object.keys(RECITERS))}
      {select("listenSurah", SURAHS)}
      <audio controls style={{ width: "100%" }}
        src={`${RECITERS[form.reciter || Object.keys(RECITERS)[0]]}${String(SURAHS.indexOf(form.listenSurah || SURAHS[0]) + 1).padStart(3, "0")}.mp3`} />
      <p>اسمع وردد ورا الشيخ، وبعدين سمع لنفسك</p>
    </div>
  );

  const adhkarTab = (
    <div style={S.card}>
      <h2>❀ الأذكار</h2>
      {ADHKAR.map((dhikr, i) => {
        const done = dhikrCounts[i] || 0;
        return (
          <div key={i} style={{ borderBottom: "1px solid #e5d9b8", padding: "10px 0" }}>
            <p style={{ fontSize: 19 }}>{dhikr.text}</p>
            <button style={done >= dhikr.count ? S.goldButton : S.button}
              onClick={() => setDhikrCounts((c) => ({ ...c, [i]: Math.min(dhikr.count, done + 1) }))}>
              {done >= dhikr.count ? "تم بحمد الله ۞" : `عد: ${done} / ${dhikr.count}`}
            </button>
          </div>
        );
      })}
    </div>
  );

  if (!session) {
    return (
      <main style={S.page}>
        {header}
        <div style={S.card}>
          <h2>۩ تسجيل الدخول</h2>
          {select("loginType", ["طالب", "معلم", "مدير"])}
          <p style={{ margin: 0 }}>
            {(form.loginType || "طالب") === "مدير" ? "دخول المدير" : (form.loginType || "طالب") === "معلم" ? "دخول المعلم: اكتب اسمك ورقم تليفونك وكلمة المرور" : "دخول الطالب: اكتب اسمك ورقم تليفونك وكلمة المرور"}
          </p>
          {(form.loginType || "طالب") !== "مدير" && input("loginName", (form.loginType || "طالب") === "معلم" ? "اسم المعلم" : "اسم الطالب")}
          {(form.loginType || "طالب") !== "مدير" && input("loginPhone", "رقم التليفون", "tel")}
          {passwordInput("loginPassword", "كلمة المرور")}
          <button style={S.button} onClick={login}>دخول ۞</button>
        </div>
        <div style={S.card}>
          <h2>✦ تسجيل طالب جديد</h2>
          {input("name", "اسم الطالب الثلاثي")}
          {input("phone", "رقم تليفون ولي الأمر (واتساب)", "tel")}
          {input("age", "عمر الطالب", "number")}
          {input("juz", "حافظ كام جزء؟", "number")}
          {db.groups.length > 0 && groupSelect("groupId")}
          {passwordInput("password", "اعمل كلمة مرور")}
          <button style={S.goldButton} onClick={registerStudent}>إرسال طلب الانضمام</button>
        </div>
      </main>
    );
  }

  if (me) {
    const myGroup = groupOf(me.groupId);
    const myMessages = db.messages.filter((m) => m.studentId === me.id || m.groupId === 0 || m.groupId === me.groupId);
    const lastHomework = db.homework.filter((h) => h.studentId === me.id).at(-1);
    const myGrades = db.evaluations.filter((e) => e.studentId === me.id);
    const lastGrade = myGrades.at(-1);
    const groupStudentIds = approved.filter((s) => s.groupId === me.groupId).map((s) => s.id);
    const sessionDates = [
      ...db.attendance.filter((a) => a.groupId === me.groupId).map((a) => a.date),
      ...db.recitations.filter((r) => r.groupId === me.groupId).map((r) => r.date),
      ...db.board.filter((b) => b.groupId === me.groupId || b.groupId === 0).map((b) => b.date),
      ...db.homework.filter((h) => groupStudentIds.includes(h.studentId)).map((h) => h.date),
    ];
    const lastSessionDate = sessionDates.at(-1);
    const myLastAttendance = db.attendance.filter((a) => a.studentId === me.id && a.date === lastSessionDate).at(-1);
    const lastSurahs = [...new Set(db.recitations.filter((r) => r.groupId === me.groupId && r.date === lastSessionDate).map((r) => r.surah))];
    const lastBoard = db.board.filter((b) => (b.groupId === me.groupId || b.groupId === 0) && b.date === lastSessionDate);
    const lastGroupHomework = db.homework.filter((h) => groupStudentIds.includes(h.studentId) && h.date === lastSessionDate);
    const myPoints = db.answers.filter((a) => a.studentId === me.id).reduce((sum, a) => sum + a.points, 0);
    const myPresent = db.attendance.filter((a) => a.studentId === me.id && a.status === "حاضر").length;
    const myRankPlace = [...approved].sort((a, b) => b.juz - a.juz).findIndex((s) => s.id === me.id) + 1;
    const nextSessionIn = myGroup?.days.length ? Math.min(...myGroup.days.map((d) => (d - today.getDay() + 7) % 7)) : null;
    const nextSessionDay = nextSessionIn === null ? null : DAY_NAMES[(today.getDay() + nextSessionIn) % 7];
    const missions = [
      ["listen", "اسمع وردك من المصحف وردد ورا الشيخ"],
      ["memorize", lastHomework ? `احفظ: ${lastHomework.memorization}` : "احفظ 5 آيات جديدة بإتقان"],
      ["review", lastHomework ? `راجع: ${lastHomework.review}` : "راجع آخر سورة سمعتها"],
      ["adhkar", "قول أذكارك من صفحة الأذكار"],
      ["quiz", "حل سؤال المسابقة لو موجود"],
    ];
    const doneCount = missions.filter(([key]) => missionDone[key]).length;
    return (
      <main style={S.page}>
        {header}
        {tab === "home" && (<>
          <div style={{ borderRadius: "70px 70px 28px 28px", padding: 24, marginBottom: 14, color: "#fdf6e9", textAlign: "center", background: "radial-gradient(circle at 85% 15%, rgba(227,188,85,.45) 0 70px, transparent 71px), radial-gradient(circle at 10% 90%, rgba(227,188,85,.30) 0 80px, transparent 81px), linear-gradient(150deg,#0f3d33,#1d6a55 60%,#0f3d33)", border: `2px solid ${C.gold}`, boxShadow: "0 14px 30px rgba(15,61,51,.30)" }}>
            <div className="floaty" style={{ width: 84, height: 84, margin: "0 auto", borderRadius: "50% 50% 50% 14px", background: "linear-gradient(135deg,#e3bc55,#b8860b)", color: "#0f3d33", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 42, fontWeight: "bold", border: "3px solid #fdf6e9" }}>{me.name.trim()[0]}</div>
            <h2 style={{ margin: "10px 0 2px", fontSize: 28 }}>أهلا ببطل القرآن {me.name}</h2>
            <p style={{ margin: 4, color: "#f6e7bd", fontSize: 19 }}>{rankOf(me)} ۞ {myGroup?.name || ""}</p>
            <p style={{ margin: 4 }}>
              {nextSessionIn === 0 ? `حلقتك النهارده ${myGroup?.time || ""}، جهز نفسك يا بطل`
                : nextSessionIn === 1 ? `حلقتك بكره ${nextSessionDay} ${myGroup?.time || ""}، راجع وردك كويس`
                : nextSessionDay ? `حلقتك الجاية ${nextSessionDay} ${myGroup?.time || ""}، فاضل ${nextSessionIn} أيام`
                : "اسأل معلمك عن ميعاد حلقتك"}
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(110px,1fr))", gap: 10, marginTop: 14 }}>
              {[[`${me.juz} / 30`, "أجزاء حفظتها"], [myPoints, "نقطة مسابقات"], [myPresent, "حلقة حضرتها"], [myRankPlace ? `#${myRankPlace}` : "—", "ترتيبك في المدرسة"]].map(([value, label]) => (
                <div key={label} style={{ background: "rgba(253,246,233,.14)", border: "1px solid rgba(227,188,85,.6)", borderRadius: 18, padding: 12 }}>
                  <div style={{ fontSize: 26, fontWeight: "bold", color: "#f6e7bd" }}>{value}</div>
                  <div style={{ fontSize: 14 }}>{label}</div>
                </div>
              ))}
            </div>
            <p style={{ fontWeight: "bold", marginBottom: 4 }}>رحلتك للختمة: {Math.round((me.juz / 30) * 100)}٪</p>
            <div style={{ background: "rgba(253,246,233,.25)", borderRadius: 999, height: 24, overflow: "hidden", border: "1px solid #e3bc55" }}>
              <div style={{ width: `${(me.juz / 30) * 100}%`, height: "100%", background: "linear-gradient(90deg,#b8860b,#f6e7bd,#b8860b)", backgroundSize: "200% auto", animation: "shine 3s linear infinite" }} />
            </div>
            <p>{me.juz >= 30 ? "ختمت القرآن ما شاء الله ۩" : `فاضلك ${30 - me.juz} جزء على الختمة، كل آية بتقربك خطوة`}</p>
            <div>{badgesOf(me, db).map((b) => <Medal key={b.label} badge={b} />)}</div>
            {db.meetLink && <a href={db.meetLink} target="_blank" rel="noreferrer"><button style={S.goldButton}>ادخل الحلقة الأونلاين</button></a>}
          </div>

          <div style={S.card}>
            <h3>✦ مهمة النهارده يا بطل ({doneCount} / {missions.length})</h3>
            <div style={{ background: C.greenSoft, borderRadius: 999, height: 16, overflow: "hidden", marginBottom: 10 }}>
              <div style={{ width: `${(doneCount / missions.length) * 100}%`, height: "100%", background: "linear-gradient(90deg,#17594a,#b8860b)", transition: "width .3s ease" }} />
            </div>
            {missions.map(([key, label]) => (
              <label key={key} style={{ display: "block", padding: "11px 14px", marginBottom: 8, cursor: "pointer", borderRadius: "4px 18px 4px 18px", fontSize: 17, background: missionDone[key] ? "#e6f0ea" : "#fffaf0", border: `1px solid ${missionDone[key] ? "#17594a" : "#c9b98a"}`, textDecoration: missionDone[key] ? "line-through" : "none" }}>
                <input type="checkbox" checked={!!missionDone[key]} onChange={(e) => setMissionDone((m) => ({ ...m, [key]: e.target.checked }))} />
                {" "}{missionDone[key] ? "۞ " : ""}{label}
              </label>
            ))}
            {doneCount === missions.length && <p style={{ textAlign: "center", fontSize: 20, fontWeight: "bold" }}>ما شاء الله، خلصت مهمة النهارده كلها ۩</p>}
            <button style={S.button} onClick={() => setTab("mushaf")}>اسمع من المصحف</button>
            <button style={S.goldButton} onClick={() => setTab("adhkar")}>قول الأذكار</button>
          </div>

          <div style={S.card}>
            <h3>✧ درجاتي {lastGrade ? `| آخر تقييم: ${lastGrade.date}` : ""}</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: 12 }}>
              <GradeCard label="درجة الحفظ" value={lastGrade?.memorization} color="#e6f0ea" />
              <GradeCard label="درجة المراجعة" value={lastGrade?.review} color="#fdf6e9" />
              <GradeCard label="الدرجة التربوية" value={lastGrade?.behavior} color="#f6e8ec" />
              <GradeCard label="درجة الأحكام" value={lastGrade?.ahkam} color="#e8eef2" />
            </div>
            {lastGrade?.notes && <p><b>ملاحظة المعلم:</b> {lastGrade.notes}</p>}
            {!lastGrade && <p>لسه المعلم مسجلش درجاتك، هتظهر هنا بعد أول حلقة ۞</p>}
            {myGrades.slice().reverse().map((e) => (
              <p key={e.id} style={{ borderBottom: "1px solid #eee5cf", padding: "7px 0" }}>
                {e.date} | الحفظ {e.memorization} | المراجعة {e.review} | التربوية {e.behavior} | الأحكام {e.ahkam ?? "—"} {e.notes}
              </p>
            ))}
          </div>

          <div style={S.card}>
            <h3>◷ آخر حلقة لمجموعتك {myGroup ? `(${myGroup.name})` : ""}</h3>
            {lastSessionDate ? (<>
              <p style={{ fontSize: 19 }}><b>اليوم والتاريخ:</b> {lastSessionDate} {myGroup?.time || ""}</p>
              <p><b>حضورك:</b> {myLastAttendance ? (myLastAttendance.status === "حاضر" ? "كنت حاضر ۞" : `كنت ${myLastAttendance.status}، شوف زمايلك خدوا إيه تحت عشان تعوض اللي فاتك`) : "مش متسجل حضورك في الحلقة دي"}</p>
              <p><b>زمايلك سمعوا:</b> {lastSurahs.length ? lastSurahs.join("، ") : "لسه مفيش تسميع متسجل"}</p>
              {lastGroupHomework.map((h) => (
                <p key={h.id}><b>خدوا حفظ جديد:</b> {h.memorization || "—"} | <b>وراجعوا:</b> {h.review || "—"}{h.notes ? ` | ${h.notes}` : ""}</p>
              ))}
              {lastBoard.map((b) => (
                <div key={b.id}>
                  <p><b>درس السبورة: {b.title}</b></p><p>{b.body}</p>
                  {b.link && <a href={b.link} target="_blank" rel="noreferrer">افتح الشرح</a>}
                </div>
              ))}
              {!lastGroupHomework.length && !lastBoard.length && <p>المعلم لسه منزلش واجب أو درس الحلقة دي، اسأله في الرسائل</p>}
            </>) : <p>لسه مفيش حلقة متسجلة لمجموعتك، أول ما المعلم يسجل الحضور والتسميع هتظهر هنا</p>}
          </div>

          <div style={S.card}>
            <h3>❦ وردي</h3>
            {lastHomework ? (<><p><b>الحفظ الجديد:</b> {lastHomework.memorization}</p><p><b>المراجعة:</b> {lastHomework.review}</p><p>{lastHomework.notes}</p></>)
              : <p>كمل من آخر مكان وقفت عنده، 5 آيات بإتقان، وراجع آخر سورة سمعتها</p>}
          </div>
          <div style={S.card}>
            <h3>◉ تسجيلات المعلم ليك</h3>
            {db.voiceNotes.filter((v) => v.studentId === me.id || v.groupId === 0 || v.groupId === me.groupId).slice().reverse().map((v) => (
              <div key={v.id}><p><b>{v.kind}: {v.title}</b> ({v.date})</p><audio controls style={{ width: "100%" }} src={directAudioLink(v.link)} /></div>
            ))}
          </div>
          <div style={S.card}>
            <h3>؟ المسابقات</h3>
            {db.quiz.filter((q) => (q.groupId === 0 || q.groupId === me.groupId) && !db.answers.some((a) => a.studentId === me.id && a.questionId === q.id)).map((q) => (
              <div key={q.id}>
                <p><b>{q.question}</b> ({q.points} نقطة)</p>
                {[q.option1, q.option2, q.option3].map((option) => (
                  <button key={option} style={S.button} onClick={() => {
                    const correct = option === q.answer;
                    add("answers", { studentId: me.id, questionId: q.id, correct, points: correct ? q.points : 0 });
                    setMessage(correct ? `إجابة صح، كسبت ${q.points} نقطة ۞` : `مش صح، الإجابة: ${q.answer}`);
                  }}>{option}</button>
                ))}
              </div>
            ))}
          </div>
          <div style={S.card}>
            <h3>۩ لوحة التكريم</h3>
            {[...approved].sort((a, b) => b.juz - a.juz).slice(0, 10).map((s, i) => (
              <p key={s.id} style={s.id === me.id ? { background: "#fdf6e9", borderRadius: 12, padding: "4px 10px", fontWeight: "bold" } : {}}>
                {["۞", "❖", "✦"][i] || `${i + 1}.`} {s.name}: {s.juz} جزء {rankOf(s)}{s.id === me.id ? " (ده انت يا بطل)" : ""}
              </p>
            ))}
          </div>
        </>)}
        {tab === "messages" && (
          <div style={S.card}>
            <h2>✉ الرسائل والإشعارات</h2>
            {db.board.filter((b) => b.groupId === 0 || b.groupId === me.groupId).slice().reverse().map((b) => (
              <div key={b.id}><h4>❦ {b.title}</h4><p>{b.body}</p>{b.link && <a href={b.link} target="_blank" rel="noreferrer">افتح الشرح</a>}</div>
            ))}
            {myMessages.slice().reverse().map((m) => <p key={m.id}><b>{m.sender === "student" ? "أنا" : "المعلم"}:</b> {m.body}</p>)}
            {input("myMessage", "ابعت رسالة للمعلم")}
            <button style={S.button} onClick={() => {
              if (form.myMessage) add("messages", { sender: "student", studentId: me.id, groupId: me.groupId, body: form.myMessage });
              set("myMessage", "");
            }}>إرسال</button>
          </div>
        )}
        {tab === "mushaf" && mushafTab}
        {tab === "adhkar" && adhkarTab}
        {tab === "more" && (
          <div style={S.card}>
            <h2>❖ المزيد</h2>
            <p>عندك {myMessages.length} رسالة وإشعار</p>
            <p>◷ أيام حلقتك: {myGroup ? `${myGroup.days.map((d) => DAY_NAMES[d]).join(" و")} ${myGroup.time || ""}` : ""}</p>
            <p>مدرسة النور لتحفيظ القرآن الكريم بالجارحي، بالتعاون مع جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم</p>
            <h3>۞ أحاديث وآيات عن فضل القرآن</h3>
            {MOTIVATION.map((text) => <p key={text}>{text}</p>)}
            <button style={S.danger} onClick={() => setSession(null)}>تسجيل الخروج</button>
          </div>
        )}
        {bottomNav}
      </main>
    );
  }

  const menuTiles = [
    ["dashboard", "❖ لوحة التحكم"], ["session", "◉ الحضور والتسميع"],
    ["requests", `✉ طلبات الانضمام ${pending.length ? `(${pending.length})` : ""}`],
    ["students", isAdmin ? "☰ إدارة الطلاب" : "☰ طلاب مجموعتي"],
    ["homework", "❦ الواجب والمراجعة"], ["voice", "◎ تسجيلات صوتية"],
    ["quiz", "؟ المسابقات"], ["board", "✒ سبورة المعلم"], ["messages", "✉ الرسائل"],
    ...(isAdmin ? [["manage", "⚙ المعلمين والمجموعات"], ["meet", "▣ الحلقة الأونلاين"]] : []),
  ];
  const sessionGroupId = Number(form.sessionGroup || visibleGroups[0]?.id || 0);
  const sessionStudents = visibleStudents.filter((s) => s.groupId === sessionGroupId);
  const weekAttendance = DAY_NAMES.map((day, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() - today.getDay() + i);
    const text = `${DAY_NAMES[i]} ${date.getDate()} ${MONTH_NAMES[date.getMonth()]} ${date.getFullYear()}`;
    return { day, present: db.attendance.filter((a) => a.date === text && a.status === "حاضر").length, isToday: i === today.getDay() };
  });

  return (
    <main style={S.page}>
      {header}
      {tab === "home" && (
        <div style={{ display: "flex", gap: 14, alignItems: "flex-start", flexWrap: "wrap" }}>
          <aside style={{ flex: "0 1 230px", minWidth: 200, background: "linear-gradient(180deg,#0f3d33,#08251f)", borderRadius: 24, padding: 16, color: "#fdf6e9", boxShadow: "0 10px 24px rgba(15,61,51,.25)" }}>
            <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 8 }}>
              <img className="spinning-logo" src="/12345.PNG" alt="" width="54" height="54" style={{ borderRadius: "50%", border: `2px solid ${C.gold}`, background: "#fff", objectFit: "cover" }} onError={(e) => { e.currentTarget.style.display = "none"; }} />
              <img className="spinning-logo-delay" src="/26765.PNG" alt="" width="54" height="54" style={{ borderRadius: "50%", border: `2px solid ${C.gold}`, background: "#fff", objectFit: "cover" }} onError={(e) => { e.currentTarget.style.display = "none"; }} />
            </div>
            <h3 style={{ textAlign: "center", margin: "4px 0" }}>حلقات النور</h3>
            <p style={{ textAlign: "center", margin: "0 0 14px", fontSize: 13, color: "#cfe0d6" }}>{isAdmin ? "لوحة المدير" : `أهلا أستاذ ${myTeacher?.name || ""}`}</p>
            {menuTiles.map(([key, label]) => (
              <button key={key} style={menu === key ? S.sideActive : S.sideItem} onClick={() => setMenu(key)}>{label}</button>
            ))}
            <button style={{ ...S.sideItem, color: "#f2b8b5" }} onClick={() => setSession(null)}>تسجيل الخروج</button>
          </aside>

          <section style={{ flex: "1 1 320px", minWidth: 280 }}>
            {menu === "dashboard" && (<>
              <h2 style={{ margin: "4px 0" }}>لوحة التحكم</h2>
              <p style={{ marginTop: 0, color: "#5b6b62" }}>{todayText} ۞ {isAdmin ? "صلاحيات كاملة على كل المجموعات والطلاب" : `مجموعاتك بس: ${visibleGroups.map((g) => g.name).join("، ")}`}</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 12, marginBottom: 14 }}>
                {[
                  ["☰", visibleStudents.length, "إجمالي الطلاب", pending.length ? `${pending.length} طلب جديد في الانتظار` : "لا طلبات جديدة", "#e6f0ea"],
                  ["✓", presentToday.length, "حاضرون اليوم", visibleStudents.length ? `نسبة ${Math.round((presentToday.length / visibleStudents.length) * 100)}٪` : "", "#e2f0ee"],
                  ["۞", recitedToday.length, "تسميعات اليوم", `إجمالي التسميعات ${db.recitations.length}`, "#fdf6e9"],
                  ["!", absentToday.length, "غائبون اليوم", absentToday.length ? "تابعهم مع أولياء الأمور" : "لا غياب اليوم", "#f9e8e8"],
                ].map(([icon, value, label, note, color]) => (
                  <div key={label} style={{ ...S.card, marginBottom: 0, textAlign: "center" }}>
                    <div style={{ width: 42, height: 42, margin: "0 auto", borderRadius: 14, background: color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: C.green }}>{icon}</div>
                    <div style={{ fontSize: 34, fontWeight: "bold" }}>{value}</div>
                    <div style={{ fontWeight: "bold" }}>{label}</div>
                    <div style={{ fontSize: 13, color: "#5b6b62", background: color, borderRadius: 999, padding: "2px 8px", marginTop: 6 }}>{note}</div>
                  </div>
                ))}
              </div>
              <div style={S.card}>
                <h3>۩ أفضل الطلاب</h3>
                {[...visibleStudents].sort((a, b) => b.juz - a.juz).slice(0, 6).map((s) => (
                  <div key={s.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #eee5cf", padding: "9px 0", flexWrap: "wrap", gap: 6 }}>
                    <span>
                      <b style={{ display: "inline-flex", width: 34, height: 34, borderRadius: "50%", background: C.greenSoft, alignItems: "center", justifyContent: "center", marginLeft: 8 }}>{s.name.trim()[0]}</b>
                      <b>{s.name}</b> <span style={{ color: "#5b6b62" }}>{groupOf(s.groupId)?.name || ""}</span>
                    </span>
                    <span style={{ background: C.greenSoft, borderRadius: 999, padding: "2px 10px" }}>{s.juz} جزء</span>
                    <span style={{ color: C.gold, fontSize: 18 }}>{"★".repeat(starsOf(s, db))}<span style={{ color: "#ddd" }}>{"★".repeat(5 - starsOf(s, db))}</span></span>
                  </div>
                ))}
                {!visibleStudents.length && <p>لسه مفيش طلاب، ضيفهم من إدارة الطلاب</p>}
              </div>
              <div style={S.card}>
                <h3>◷ المنتظم وغير المنتظم</h3>
                {visibleStudents.map((s) => {
                  const reg = regularityOf(s, db);
                  return (
                    <div key={s.id} style={{ borderBottom: "1px solid #eee5cf", padding: "10px 0" }}>
                      <p style={{ margin: "4px 0" }}>
                        <b>{s.name}</b> | {groupOf(s.groupId)?.name || ""} | حضر {reg.present} | غاب {reg.absent}
                        {reg.rate !== null ? ` | نسبة الحضور ${reg.rate}٪` : " | لسه مفيش حضور متسجل"}{" "}
                        <span style={{ background: reg.regular ? "#e6f0ea" : "#f9e8e8", borderRadius: 999, padding: "2px 10px", fontWeight: "bold" }}>
                          {reg.regular ? "منتظم ۞" : "غير منتظم"}
                        </span>
                      </p>
                      {!reg.regular && quickWhatsApp(s)}
                    </div>
                  );
                })}
                {!visibleStudents.length && <p>لسه مفيش طلاب</p>}
              </div>
              <div style={S.card}>
                <h3>◷ الحضور هذا الأسبوع</h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(86px,1fr))", gap: 10 }}>
                  {weekAttendance.map(({ day, present, isToday }) => (
                    <div key={day} style={{ textAlign: "center", borderRadius: 18, padding: 12, border: `1px solid ${isToday ? C.gold : "#e3ddcf"}`, background: present ? "#e6f0ea" : "#fdf6e9" }}>
                      <div>{day}</div><div style={{ fontSize: 24 }}>{present ? "✓" : "—"}</div><b>{present || "—"}</b>
                    </div>
                  ))}
                </div>
              </div>
              <div style={S.card}>
                <h3>! غائبون اليوم</h3>
                {absentToday
                  .filter((a) => isAdmin || visibleStudents.some((s) => s.id === a.studentId))
                  .map((a) => (
                  <div key={a.id}>
                    <p style={{ margin: "4px 0" }}><b>{studentOf(a.studentId)?.name}</b></p>
                    {studentOf(a.studentId) && quickWhatsApp(studentOf(a.studentId))}
                  </div>
                ))}
                {!absentToday.length && <p>لا غياب مسجل اليوم ۞</p>}
              </div>
              <div style={S.card}>
                <h3>۞ المجموعات ومواعيدها</h3>
                {visibleGroups.map((g) => (
                  <p key={g.id}><b>{g.name}</b> ({g.days.map((d) => DAY_NAMES[d]).join(" و")}) {g.time || ""}
                    {isAdmin && teacherOf(g.teacherId) ? ` | المعلم: ${teacherOf(g.teacherId).name}` : ""}
                    {` | ${approved.filter((s) => s.groupId === g.id).length} طالب`}</p>
                ))}
              </div>
            </>)}

            {menu === "session" && (
              <div style={S.card}><h3>◉ الحضور والتسميع: {todayText}</h3>
                {groupSelect("sessionGroup", visibleGroups)}
                {sessionStudents.map((s) => (
                  <div key={s.id} style={{ border: "1px solid #e3ddcf", borderRadius: 20, padding: 14, marginBottom: 12, background: "#fffdf7" }}>
                    <p style={{ fontSize: 19, margin: "4px 0" }}><b>{s.name}</b> {rankOf(s)} | {s.juz} جزء</p>
                    {["حاضر", "غائب", "معتذر"].map((status) => (
                      <button key={status} style={status === "حاضر" ? S.button : status === "غائب" ? S.danger : S.goldButton}
                        onClick={() => { add("attendance", { studentId: s.id, groupId: sessionGroupId, status }); setMessage(`${s.name}: ${status}`); }}>{status}</button>
                    ))}
                    <select style={S.input} value={form[`surah_${s.id}`] || SURAHS[0]} onChange={(e) => set(`surah_${s.id}`, e.target.value)}>
                      {SURAHS.map((surah) => <option key={surah} value={surah}>{surah}</option>)}
                    </select>
                    <select style={S.input} value={form[`grade_${s.id}`] || "ممتاز"} onChange={(e) => set(`grade_${s.id}`, e.target.value)}>
                      {["يحتاج إعادة", "جيد", "جيد جدا", "ممتاز"].map((g) => <option key={g} value={g}>{g}</option>)}
                    </select>
                    <input style={S.input} placeholder="درجة الحفظ من 100" type="number" value={form[`mem_${s.id}`] || ""} onChange={(e) => set(`mem_${s.id}`, e.target.value)} />
                    <input style={S.input} placeholder="درجة المراجعة من 100" type="number" value={form[`rev_${s.id}`] || ""} onChange={(e) => set(`rev_${s.id}`, e.target.value)} />
                    <input style={S.input} placeholder="الدرجة التربوية من 100" type="number" value={form[`beh_${s.id}`] || ""} onChange={(e) => set(`beh_${s.id}`, e.target.value)} />
                    <input style={S.input} placeholder="درجة الأحكام من 100" type="number" value={form[`ahk_${s.id}`] || ""} onChange={(e) => set(`ahk_${s.id}`, e.target.value)} />
                    <input style={S.input} placeholder="ملاحظة على الطالب" value={form[`note_${s.id}`] || ""} onChange={(e) => set(`note_${s.id}`, e.target.value)} />
                    <button style={S.button} onClick={() => {
                      add("recitations", { studentId: s.id, groupId: sessionGroupId, surah: form[`surah_${s.id}`] || SURAHS[0], grade: form[`grade_${s.id}`] || "ممتاز", notes: form[`note_${s.id}`] || "" });
                      add("evaluations", { studentId: s.id, memorization: Number(form[`mem_${s.id}`] || 0), review: Number(form[`rev_${s.id}`] || 0), behavior: Number(form[`beh_${s.id}`] || 100), ahkam: Number(form[`ahk_${s.id}`] || 0), notes: form[`note_${s.id}`] || "" });
                      setMessage(`اتسجل تسميع ودرجات ${s.name} ۞`);
                    }}>حفظ التسميع والدرجات</button>
                    {quickWhatsApp(s)}
                  </div>
                ))}
              </div>
            )}

            {menu === "requests" && (
              <div style={S.card}><h3>✉ طلبات الانضمام</h3>
                {(isAdmin ? pending : pending.filter((s) => visibleGroups.some((g) => g.id === s.groupId))).map((s) => (
                  <div key={s.id} style={{ borderBottom: "1px solid #e5d9b8", padding: 10 }}>
                    <p>{s.name} | {s.phone} | {s.age} سنة | حافظ {s.juz} جزء</p>
                    {groupSelect(`reqGroup_${s.id}`, visibleGroups)}
                    <button style={S.button} onClick={() => update("students", s.id, { status: "approved", groupId: Number(form[`reqGroup_${s.id}`] || s.groupId) })}>قبول وربطه بالمجموعة</button>
                    <button style={S.danger} onClick={() => update("students", s.id, { status: "rejected" })}>رفض</button>
                  </div>
                ))}
                {!pending.length && <p>مفيش طلبات مستنية ۞</p>}
              </div>
            )}

            {menu === "students" && (
              <div style={S.card}><h3>☰ {isAdmin ? "إدارة الطلاب (كل المجموعات)" : "طلاب مجموعتي بس"}</h3>
                {input("newName", "اسم طالب جديد")}
                {input("newPhone", "رقم تليفون ولي الأمر", "tel")}
                {input("newAge", "العمر", "number")}
                {input("newJuz", "الأجزاء", "number")}
                {groupSelect("newGroupId", visibleGroups)}
                {passwordInput("newPassword", "كلمة مرور الطالب")}
                <button style={S.button} onClick={addStudentByStaff}>✦ إضافة طالب</button>
                <hr />
                {input("searchStudent", "ابحث باسم الطالب أو رقم التليفون")}
                {(isAdmin ? db.students : visibleStudents)
                  .filter((s) => !form.searchStudent || s.name.includes(form.searchStudent) || s.phone.includes(form.searchStudent))
                  .map((s) => {
                    const reg = regularityOf(s, db);
                    return (
                    <div key={s.id} style={{ borderBottom: "1px solid #e5d9b8", padding: 10 }}>
                      <p><b>{s.name}</b> | {s.phone} | كلمة المرور: {s.password} | {groupOf(s.groupId)?.name || "بدون مجموعة"} | {s.juz} جزء | {s.status} | {reg.regular ? "منتظم" : "غير منتظم"}</p>
                      {groupSelect(`move_${s.id}`, visibleGroups)}
                      <button style={S.button} onClick={() => update("students", s.id, { groupId: Number(form[`move_${s.id}`] || s.groupId), status: "approved" })}>نقل وربط بالمجموعة</button>
                      <button style={S.button} onClick={() => update("students", s.id, { juz: Math.min(30, s.juz + 1) })}>جزء حفظ</button>
                      {quickWhatsApp(s)}
                      <button style={S.danger} onClick={() => { if (confirm(`حذف ${s.name} نهائيا؟`)) remove("students", s.id); }}>حذف الطالب</button>
                    </div>
                    );
                  })}
              </div>
            )}

            {menu === "homework" && (
              <div style={S.card}><h3>❦ واجب حفظ ومراجعة</h3>
                {studentSelect()}
                {input("hwMemorization", "الحفظ الجديد")}
                {input("hwReview", "المراجعة")}
                {input("hwNotes", "ملاحظة")}
                <button style={S.button} onClick={() => add("homework", { studentId: targetId(), memorization: form.hwMemorization || "", review: form.hwReview || "", notes: form.hwNotes || "" })}>تنزيل الواجب</button>
              </div>
            )}

            {menu === "voice" && (
              <div style={S.card}><h3>◎ تسجيلات صوتية للطلاب</h3>
                {input("voiceTitle", "عنوان التسجيل")}
                {select("voiceKind", ["قراءة الجديد", "تصحيح أخطاء", "مراجعة", "موعظة قصيرة"])}
                {select("voiceTarget", ["الكل", ...visibleGroups.map((g) => g.name), ...visibleStudents.map((s) => s.name)])}
                <VoiceRecorder onSave={(dataUrl) => {
                  const target = form.voiceTarget || "الكل";
                  const student = visibleStudents.find((s) => s.name === target);
                  const group = visibleGroups.find((g) => g.name === target);
                  add("voiceNotes", { title: form.voiceTitle || "تسجيل المعلم", kind: form.voiceKind || "قراءة الجديد", link: dataUrl, studentId: student ? student.id : 0, groupId: group ? group.id : 0 });
                  setMessage("اتبعت تسجيلك الصوتي ۞");
                }} />
                <hr />
                <p>أو ابعت لينك تسجيل جاهز من Google Drive:</p>
                {input("voiceLink", "لينك التسجيل")}
                <button style={S.button} onClick={() => {
                  const target = form.voiceTarget || "الكل";
                  const student = visibleStudents.find((s) => s.name === target);
                  const group = visibleGroups.find((g) => g.name === target);
                  add("voiceNotes", { title: form.voiceTitle || "", kind: form.voiceKind || "قراءة الجديد", link: form.voiceLink || "", studentId: student ? student.id : 0, groupId: group ? group.id : 0 });
                  setMessage("اتبعت التسجيل ۞");
                }}>إرسال اللينك</button>
              </div>
            )}

            {menu === "quiz" && (
              <div style={S.card}><h3>؟ تنزيل سؤال مسابقة</h3>
                {input("question", "السؤال")}{input("option1", "الاختيار الأول")}
                {input("option2", "الاختيار التاني")}{input("option3", "الاختيار التالت")}
                {input("answer", "الإجابة الصح زي الاختيار بالظبط")}
                {input("points", "النقط", "number")}
                {select("quizTarget", ["الكل", ...visibleGroups.map((g) => g.name)])}
                <button style={S.button} onClick={() => {
                  const group = visibleGroups.find((g) => g.name === form.quizTarget);
                  add("quiz", { question: form.question || "", option1: form.option1 || "", option2: form.option2 || "", option3: form.option3 || "", answer: form.answer || "", points: Number(form.points || 10), groupId: group ? group.id : 0 });
                }}>نشر السؤال</button>
              </div>
            )}

            {menu === "board" && (
              <div style={S.card}><h3>✒ سبورة المعلم</h3>
                {input("boardTitle", "عنوان الدرس")}{input("boardBody", "الشرح")}
                {input("boardLink", "لينك شرح أو تسجيل")}
                {select("boardTarget", ["الكل", ...visibleGroups.map((g) => g.name)])}
                <button style={S.button} onClick={() => {
                  const group = visibleGroups.find((g) => g.name === form.boardTarget);
                  add("board", { title: form.boardTitle || "", body: form.boardBody || "", link: form.boardLink || "", groupId: group ? group.id : 0 });
                }}>نشر على السبورة</button>
              </div>
            )}

            {menu === "messages" && (
              <div style={S.card}><h3>✉ الرسائل</h3>
                {db.messages.slice().reverse().map((m) => <p key={m.id}>{m.date} | {m.sender === "student" ? studentOf(m.studentId)?.name : "المعلم"}: {m.body}</p>)}
                {select("msgTarget", ["الكل", ...visibleGroups.map((g) => g.name), ...visibleStudents.map((s) => s.name)])}
                {input("teacherMessage", "رسالتك")}
                <button style={S.button} onClick={() => {
                  const target = form.msgTarget || "الكل";
                  const student = visibleStudents.find((s) => s.name === target);
                  const group = visibleGroups.find((g) => g.name === target);
                  add("messages", { sender: "teacher", studentId: student ? student.id : 0, groupId: group ? group.id : 0, body: form.teacherMessage || "" });
                }}>إرسال</button>
              </div>
            )}

            {isAdmin && menu === "manage" && (
              <div style={S.card}><h3>⚙ المعلمين والمجموعات</h3>
                <h4>✦ إضافة معلم</h4>
                {input("teacherName", "اسم المعلم")}
                {input("teacherPhone", "رقم تليفون المعلم", "tel")}
                {passwordInput("teacherPassword", "كلمة مرور المعلم")}
                <button style={S.button} onClick={() => {
                  if (form.teacherName && form.teacherPhone && form.teacherPassword)
                    add("teachers", { name: normalizeName(form.teacherName), phone: form.teacherPhone.trim(), password: form.teacherPassword });
                }}>إضافة المعلم</button>
                {db.teachers.map((t) => (
                  <p key={t.id}>۞ {t.name} | {t.phone} | كلمة المرور: {t.password} | مجموعاته: {db.groups.filter((g) => g.teacherId === t.id).map((g) => g.name).join("، ") || "لسه"}
                    <button style={S.danger} onClick={() => { if (confirm(`حذف المعلم ${t.name}؟`)) remove("teachers", t.id); }}>حذف</button>
                  </p>
                ))}
                <hr />
                <h4>✦ إضافة مجموعة وربطها بمعلم وأيام وميعاد</h4>
                {input("groupName", "اسم المجموعة، مثلا: مجموعة النور أ")}
                {input("groupTime", "ميعاد الحلقة، مثلا: الساعة 4 عصرا")}
                <select style={S.input} value={form.groupTeacher || db.teachers[0]?.id || ""} onChange={(e) => set("groupTeacher", Number(e.target.value))}>
                  {db.teachers.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
                <div>
                  {DAY_NAMES.map((day, i) => (
                    <label key={day} style={{ margin: 6, display: "inline-block" }}>
                      <input type="checkbox" checked={(form.groupDays || []).includes(i)}
                        onChange={(e) => {
                          const days = form.groupDays || [];
                          set("groupDays", e.target.checked ? [...days, i] : days.filter((d) => d !== i));
                        }} /> {day}
                    </label>
                  ))}
                </div>
                <button style={S.goldButton} onClick={() => {
                  if (form.groupName) add("groups", { name: form.groupName, time: form.groupTime || "", teacherId: Number(form.groupTeacher || db.teachers[0]?.id || 0), days: form.groupDays || [] });
                }}>إضافة المجموعة وربطها</button>
                {db.groups.map((g) => (
                  <p key={g.id}>۞ {g.name} | {g.days.map((d) => DAY_NAMES[d]).join(" و")} {g.time || ""} | المعلم: {teacherOf(g.teacherId)?.name || "لسه"}
                    <button style={S.danger} onClick={() => { if (confirm(`حذف مجموعة ${g.name}؟`)) remove("groups", g.id); }}>حذف</button>
                  </p>
                ))}
              </div>
            )}

            {isAdmin && menu === "meet" && (
              <div style={S.card}><h3>▣ الحلقة الأونلاين</h3>
                {input("meetLink", "لينك Google Meet")}
                <button style={S.button} onClick={() => setDb((d) => ({ ...d, meetLink: form.meetLink || "" }))}>حفظ ونشر للطلاب</button>
                {db.meetLink && <p>اللينك الحالي: {db.meetLink}</p>}
              </div>
            )}
          </section>
        </div>
      )}
      {tab === "messages" && (
        <div style={S.card}><h2>✉ الرسائل والإشعارات</h2>
          {isAdmin && pending.length > 0 && <p>عندك {pending.length} طلب انضمام مستني موافقتك</p>}
          {db.messages.slice().reverse().map((m) => <p key={m.id}>{m.date} | {m.sender === "student" ? studentOf(m.studentId)?.name : "المعلم"}: {m.body}</p>)}
        </div>
      )}
      {tab === "mushaf" && mushafTab}
      {tab === "adhkar" && adhkarTab}
      {tab === "more" && (
        <div style={S.card}><h2>❖ المزيد</h2>
          <p>مدرسة النور لتحفيظ القرآن الكريم بالجارحي، بالتعاون مع جمعية تنمية المجتمع ورعاية حفظة القرآن الكريم</p>
          <p>◷ حلقات النهارده: {todayGroups.map((g) => `${g.name} ${g.time || ""}`).join("، ") || "مفيش"}</p>
          <h3>۞ أحاديث وآيات عن فضل القرآن</h3>
          {MOTIVATION.map((text) => <p key={text}>{text}</p>)}
          <button style={S.danger} onClick={() => setSession(null)}>تسجيل الخروج</button>
        </div>
      )}
      {bottomNav}
    </main>
  );
}
