import { useState } from 'react';
import { Search, Plus, MoreHorizontal, ChevronLeft, UserPlus, X } from 'lucide-react';
import { cn } from '../lib/utils';

interface Customer {
  id: number;
  name: string;
  phone: string;
  lastService: string;
  date: string;
  status: 'published' | 'chatting' | 'unhappy' | 'pending' | 'no_response';
}

const INITIAL_CUSTOMERS: Customer[] = [
  { id: 1, name: 'יוסי כהן', phone: '054-1234567', lastService: 'איתור נזילה', date: '16/05/2024', status: 'published' },
  { id: 2, name: 'מיכל אהרוני', phone: '052-7654321', lastService: 'החלפת ברז', date: '16/05/2024', status: 'chatting' },
  { id: 3, name: 'אבי מזרחי', phone: '050-9876543', lastService: 'פתיחת סתימה', date: '15/05/2024', status: 'unhappy' },
  { id: 4, name: 'דני נבון', phone: '053-3334445', lastService: 'התקנת ניאגרה', date: '14/05/2024', status: 'pending' },
];

const STATUS_MAP = {
  published: { label: 'ביקורת פורסמה', class: 'bg-green-100 text-green-700 border-transparent', dot: '🟢' },
  chatting: { label: 'ממתין לתשובה', class: 'bg-yellow-100 text-yellow-700 border-transparent', dot: '🟡' },
  unhappy: { label: 'לקוח לא מרוצה', class: 'bg-red-100 text-red-700 border-transparent', dot: '🔴' },
  pending: { label: 'ממתין לתגובה', class: 'bg-zinc-100 text-zinc-600 border-transparent', dot: '⚪' },
  no_response: { label: 'לא ענה / נסגר', class: 'bg-zinc-800 text-zinc-300 border-transparent', dot: '⚫' }
};

export default function Customers({ filter = 'all', setFilter }: { filter?: string, setFilter?: (f: string) => void }) {
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // New Customer Form State
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newService, setNewService] = useState('');

  const filteredCustomers = customers.filter(c => {
    let matchFilter = true;
    if (filter === 'published') matchFilter = c.status === 'published';
    else if (filter === 'unhappy') matchFilter = c.status === 'unhappy';
    else if (filter === 'chatting') matchFilter = c.status === 'chatting';
    else if (filter === 'pending') matchFilter = c.status === 'pending';
    else if (filter === 'no_response') matchFilter = c.status === 'no_response';
    
    const normalizedSearch = search.replace(/\D/g, '');
    const normalizedPhone = c.phone.replace(/\D/g, '');
    
    return matchFilter && (
      c.name.includes(search) || 
      (normalizedSearch && normalizedPhone.includes(normalizedSearch)) || 
      c.lastService.includes(search)
    );
  });

  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPhone) return;
    
    const newCustomer: Customer = {
      id: Date.now(),
      name: newName,
      phone: newPhone,
      lastService: newService || 'כללי',
      date: new Date().toLocaleDateString('he-IL'),
      status: 'pending'
    };
    
    setCustomers([newCustomer, ...customers]);
    setIsModalOpen(false);
    setNewName('');
    setNewPhone('');
    setNewService('');
  };

  return (
    <div className="flex-1 flex flex-col pt-8 space-y-6 max-w-6xl mx-auto w-full">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-3xl font-black text-zinc-900 tracking-tight">לקוחות השירות</h1>
          <p className="text-zinc-500 font-medium mt-1">ניהול מאגר הלקוחות והבקשות שנשלחו אליהם.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-zinc-900 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-zinc-800 transition-colors shadow-lg shadow-zinc-900/10"
        >
          <UserPlus className="w-5 h-5" />
          לקוח חדש
        </button>
      </div>

      <div className="bg-white rounded-[32px] border border-zinc-200 shadow-sm overflow-hidden flex flex-col">
        <div className="p-6 border-b border-zinc-100 flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <div className="flex-1 flex items-center gap-3 bg-zinc-50 px-4 py-2.5 rounded-2xl border border-zinc-200 focus-within:border-brand-primary focus-within:ring-1 focus-within:ring-brand-primary transition-all">
              <Search className="w-5 h-5 text-zinc-400" />
              <input 
                type="text" 
                placeholder="חיפוש לפי שם, טלפון או עבודה..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent border-none outline-none w-full text-sm font-medium text-zinc-900 placeholder:text-zinc-400"
              />
            </div>
            <button className="px-6 py-2.5 rounded-2xl border border-zinc-200 text-sm font-bold text-zinc-600 hover:bg-zinc-50 transition-colors">
              סינון מורכב
            </button>
          </div>
          
          <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-6 px-6 sm:pb-0 sm:mx-0 sm:px-0">
            <button 
              onClick={() => setFilter && setFilter('all')}
              className={cn("px-4 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap", filter === 'all' ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200")}
            >
              כל הלקוחות
            </button>
            <button 
              onClick={() => setFilter && setFilter('published')}
              className={cn("px-4 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap", filter === 'published' ? "bg-green-100 text-green-700" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200")}
            >
              לקוחות מרוצים
            </button>
            <button 
              onClick={() => setFilter && setFilter('unhappy')}
              className={cn("px-4 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap", filter === 'unhappy' ? "bg-red-100 text-red-700" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200")}
            >
              לקוחות לא מרוצים
            </button>
            <button 
              onClick={() => setFilter && setFilter('chatting')}
              className={cn("px-4 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap", filter === 'chatting' ? "bg-yellow-100 text-yellow-700" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200")}
            >
              ממתין לתשובה
            </button>
            <button 
              onClick={() => setFilter && setFilter('pending')}
              className={cn("px-4 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap", filter === 'pending' ? "bg-orange-100 text-orange-700" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200")}
            >
              ללא מענה
            </button>
            <button 
              onClick={() => setFilter && setFilter('no_response')}
              className={cn("px-4 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap", filter === 'no_response' ? "bg-zinc-800 text-zinc-300" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200")}
            >
              ללא מענה כלל
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right shrink-0">
            <thead className="bg-zinc-50 border-b border-zinc-100 text-zinc-400 font-bold text-xs uppercase tracking-wider">
              <tr>
                <th className="py-4 px-6">שם לקוח</th>
                <th className="py-4 px-6">טלפון</th>
                <th className="py-4 px-6">סוג שירות אחרון</th>
                <th className="py-4 px-6">תאריך שליחה</th>
                <th className="py-4 px-6">סטטוס</th>
                <th className="py-4 px-6"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {filteredCustomers.length > 0 ? filteredCustomers.map(customer => (
                <tr key={customer.id} className="hover:bg-zinc-50/50 transition-colors group">
                  <td className="py-4 px-6 font-bold text-zinc-900">{customer.name}</td>
                  <td className="py-4 px-6 text-zinc-600 text-sm font-medium" dir="ltr">{customer.phone}</td>
                  <td className="py-4 px-6 text-zinc-600 text-sm font-medium">{customer.lastService}</td>
                  <td className="py-4 px-6 text-zinc-500 text-sm font-medium">{customer.date}</td>
                  <td className="py-4 px-6">
                    <span className={cn("inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold border", STATUS_MAP[customer.status].class)}>
                      {STATUS_MAP[customer.status].dot} <span className="ml-0.5">{STATUS_MAP[customer.status].label}</span>
                    </span>
                  </td>
                  <td className="py-4 px-6 text-left">
                    <button className="text-zinc-400 hover:text-zinc-900 p-2 rounded-xl hover:bg-zinc-100 transition-colors">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-zinc-500 font-medium">
                    לא נמצאו לקוחות התואמים לחיפוש
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Customer Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-zinc-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] w-full max-w-md p-8 shadow-2xl relative">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 left-6 w-8 h-8 flex items-center justify-center rounded-full bg-zinc-100 text-zinc-500 hover:bg-zinc-200 hover:text-zinc-900 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <h2 className="text-2xl font-black text-zinc-900 mb-6">לקוח חדש</h2>
            <form onSubmit={handleAddCustomer} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-zinc-700 mb-1.5">שם מלא</label>
                <input 
                  type="text" 
                  autoFocus
                  required
                  value={newName}
                  onChange={e => setNewName(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-3 text-sm font-medium outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all"
                  placeholder="לדוג׳: משה כהן"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-zinc-700 mb-1.5">מספר טלפון</label>
                <input 
                  type="tel" 
                  required
                  value={newPhone}
                  onChange={e => setNewPhone(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-3 text-sm font-medium outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all"
                  placeholder="05X-XXXXXXX"
                  dir="ltr"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-zinc-700 mb-1.5">סוג שירות (אופציונלי)</label>
                <input 
                  type="text" 
                  value={newService}
                  onChange={e => setNewService(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-3 text-sm font-medium outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all"
                  placeholder="לדוג׳: החלפת צילינדר"
                />
              </div>
              
              <button 
                type="submit"
                className="w-full bg-brand-primary text-black font-black py-4 rounded-2xl mt-4 hover:brightness-105 transition-all text-lg shadow-lg shadow-brand-primary/20"
              >
                הוסף ושגר הודעה ללקוח
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
