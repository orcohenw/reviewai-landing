import { useState } from 'react';
import { 
  Home, Users, MessageCircle, Smartphone, Settings as SettingsIcon, LogOut, 
  Phone, Check, ChevronLeft, TrendingUp, AlertTriangle, 
  Clock, Send, MessageSquare, CheckCircle2, PenTool, Link2, CreditCard,
  Star, Activity, AlertCircle, XCircle
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import { cn } from '../lib/utils';
import Customers from './Customers';
import SettingsView from './Settings';

interface DashboardProps {
  onLogout: () => void;
}


const DATE_RANGES = [
  { id: 'week', label: 'השבוע' },
  { id: '14days', label: '14 ימים אחרונים' },
  { id: 'month', label: 'החודש' },
  { id: '3months', label: '3 חודשים' },
  { id: 'all_time', label: 'מאז שהצטרפתי' }
];

const ACTION_ITEMS = [
  { id: 1, type: 'unhappy', name: 'אבי מזרחי', text: 'היה עיכוב משמעותי בהגעה, צריך לשפר זמנים.' },
  { id: 2, type: 'no_answer', name: 'שירה צור', text: 'לא ענתה 3 ימים להודעת הבדיקה.' },
  /* { id: 3, type: 'system_error', name: 'חיבור ווצאפ', text: 'החיבור לווצאפ נותק, ה-AI מושהה.' } */ // Uncomment to show error
];

const CHART_DATA = [
  { date: '10/5', total: 4, satisfied: 3 },
  { date: '11/5', total: 6, satisfied: 5 },
  { date: '12/5', total: 5, satisfied: 4 },
  { date: '13/5', total: 8, satisfied: 8 },
  { date: '14/5', total: 7, satisfied: 6 },
  { date: '15/5', total: 9, satisfied: 7 },
  { date: '16/5', total: 3, satisfied: 2 },
];

const RECENT_JOBS = [
  { id: 1, date: '16 במאי', name: 'יוסי כהן', service: 'איתור נזילה', status: 'published' as const },
  { id: 2, date: '16 במאי', name: 'מיכל אהרוני', service: 'החלפת ברז', status: 'chatting' as const },
  { id: 3, date: '15 במאי', name: 'אבי מזרחי', service: 'פתיחת סתימה', status: 'unhappy' as const },
  { id: 4, date: '14 במאי', name: 'דני נבון', service: 'התקנת ניאגרה', status: 'pending' as const },
  { id: 5, date: '12 במאי', name: 'יעל כץ', service: 'תיקון דוד', status: 'no_response' as const },
  { id: 6, date: '11 במאי', name: 'משה דיין', service: 'החלפת צנרת', status: 'published' as const },
  { id: 7, date: '10 במאי', name: 'רונית ששון', service: 'תיקון נזילה באסלה', status: 'published' as const },
];

const STATUS_MAP = {
  published: { label: 'ביקורת פורסמה', color: 'bg-green-100 text-green-700', dot: '🟢', icon: Star },
  chatting: { label: 'מתכתב עם ה-AI', color: 'bg-yellow-100 text-yellow-700', dot: '🟡', icon: MessageCircle },
  unhappy: { label: 'לקוח לא מרוצה', color: 'bg-red-100 text-red-700', dot: '🔴', icon: AlertTriangle },
  pending: { label: 'ממתין לתגובה', color: 'bg-zinc-100 text-zinc-600', dot: '⚪', icon: Clock },
  no_response: { label: 'לא ענה / נסגר', color: 'bg-zinc-800 text-zinc-300', dot: '⚫', icon: XCircle }
};

export default function Dashboard({ onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [dateRange, setDateRange] = useState('week');
  const [customerFilter, setCustomerFilter] = useState('all');

  return (
    <div className="min-h-screen bg-zinc-50 flex font-sans" dir="rtl">
      {/* Sidebar */}
      <aside className="w-[240px] bg-white border-l border-zinc-200 flex flex-col fixed inset-y-0 right-0 z-20">
        <div className="h-20 flex items-center px-8 border-b border-zinc-100 shrink-0">
          <div className="flex items-center gap-2">
            <span className="font-black text-2xl tracking-tight text-zinc-900">ReviewAI</span>
            <Star className="w-5 h-5 text-brand-primary fill-brand-primary" />
          </div>
        </div>

        <div className="flex-1 py-8 px-4 flex flex-col gap-2 overflow-y-auto">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-colors",
              activeTab === 'dashboard' ? "bg-zinc-900 text-white" : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
            )}
          >
            <Home className="w-5 h-5" />
            דאשבורד
          </button>
          <button 
            onClick={() => setActiveTab('customers')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-colors",
              activeTab === 'customers' ? "bg-zinc-900 text-white" : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
            )}
          >
            <Users className="w-5 h-5" />
            לקוחות
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-colors",
              activeTab === 'settings' ? "bg-zinc-900 text-white" : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
            )}
          >
            <SettingsIcon className="w-5 h-5" />
            הגדרות
          </button>
        </div>

        <div className="p-4 border-t border-zinc-100 mt-auto shrink-0">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm text-red-500 hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            התנתקות
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 mr-[240px] flex flex-col min-h-screen">
        {activeTab === 'dashboard' ? (
        <div className="p-8 max-w-[1200px] mx-auto w-full pt-16">
          
          {/* Section 1 - Greeting & Range */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12">
            <div>
              <h1 className="text-3xl font-black text-zinc-900 tracking-tight flex items-center gap-2">בוקר טוב, דניאל <span>👋</span></h1>
              <p className="text-zinc-500 font-medium text-lg mt-1">שירותי אינסטלציה דניאל ובניו</p>
            </div>
            
            <div className="flex items-center gap-1 bg-white p-1.5 rounded-2xl border border-zinc-200 shadow-sm overflow-x-auto max-w-full">
              {DATE_RANGES.map(range => (
                <button
                  key={range.id}
                  onClick={() => setDateRange(range.id)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all duration-300",
                    dateRange === range.id 
                      ? "bg-zinc-900 text-white shadow-md shadow-zinc-900/10" 
                      : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50"
                  )}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>

          {/* Section 2 - KPIs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-white p-6 rounded-[24px] border border-zinc-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4 text-zinc-500">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-500">
                  <Send className="w-5 h-5" />
                </div>
                <span className="font-bold text-sm">בקשות לביקורת שנשלחו</span>
              </div>
              <div className="text-4xl font-black text-zinc-900">42</div>
            </div>
            
            <div className="bg-white p-6 rounded-[24px] border border-zinc-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4 text-zinc-500">
                <div className="w-10 h-10 rounded-2xl bg-green-50 flex items-center justify-center text-green-500">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <span className="font-bold text-sm">שיעור שביעות רצון</span>
              </div>
              <div className="text-4xl font-black text-zinc-900 focus:text-green-600">83%</div>
              <div className="text-xs font-bold text-zinc-400 mt-1">10 מתוך 12 שענו</div>
            </div>

            <div 
              onClick={() => { setActiveTab('customers'); setCustomerFilter('unhappy'); }}
              className="bg-white p-6 rounded-[24px] border border-zinc-200 shadow-sm hover:shadow-md transition-all cursor-pointer hover:-translate-y-1"
            >
              <div className="flex items-center gap-3 mb-4 text-zinc-500">
                <div className="w-10 h-10 rounded-2xl bg-zinc-50 flex items-center justify-center text-xl shadow-inner border border-zinc-100 border-b-zinc-200">
                  ⚠️
                </div>
                <span className="font-bold text-sm">לקוחות לא מרוצים</span>
              </div>
              <div className="text-4xl font-black text-zinc-900">2</div>
            </div>

            <div 
              onClick={() => { setActiveTab('customers'); setCustomerFilter('chatting'); }}
              className="bg-white p-6 rounded-[24px] border border-zinc-200 shadow-sm hover:shadow-md transition-all cursor-pointer hover:-translate-y-1"
            >
              <div className="flex items-center gap-3 mb-4 text-zinc-500">
                <div className="w-10 h-10 rounded-2xl bg-amber-50 flex items-center justify-center text-xl shadow-inner border border-amber-100">
                  ⏳
                </div>
                <span className="font-bold text-sm">ממתין לתשובה מהלקוח</span>
              </div>
              <div className="text-4xl font-black text-zinc-900">8</div>
            </div>
          </div>
          
          <div className="text-center mb-16 mt-8">
            <span className="inline-flex items-center justify-center bg-[#25D366]/10 text-brand-primary px-6 py-3 rounded-full text-[15px] font-bold border border-[#25D366]/20">
              מאז שהצטרפת אלינו: <strong className="mx-1 text-[#1b9a4a]">348 בקשות לביקורת</strong> נשלחו ללקוחות שלך 🎉
            </span>
          </div>

          {/* Section 3 - Action Items */}
          <div className="mb-16">
            <h2 className="text-xl font-black text-zinc-900 mb-6 flex items-center gap-3">
              <span>מה דחוף?</span>
              {ACTION_ITEMS.length > 0 && (
                <span className="flex h-3 w-3 relative">
                  <span className="animate-ping border-2 border-red-500 absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
              )}
            </h2>
            
            {ACTION_ITEMS.length === 0 ? (
              <div className="bg-white border border-zinc-200 rounded-[32px] p-12 text-center shadow-sm">
                <div className="text-4xl mb-4">✅</div>
                <h3 className="text-xl font-bold text-zinc-900 mb-2">הכל תחת שליטה</h3>
                <p className="text-zinc-500 font-medium">אין פעולות שדורשות התייחסות ממתינות כרגע.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ACTION_ITEMS.map(item => (
                  <div key={item.id} className={cn("p-6 rounded-[24px] border shadow-sm flex flex-col justify-between gap-4 transition-all hover:-translate-y-1 hover:shadow-md", 
                    item.type === 'unhappy' ? "bg-red-50/50 border-red-100" :
                    item.type === 'no_answer' ? "bg-orange-50/50 border-orange-200" :
                    "bg-red-50 border-red-200"
                  )}>
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="font-black text-lg text-zinc-900">{item.name}</div>
                        {item.type === 'unhappy' && <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-[10px] font-bold">לא מרוצה</span>}
                        {item.type === 'no_answer' && <span className="bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full text-[10px] font-bold">ממתין לתשובה</span>}
                      </div>
                      <p className="text-zinc-600 text-[14px] font-medium leading-relaxed bg-white/50 p-3 rounded-xl">"{item.text}"</p>
                    </div>
                    <div className="flex items-center gap-3 mt-4">
                      {item.type === 'system_error' ? (
                        <button className="flex-1 bg-red-600 text-white font-bold py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 hover:bg-red-700">
                          תקן עכשיו
                        </button>
                      ) : (
                        <>
                          <button className="flex-1 bg-white border border-zinc-200 font-bold py-2.5 rounded-xl text-[13px] flex items-center justify-center gap-2 hover:bg-zinc-50 transition-colors shadow-sm text-zinc-700">
                            <Phone className="w-4 h-4" /> התקשר עכשיו
                          </button>
                          <button className="flex-1 bg-zinc-900 text-white font-bold py-2.5 rounded-xl text-[13px] flex items-center justify-center gap-2 hover:bg-zinc-800 transition-colors shadow-sm">
                            <Check className="w-4 h-4" /> סמן כטופל
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Section 4 - Chart */}
          <div className="bg-white rounded-[32px] border border-zinc-200 p-8 shadow-sm mb-16">
            <h2 className="text-xl font-black text-zinc-900 mb-8">גרף ביצועים</h2>
            
            {CHART_DATA.length === 0 ? (
               <div className="py-20 text-center">
                 <div className="text-6xl mb-4">🌱</div>
                 <h3 className="text-xl font-bold text-zinc-900 mb-2">אין מספיק נתונים כרגע</h3>
                 <p className="text-zinc-500 font-medium">סבלנות, זה יתמלא 😉 ברגע שיתחילו להיאסף ביקורות.</p>
               </div>
            ) : (
              <>
                <div className="flex items-center gap-10 mb-10 bg-zinc-50 p-6 rounded-3xl inline-flex w-full overflow-x-auto text-right">
                  <div>
                    <div className="text-zinc-500 text-[11px] font-bold uppercase tracking-wider mb-1">סה"כ בקשות</div>
                    <div className="text-2xl font-black text-zinc-900">42</div>
                  </div>
                  <div className="w-px h-10 bg-zinc-200" />
                  <div>
                    <div className="text-zinc-500 text-[11px] font-bold uppercase tracking-wider mb-1">מתוכם מרוצים</div>
                    <div className="text-2xl font-black text-[#25D366]">35</div>
                  </div>
                  <div className="w-px h-10 bg-zinc-200" />
                  <div>
                    <div className="text-zinc-500 text-[11px] font-bold uppercase tracking-wider mb-1">שביעות רצון</div>
                    <div className="text-2xl font-black text-zinc-900">83.3%</div>
                  </div>
                </div>
                <div className="h-[300px] w-full" dir="ltr">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={CHART_DATA} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                      <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#a1a1aa', fontWeight: 'bold' }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#a1a1aa', fontWeight: 'bold' }} dx={-10} />
                      <Tooltip contentStyle={{ borderRadius: '16px', border: '1px solid #f4f4f5', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', fontWeight: 'bold' }} itemStyle={{ color: '#18181b' }} />
                      <Line type="monotone" dataKey="total" name="סה״כ בקשות" stroke="#d4d4d8" strokeWidth={4} dot={{ r: 4, fill: '#d4d4d8', strokeWidth: 0 }} activeDot={{ r: 6, strokeWidth: 0 }} />
                      <Line type="monotone" dataKey="satisfied" name="מרוצים" stroke="#25D366" strokeWidth={4} dot={{ r: 4, fill: '#25D366', strokeWidth: 0 }} activeDot={{ r: 6, strokeWidth: 0 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}
          </div>

          {/* Section 5 - Recent Jobs */}
          <div className="bg-white rounded-[32px] border border-zinc-200 shadow-sm mb-16 overflow-hidden">
            <div className="p-8 border-b border-zinc-100 flex items-center justify-between">
              <h2 className="text-xl font-black text-zinc-900">עבודות אחרונות</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-right">
                <thead className="bg-zinc-50 border-b border-zinc-100 text-zinc-400 font-bold text-xs uppercase tracking-wider">
                  <tr>
                    <th className="py-4 px-8 whitespace-nowrap">תאריך</th>
                    <th className="py-4 px-8 whitespace-nowrap">שם לקוח</th>
                    <th className="py-4 px-8 whitespace-nowrap">סוג שירות</th>
                    <th className="py-4 px-8 whitespace-nowrap">סטטוס</th>
                    <th className="py-4 px-8 whitespace-nowrap"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {RECENT_JOBS.map(job => (
                    <tr key={job.id} className="hover:bg-zinc-50/50 transition-colors">
                      <td className="py-4 px-8 font-medium text-zinc-500 text-sm whitespace-nowrap">{job.date}</td>
                      <td className="py-4 px-8 font-bold text-zinc-900 whitespace-nowrap">{job.name}</td>
                      <td className="py-4 px-8 text-zinc-600 text-sm font-medium whitespace-nowrap">{job.service}</td>
                      <td className="py-4 px-8 whitespace-nowrap">
                        <span className={cn("inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold border", STATUS_MAP[job.status].color, STATUS_MAP[job.status].color.includes('bg-') ? 'border-transparent' : 'border-current')}>
                          {STATUS_MAP[job.status].dot} <span className="ml-1">{STATUS_MAP[job.status].label}</span>
                        </span>
                      </td>
                      <td className="py-4 px-8 text-left whitespace-nowrap">
                        <button className="text-[13px] font-bold text-zinc-400 hover:text-zinc-900 flex items-center justify-end gap-1 transition-colors mr-auto">
                          פרטים 
                          <ChevronLeft className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 bg-zinc-50 border-t border-zinc-100 text-center">
              <button 
                onClick={() => { setActiveTab('customers'); setCustomerFilter('all'); }} 
                className="text-sm font-bold text-zinc-500 hover:text-zinc-900 transition-colors py-2 flex items-center justify-center gap-2 mx-auto"
              >
                צפה בכל הלקוחות 
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Section 6 - Quick Links */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <button onClick={() => setActiveTab('settings')} className="bg-white p-6 rounded-3xl flex items-center justify-between border border-zinc-200 hover:border-zinc-300 hover:shadow-md transition-all group">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0">
                  <PenTool className="w-6 h-6" />
                </div>
                <div className="text-right">
                  <div className="font-bold text-zinc-900 md:text-lg tracking-tight">ערוך סגנון הודעות</div>
                  <div className="text-xs text-zinc-500 font-medium mt-0.5">הגדרת טון ה-AI</div>
                </div>
              </div>
              <ChevronLeft className="w-6 h-6 text-zinc-300 group-hover:text-zinc-900 transition-colors shrink-0" />
            </button>

            <button onClick={() => setActiveTab('settings')} className="bg-white p-6 rounded-3xl flex items-center justify-between border border-zinc-200 hover:border-zinc-300 hover:shadow-md transition-all group">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center shrink-0">
                  <Link2 className="w-6 h-6" />
                </div>
                <div className="text-right">
                  <div className="font-bold text-zinc-900 md:text-lg tracking-tight">רשימת לינקים</div>
                  <div className="text-xs text-zinc-500 font-medium mt-0.5">וידוא תקינות</div>
                </div>
              </div>
              <ChevronLeft className="w-6 h-6 text-zinc-300 group-hover:text-zinc-900 transition-colors shrink-0" />
            </button>

            <button className="bg-white p-6 rounded-3xl flex items-center justify-between border border-zinc-200 hover:border-zinc-300 hover:shadow-md transition-all group">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-zinc-100 text-zinc-600 rounded-2xl flex items-center justify-center shrink-0">
                  <CreditCard className="w-6 h-6" />
                </div>
                <div className="text-right">
                  <div className="font-bold text-zinc-900 md:text-lg tracking-tight">חשבונית וחיוב</div>
                  <div className="text-xs text-zinc-500 font-medium mt-0.5">ניהול תשלומים</div>
                </div>
              </div>
              <ChevronLeft className="w-6 h-6 text-zinc-300 group-hover:text-zinc-900 transition-colors shrink-0" />
            </button>
          </div>
          
        </div>
        ) : activeTab === 'customers' ? (
          <Customers filter={customerFilter} setFilter={setCustomerFilter} />
        ) : activeTab === 'settings' ? (
          <SettingsView />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 mt-24">
            <div className="w-24 h-24 bg-zinc-100 rounded-[32px] flex items-center justify-center text-4xl mb-6 shadow-inner">🚧</div>
            <h2 className="text-2xl font-black text-zinc-900 mb-2">העמוד בבנייה</h2>
            <p className="text-zinc-500 font-medium">אנחנו עובדים על זה במרץ. העמוד יעלה לאוויר בקרוב!</p>
            <button 
              onClick={() => setActiveTab('dashboard')}
              className="mt-8 px-6 py-3 bg-zinc-900 text-white rounded-xl font-bold hover:bg-zinc-800 transition-colors shadow-lg shadow-zinc-900/10"
            >
              חזרה לדאשבורד
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
