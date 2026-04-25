import { useState } from 'react';
import { Save, Settings2, Link as LinkIcon, User, MessageCircle, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Settings() {
  const [isSaving, setIsSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const [settings, setSettings] = useState({
    businessName: 'אינסטלציה דניאל ובניו',
    businessPhone: '054-1234567',
    aiTone: 'friendly',
    googleLink: 'https://g.page/r/CdfQwe/review',
    tripadvisorLink: '',
    woltLink: ''
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Fake API call
    setTimeout(() => {
      setIsSaving(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }, 1000);
  };

  return (
    <div className="flex-1 flex flex-col pt-8 space-y-8 max-w-4xl mx-auto w-full pb-20 relative">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-3xl font-black text-zinc-900 tracking-tight">הגדרות מערכת</h1>
          <p className="text-zinc-500 font-medium mt-1">עדכון פרטי העסק והגדרות ההתנהגות של ה-AI.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="bg-brand-primary text-black px-8 py-3 rounded-2xl font-black flex items-center gap-2 hover:brightness-105 transition-all shadow-lg shadow-brand-primary/20 disabled:opacity-70"
        >
          {isSaving ? (
            <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin"></div>
          ) : (
            <Save className="w-5 h-5" />
          )}
          שמור שינויים
        </button>
      </div>

      <form className="space-y-8">
        
        {/* Business Profile */}
        <div className="bg-white rounded-[32px] border border-zinc-200 shadow-sm overflow-hidden">
          <div className="px-8 py-6 border-b border-zinc-100 flex items-center gap-3">
            <User className="w-6 h-6 text-zinc-400" />
            <h2 className="text-xl font-bold text-zinc-900">פרופיל העסק</h2>
          </div>
          <div className="p-8 grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-zinc-700 mb-2">שם העסק הגלוי ללקוחות</label>
              <input 
                type="text" 
                value={settings.businessName}
                onChange={e => setSettings({...settings, businessName: e.target.value})}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-3 font-medium outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all"
              />
              <p className="text-xs text-zinc-500 mt-2">השם בו ה-AI יציג את עצמו (לדוג׳: "מאינסטלציה דניאל").</p>
            </div>
            <div>
              <label className="block text-sm font-bold text-zinc-700 mb-2">טלפון ליצירת קשר (מעבר מ-AI לבעל העסק)</label>
              <input 
                type="text" 
                value={settings.businessPhone}
                dir="ltr"
                onChange={e => setSettings({...settings, businessPhone: e.target.value})}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-3 font-medium outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all text-right"
              />
            </div>
          </div>
        </div>

        {/* AI Tone */}
        <div className="bg-white rounded-[32px] border border-zinc-200 shadow-sm overflow-hidden">
          <div className="px-8 py-6 border-b border-zinc-100 flex items-center gap-3">
            <MessageCircle className="w-6 h-6 text-zinc-400" />
            <h2 className="text-xl font-bold text-zinc-900">סגנון שיחת ה-AI</h2>
          </div>
          <div className="p-8">
            <div className="grid md:grid-cols-3 gap-4">
              <label className={cn(
                "cursor-pointer border-2 rounded-2xl p-6 transition-all",
                settings.aiTone === 'friendly' ? "border-brand-primary bg-brand-primary/5" : "border-zinc-200 hover:border-zinc-300"
              )} onClick={() => setSettings({...settings, aiTone: 'friendly'})}>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl">😊</span>
                  <div className={cn("w-5 h-5 rounded-full border-2 flex items-center justify-center", settings.aiTone === 'friendly' ? "border-brand-primary" : "border-zinc-300")}>
                    {settings.aiTone === 'friendly' && <div className="w-2.5 h-2.5 bg-brand-primary rounded-full"></div>}
                  </div>
                </div>
                <h3 className="font-bold text-zinc-900 mb-2">חברי ולא רשמי</h3>
                <p className="text-xs text-zinc-500 leading-relaxed font-medium">הודעות קלילות שמשתמשות באימוג'י ומייצרות תחושת קירבה.</p>
              </label>

              <label className={cn(
                "cursor-pointer border-2 rounded-2xl p-6 transition-all",
                settings.aiTone === 'professional' ? "border-brand-primary bg-brand-primary/5" : "border-zinc-200 hover:border-zinc-300"
              )} onClick={() => setSettings({...settings, aiTone: 'professional'})}>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl">👔</span>
                  <div className={cn("w-5 h-5 rounded-full border-2 flex items-center justify-center", settings.aiTone === 'professional' ? "border-brand-primary" : "border-zinc-300")}>
                    {settings.aiTone === 'professional' && <div className="w-2.5 h-2.5 bg-brand-primary rounded-full"></div>}
                  </div>
                </div>
                <h3 className="font-bold text-zinc-900 mb-2">ייצוגי ומקצועי</h3>
                <p className="text-xs text-zinc-500 leading-relaxed font-medium">שפה מכובדת ונקייה, מינימום אימוג'י, מתאים לנותני שירות פרימיום.</p>
              </label>

              <label className={cn(
                "cursor-pointer border-2 rounded-2xl p-6 transition-all opacity-50 relative",
              )}>
                <div className="absolute inset-0 bg-white/50 z-10 flex items-center justify-center">
                  <span className="bg-zinc-900 text-white text-[10px] font-bold px-2 py-1 rounded">בקרוב</span>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl">🎭</span>
                  <div className="w-5 h-5 rounded-full border-2 border-zinc-200"></div>
                </div>
                <h3 className="font-bold text-zinc-900 mb-2">משעשע עד הסוף</h3>
                <p className="text-xs text-zinc-500 leading-relaxed font-medium">שפה מצחיקה וצינית במטרה לגרום ללקוח לחייך בכל מחיר.</p>
              </label>
            </div>
          </div>
        </div>

        {/* Links */}
        <div className="bg-white rounded-[32px] border border-zinc-200 shadow-sm overflow-hidden border-orange-200">
          <div className="px-8 py-6 border-b border-orange-100 bg-orange-50/30 flex items-center gap-3">
            <LinkIcon className="w-6 h-6 text-orange-400" />
            <h2 className="text-xl font-bold text-zinc-900">קישורים לביקורת (קריטי להפעלת המערכת)</h2>
          </div>
          <div className="p-8 space-y-6 bg-white">
            <div className="bg-blue-50 text-blue-800 p-4 rounded-2xl text-sm font-medium flex items-start gap-4">
              <AlertCircle className="w-5 h-5 mt-0.5 shrink-0 text-blue-500" />
              <p>לינק אחד בלבד נדרש (מומלץ גוגל). המערכת תחליט לבד אם לשלוח לינק אחר במקרה שהלקוח מתלונן על בעיות התחברות.</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-bold text-zinc-700 mb-2 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-primary"></span>
                  קישור לביקורת בגוגל העסק שלי
                </label>
                <input 
                  type="text" 
                  value={settings.googleLink}
                  dir="ltr"
                  onChange={e => setSettings({...settings, googleLink: e.target.value})}
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-3 font-medium outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all text-left"
                  placeholder="https://g.page/r/..."
                />
              </div>

              <div>
                <label className="text-sm font-bold text-zinc-700 mb-2 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-300"></span>
                  קישור לעמוד העסק ב-Tripadvisor
                </label>
                <input 
                  type="text" 
                  value={settings.tripadvisorLink}
                  dir="ltr"
                  onChange={e => setSettings({...settings, tripadvisorLink: e.target.value})}
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-3 font-medium outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all text-left"
                  placeholder="אופציונלי"
                />
              </div>
            </div>
          </div>
        </div>

      </form>

      {/* Toast */}
      {showToast && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-zinc-900 text-white px-6 py-3 rounded-full font-bold shadow-2xl flex items-center gap-2 sm:text-sm text-xs z-50 animate-in slide-in-from-bottom-10">
          <div className="w-5 h-5 bg-brand-primary rounded-full flex items-center justify-center text-black">
             <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </div>
          ההגדרות נשמרו בהצלחה
        </div>
      )}

    </div>
  );
}
