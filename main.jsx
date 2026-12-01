import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Clapperboard, WandSparkles, ImagePlus, Film, Mic2, Languages,
  LayoutDashboard, Settings, Menu, Bell, Play, Sparkles, Clock3,
  Download, Plus, ChevronLeft, Video, CircleHelp
} from "lucide-react";
import "./style.css";

function App() {
  const [mode, setMode] = useState("text");
  const [prompt, setPrompt] = useState("");
  const [ratio, setRatio] = useState("16:9");
  const [duration, setDuration] = useState("10 ثوانٍ");
  const [notice, setNotice] = useState("");

  const start = () => {
    if (!prompt.trim()) {
      setNotice("اكتب وصف الفيديو أولاً، ثم ابدأ إنشاء مشروعك.");
      return;
    }
    setNotice("تم تجهيز طلبك بنجاح. ربط محرك توليد الفيديو سيكون في المرحلة التالية.");
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Clapperboard size={23}/></div>
          <div><b>AI VIDEO</b><span>STUDIO</span></div>
        </div>
        <div className="side-label">مساحة العمل</div>
        <button className="nav active"><LayoutDashboard size={18}/> لوحة التحكم</button>
        <button className="nav" onClick={() => setMode("text")}><WandSparkles size={18}/> إنشاء فيديو</button>
        <button className="nav" onClick={() => setMode("image")}><ImagePlus size={18}/> صورة إلى فيديو</button>
        <button className="nav" onClick={() => setMode("story")}><Film size={18}/> قصة متعددة المشاهد</button>
        <button className="nav"><Mic2 size={18}/> التعليق الصوتي</button>
        <button className="nav"><Languages size={18}/> الترجمة</button>
        <div className="sidebar-bottom">
          <button className="nav"><Settings size={18}/> الإعدادات</button>
          <div className="profile">
            <div className="avatar">أ</div>
            <div><b>مساحة أنس</b><span>صانع المحتوى</span></div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="mobile-menu"><Menu/></button>
          <div className="crumb">استوديو الذكاء الاصطناعي <ChevronLeft size={15}/> <b>لوحة التحكم</b></div>
          <div className="top-actions"><button className="icon-btn"><Bell size={18}/></button><div className="online"><i/> جاهز للعمل</div></div>
        </header>

        <section className="welcome">
          <div>
            <div className="eyebrow"><Sparkles size={15}/> إبداعك يبدأ من هنا</div>
            <h1>حوّل أفكارك إلى <span>فيديوهات مذهلة</span></h1>
            <p>اكتب فكرتك، اختر أسلوبك، ودع أدوات الذكاء الاصطناعي تساعدك في صناعة المشهد.</p>
          </div>
          <div className="welcome-art"><div className="orb orb1"/><div className="orb orb2"/><div className="clap"><Clapperboard size={56}/></div><Sparkles className="spark s1"/><Sparkles className="spark s2"/></div>
        </section>

        <div className="section-head"><div><h2>ابدأ مشروعاً جديداً</h2><p>اختر طريقة إنشاء الفيديو</p></div><span className="tag">نسخة تجريبية أولية</span></div>

        <div className="mode-grid">
          <button className={`mode-card ${mode==="text"?"chosen":""}`} onClick={()=>setMode("text")}><div className="mode-icon purple"><WandSparkles/></div><b>نص إلى فيديو</b><span>حوّل وصفك المكتوب إلى مشاهد مرئية</span></button>
          <button className={`mode-card ${mode==="image"?"chosen":""}`} onClick={()=>setMode("image")}><div className="mode-icon blue"><ImagePlus/></div><b>صورة إلى فيديو</b><span>امنح صورك حركة وحياة</span></button>
          <button className={`mode-card ${mode==="story"?"chosen":""}`} onClick={()=>setMode("story")}><div className="mode-icon pink"><Film/></div><b>قصة متعددة المشاهد</b><span>قسّم فكرتك إلى تسلسل سينمائي</span></button>
        </div>

        <section className="creator panel">
          <div className="panel-title"><div><h2>{mode==="text"?"صف الفيديو الذي تتخيله":mode==="image"?"ابدأ بصورة وحوّلها إلى فيديو":"اكتب فكرة قصتك"}</h2><p>كلما كان الوصف أوضح، كانت النتيجة أقرب إلى رؤيتك</p></div><span className="step">01 / 03</span></div>
          {mode==="image" && <div className="upload"><ImagePlus size={25}/><b>اختر صورة للبدء</b><span>رفع الصور سيتم تفعيله في المرحلة التالية</span></div>}
          <textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="مثال: لقطة سينمائية لمدينة قديمة وقت الغروب، حركة كاميرا بطيئة، إضاءة ذهبية وتفاصيل واقعية..." />
          <div className="options">
            <label>نسبة العرض<select value={ratio} onChange={e=>setRatio(e.target.value)}><option>16:9</option><option>9:16</option><option>1:1</option></select></label>
            <label>مدة الفيديو<select value={duration} onChange={e=>setDuration(e.target.value)}><option>10 ثوانٍ</option><option>15 ثانية</option><option>30 ثانية</option></select></label>
            <label>الأسلوب<select><option>سينمائي واقعي</option><option>إعلاني</option><option>أنيميشن</option><option>وثائقي</option></select></label>
          </div>
          <button className="create-btn" onClick={start}><WandSparkles size={18}/> تجهيز الفيديو <span>←</span></button>
          {notice && <div className="notice">{notice}</div>}
          <div className="fineprint"><CircleHelp size={14}/> هذه نسخة تأسيسية؛ توليد الفيديو الفعلي يحتاج ربط محرك ذكاء اصطناعي.</div>
        </section>

        <div className="section-head recent-head"><div><h2>مساحة المشاريع</h2><p>ستظهر أعمالك هنا بعد إنشائها</p></div><button className="outline-btn"><Plus size={16}/> مشروع جديد</button></div>
        <div className="empty panel"><div className="empty-icon"><Video size={27}/></div><b>لا توجد مشاريع حتى الآن</b><span>ابدأ أول مشروع لك، وستجد جميع فيديوهاتك محفوظة هنا.</span></div>

        <footer>
          <div className="footer-brand">AI VIDEO STUDIO</div>
          <div>هندسة وإعداد <b>م/ أنس عبد الواحد اليشيعي</b></div>
          <small>© 2026 جميع الحقوق محفوظة</small>
        </footer>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);