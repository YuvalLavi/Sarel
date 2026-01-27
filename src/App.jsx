import React, { useState, useEffect, useMemo } from 'react';
import { 
  ShoppingCart, Search, Home, FileText, BarChart2, MessageSquare, 
  Bell, User, Menu, X, ChevronLeft, ChevronRight, Plus, Filter, 
  Send, HelpCircle, LogOut, Package, Activity, AlertCircle, 
  CheckCircle, Clock, Truck, FileCheck, DollarSign, Settings,
  ArrowRight, Download, Printer, Edit, Trash2, Shield, Calendar, TrendingUp,
  Sliders
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, 
  Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area
} from 'recharts';

/**
 * --- MOCK DATA (מורחב) ---
 */

const MOCK_USER = {
  name: "ישראל ישראלי",
  role: "מנהל רכש",
  hospital: "מרכז רפואי שמיר (אסף הרופא)",
  department: "מחסן מרכזי",
  email: "israel@shamir.gov.il"
};

// Expanded Product List
const MOCK_PRODUCTS = [
  // Existing
  { id: 1, name: "מזרק 5 מ\"ל ללא מחט", sku: "SRL-1001", skuClient: "HOSP-555", price: 12.5, currency: "ILS", category: "מתכלים", stock: 1500, image: "💉", supplier: "Becton Dickinson", description: "מזרק סטרילי לשימוש חד פעמי, אריזה בודדת." },
  { id: 2, name: "תחבושת אלסטית 10 ס\"מ", sku: "SRL-2004", skuClient: "HOSP-123", price: 8.90, currency: "ILS", category: "חבישה", stock: 300, image: "🩹", supplier: "MedLine", description: "תחבושת איכותית לחבישת לחץ." },
  { id: 3, name: "סט עירוי תוך ורידי", sku: "SRL-3001", skuClient: "HOSP-888", price: 45.0, currency: "ILS", category: "ערכות", stock: 50, image: "🩸", supplier: "Teva Medical", description: "סט עירוי סטנדרטי עם פילטר." },
  { id: 4, name: "כפפות ניטריל L", sku: "SRL-5005", skuClient: "HOSP-999", price: 35.0, currency: "ILS", category: "ביגוד ומיגון", stock: 5000, image: "🧤", supplier: "Kimberly Clark", description: "כפפות ללא אבקה, עמידות לכימיקלים." },
  { id: 5, name: "מסכת N95", sku: "SRL-6002", skuClient: "HOSP-777", price: 5.50, currency: "ILS", category: "ביגוד ומיגון", stock: 200, image: "😷", supplier: "3M", description: "מסכה בתקן מחמיר להגנה נשימתית." },
  { id: 6, name: "Paracetamol 500mg", sku: "PH-1001", skuClient: "DRUG-001", price: 15.0, currency: "ILS", category: "תרופות", stock: 1000, image: "💊", supplier: "Teva", description: "משכך כאבים ומוריד חום." },
  
  // New Items
  { id: 7, name: "Augmentin 875mg", sku: "PH-2005", skuClient: "DRUG-050", price: 45.0, currency: "ILS", category: "תרופות", stock: 100, image: "💊", supplier: "GSK", description: "אנטיביוטיקה רחבת טווח." },
  { id: 8, name: "פד גזה סטרילי 10x10", sku: "SRL-2020", skuClient: "HOSP-124", price: 1.20, currency: "ILS", category: "חבישה", stock: 10000, image: "⬜", supplier: "MedLine", description: "פד גזה כותנה טהורה." },
  { id: 9, name: "חלוק מנתח סטרילי XL", sku: "SRL-5010", skuClient: "HOSP-900", price: 25.0, currency: "ILS", category: "ביגוד ומיגון", stock: 0, image: "🥼", supplier: "Kimberly Clark", description: "חלוק חד פעמי מחוזק." },
  { id: 10, name: "מחט 21G ירוקה", sku: "SRL-1021", skuClient: "HOSP-560", price: 0.50, currency: "ILS", category: "מתכלים", stock: 5000, image: "💉", supplier: "Becton Dickinson", description: "מחט סטנדרטית להזרקה ושאיבה." },
  { id: 11, name: "עירוי Saline 0.9% 1000ml", sku: "PH-3000", skuClient: "DRUG-100", price: 12.0, currency: "ILS", category: "תרופות", stock: 800, image: "💧", supplier: "Teva Medical", description: "תמיסת מלח פיזיולוגית." },
  { id: 12, name: "כיסא גלגלים תקני", sku: "ORT-1001", skuClient: "EQP-888", price: 850.0, currency: "ILS", category: "ציוד קבוע", stock: 15, image: "♿", supplier: "Uriel", description: "כיסא גלגלים מתקפל קל משקל." },
  { id: 13, name: "מד סטורציה אצבע", sku: "EQP-2002", skuClient: "EQP-999", price: 120.0, currency: "ILS", category: "מכשור רפואי", stock: 45, image: "📟", supplier: "Medtronic", description: "מד דופק וחמצן דיגיטלי." },
  { id: 14, name: "סטטוסקופ Littmann Classic III", sku: "EQP-5005", skuClient: "EQP-111", price: 450.0, currency: "ILS", category: "מכשור רפואי", stock: 20, image: "🩺", supplier: "3M", description: "סטטוסקופ איכותי לרופאים." },
  { id: 15, name: "מזרק אינסולין 1ml", sku: "SRL-1050", skuClient: "HOSP-570", price: 2.50, currency: "ILS", category: "מתכלים", stock: 2000, image: "💉", supplier: "Novo Nordisk", description: "מזרק עדין במיוחד." },
  { id: 16, name: "מד חום דיגיטלי", sku: "EQP-2010", skuClient: "EQP-222", price: 35.0, currency: "ILS", category: "מכשור רפואי", stock: 150, image: "🌡️", supplier: "Omron", description: "מדידה מהירה תוך 10 שניות." },
  { id: 17, name: "קביים אלומיניום (זוג)", sku: "ORT-2005", skuClient: "EQP-777", price: 180.0, currency: "ILS", category: "ציוד קבוע", stock: 30, image: "🩼", supplier: "Uriel", description: "קביים מתכווננים עם ריפוד." },
  { id: 18, name: "מסכת פנים שקופה (Face Shield)", sku: "SRL-6050", skuClient: "HOSP-780", price: 15.0, currency: "ILS", category: "ביגוד ומיגון", stock: 0, image: "🛡️", supplier: "3M", description: "מגן פנים מלא נגד רסיסים." },
];

const MOCK_ORDERS = [
  { 
    id: "ORD-2025-001", date: "2025-01-15", status: "Approved", total: 4500, itemsCount: 12, hospital: "אסף הרופא", 
    timeline: [
      { status: "נוצר", date: "2025-01-15 08:00", active: true },
      { status: "אושר תקציבית", date: "2025-01-15 10:30", active: true },
      { status: "נשלח לספק", date: "2025-01-15 11:00", active: true },
      { status: "סופק", date: "-", active: false }
    ],
    lines: [
      { id: 1, sku: "SRL-1001", name: "מזרק 5 מ\"ל", qty: 100, price: 12.5 },
      { id: 2, sku: "SRL-5005", name: "כפפות ניטריל", qty: 50, price: 35.0 }
    ]
  },
  { 
    id: "ORD-2025-002", date: "2025-01-14", status: "Pending", total: 1250, itemsCount: 3, hospital: "אסף הרופא",
    timeline: [
      { status: "נוצר", date: "2025-01-14 09:00", active: true },
      { status: "ממתין לאישור", date: "2025-01-14 09:05", active: true },
      { status: "נשלח לספק", date: "-", active: false }
    ],
    lines: [
      { id: 1, sku: "SRL-6002", name: "מסכת N95", qty: 200, price: 5.5 }
    ]
  },
  { id: "ORD-2025-003", date: "2025-01-10", status: "Shipped", total: 8900, itemsCount: 45, hospital: "אסף הרופא", timeline: [], lines: [] },
  { id: "ORD-2025-004", date: "2025-01-09", status: "Draft", total: 0, itemsCount: 0, hospital: "אסף הרופא", timeline: [], lines: [] },
];

const MOCK_AGREEMENTS = [
  { 
    id: "AGR-2024-001", name: "הסכם מסגרת ציוד מתכלה", budget: 1000000, used: 650000, validUntil: "31/12/2025", status: "Active", type: "Budgetary",
    lines: [
      { sku: "SRL-1001", name: "מזרק 5 מ\"ל", price: 12.5, quota: 5000, used: 2500 },
      { sku: "SRL-2004", name: "תחבושת אלסטית", price: 8.90, quota: 1000, used: 800 }
    ]
  },
  { id: "AGR-2024-002", name: "הסכם תרופות מצילות חיים", budget: 5000000, used: 1200000, validUntil: "31/12/2026", status: "Active", type: "Budgetary", lines: [] },
  { id: "AGR-2024-003", name: "הסכם ציוד אורטופדי (צף)", budget: 250000, used: 245000, validUntil: "01/06/2025", status: "Warning", type: "Floating", lines: [] },
  { id: "AGR-2024-004", name: "הסכם מכשור רפואי - טיוטה", budget: 0, used: 0, validUntil: "31/12/2025", status: "Draft", type: "Consignment", lines: [] },
];

const MOCK_QUOTES = [
  { id: "QUO-1001", date: "2025-01-20", status: "Open", supplier: "Teva", total: 15000 },
  { id: "QUO-1002", date: "2025-01-18", status: "Approved", supplier: "MedLine", total: 4200 },
];

const MOCK_MINMAX = [
  { sku: "SRL-1001", name: "מזרק 5 מ\"ל", warehouse: "חדר ניתוח", min: 500, max: 2000, current: 450, recommended: 1550 },
  { sku: "SRL-5005", name: "כפפות ניטריל", warehouse: "מיון", min: 1000, max: 5000, current: 3000, recommended: 0 },
];

// --- BI & ANALYTICS DATA ---
const CHART_DATA_BUDGET = [
  { name: 'ינואר', budget: 150000, actual: 120000 },
  { name: 'פברואר', budget: 150000, actual: 135000 },
  { name: 'מרץ', budget: 150000, actual: 160000 },
  { name: 'אפריל', budget: 150000, actual: 140000 },
  { name: 'מאי', budget: 150000, actual: 110000 },
  { name: 'יוני', budget: 150000, actual: 155000 },
];

const CHART_DATA_CATEGORIES = [
  { name: 'תרופות', value: 450000, color: '#0088FE' },
  { name: 'מתכלים', value: 300000, color: '#00C49F' },
  { name: 'ציוד קבוע', value: 150000, color: '#FFBB28' },
  { name: 'שונות', value: 100000, color: '#FF8042' },
];

const CHART_DATA_ORDERS = [
  { name: 'טיוטה', value: 5, color: '#9CA3AF' },
  { name: 'ממתין', value: 8, color: '#FBBF24' },
  { name: 'מאושר', value: 12, color: '#34D399' },
  { name: 'סופק', value: 25, color: '#60A5FA' },
];

/**
 * UTILS & COMPONENTS
 */

const formatCurrency = (amount) => `₪${amount.toLocaleString()}`;

// ... existing Badge, Card, Button ...
const Badge = ({ status }) => {
  const styles = {
    Approved: "bg-green-100 text-green-800",
    Active: "bg-green-100 text-green-800",
    Pending: "bg-yellow-100 text-yellow-800",
    Warning: "bg-orange-100 text-orange-800",
    Shipped: "bg-blue-100 text-blue-800",
    Draft: "bg-gray-100 text-gray-800",
    Open: "bg-purple-100 text-purple-800",
    Rejected: "bg-red-100 text-red-800"
  };
  
  const labels = {
    Approved: "מאושר", Active: "פעיל", Pending: "ממתין",
    Warning: "חריגה", Shipped: "סופק", Draft: "טיוטה",
    Open: "פתוח", Rejected: "נדחה"
  };

  return <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status] || styles.Draft}`}>{labels[status] || status}</span>;
};

const Card = ({ children, className = '', onClick }) => (
  <div onClick={onClick} className={`bg-white rounded-xl shadow-sm border border-gray-100 p-6 ${onClick ? 'cursor-pointer hover:shadow-md transition-shadow' : ''} ${className}`}>
    {children}
  </div>
);

const Button = ({ children, onClick, variant = 'primary', size = 'md', className = '', ...props }) => {
  const base = "rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2";
  const sizes = { sm: "px-3 py-1.5 text-sm", md: "px-4 py-2", lg: "px-6 py-3 text-lg" };
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-sm",
    secondary: "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50",
    danger: "bg-red-50 text-red-600 hover:bg-red-100",
    ghost: "text-gray-600 hover:bg-gray-100",
  };
  return <button onClick={onClick} className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props}>{children}</button>;
};

// ... existing LoginScreen, Dashboard ...
// 1. Login Screen
const LoginScreen = ({ onLogin }) => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4" dir="rtl">
    <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 space-y-8">
      <div className="text-center">
        <div className="bg-blue-600 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
          <Package className="text-white w-8 h-8" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900">שראל E-Commerce</h2>
        <p className="mt-2 text-gray-600">מערכת רכש וניהול הסכמים מתקדמת</p>
      </div>
      <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
        <div><label className="block text-sm font-medium text-gray-700">שם משתמש</label><input type="text" className="mt-1 block w-full px-3 py-2 border rounded-md" defaultValue="manager@shamir.gov.il" /></div>
        <div><label className="block text-sm font-medium text-gray-700">סיסמה</label><input type="password" className="mt-1 block w-full px-3 py-2 border rounded-md" defaultValue="password" /></div>
        <Button type="submit" className="w-full h-12">התחבר למערכת</Button>
      </form>
    </div>
  </div>
);

// 2. Dashboard (Main)
const Dashboard = ({ navigateTo }) => (
  <div className="space-y-6 animate-fadeIn">
    {/* KPI Cards */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <Card onClick={() => navigateTo('orders')} className="flex items-center gap-4">
        <div className="p-3 bg-blue-100 text-blue-600 rounded-full"><ShoppingCart size={24} /></div>
        <div><p className="text-sm text-gray-500">הזמנות פתוחות</p><h3 className="text-2xl font-bold">12</h3></div>
      </Card>
      <Card onClick={() => navigateTo('agreements')} className="flex items-center gap-4">
        <div className="p-3 bg-green-100 text-green-600 rounded-full"><FileText size={24} /></div>
        <div><p className="text-sm text-gray-500">הסכמים פעילים</p><h3 className="text-2xl font-bold">8</h3></div>
      </Card>
      <Card onClick={() => navigateTo('minmax')} className="flex items-center gap-4">
        <div className="p-3 bg-red-100 text-red-600 rounded-full"><AlertCircle size={24} /></div>
        <div><p className="text-sm text-gray-500">חוסרי מינמקס</p><h3 className="text-2xl font-bold">5</h3></div>
      </Card>
      <Card className="flex items-center gap-4">
        <div className="p-3 bg-purple-100 text-purple-600 rounded-full"><Activity size={24} /></div>
        <div><p className="text-sm text-gray-500">ניצול תקציב</p><h3 className="text-2xl font-bold">₪450K</h3></div>
      </Card>
    </div>

    {/* Main Actions & Recent Orders */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <h3 className="text-lg font-bold mb-4">פעולות מהירות</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'הזמנה חדשה', icon: Plus, color: 'blue', action: 'catalog' },
              { label: 'הסכם חדש', icon: FileText, color: 'green', action: 'create-agreement' },
              { label: 'בקשת הצע"מ', icon: DollarSign, color: 'orange', action: 'quotes' },
              { label: 'עדכון מינמקס', icon: BarChart2, color: 'purple', action: 'minmax' },
            ].map((btn, idx) => (
              <button key={idx} onClick={() => navigateTo(btn.action)} className="flex flex-col items-center justify-center p-4 rounded-xl border hover:border-blue-500 hover:bg-blue-50 transition-all group">
                <div className={`w-12 h-12 bg-${btn.color}-100 rounded-full flex items-center justify-center text-${btn.color}-600 mb-2`}>
                  <btn.icon size={24} />
                </div>
                <span className="font-medium text-sm">{btn.label}</span>
              </button>
            ))}
          </div>
        </Card>
        
        <Card>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">הזמנות אחרונות</h3>
            <Button variant="ghost" size="sm" onClick={() => navigateTo('orders')}>לכל ההזמנות</Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-right">
              <thead className="text-xs text-gray-500 bg-gray-50">
                <tr>
                  <th className="px-4 py-3">מספר</th>
                  <th className="px-4 py-3">תאריך</th>
                  <th className="px-4 py-3">סכום</th>
                  <th className="px-4 py-3">סטטוס</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_ORDERS.slice(0, 3).map((order) => (
                  <tr key={order.id} className="border-b hover:bg-gray-50 cursor-pointer" onClick={() => navigateTo('order-details', { order })}>
                    <td className="px-4 py-3 font-medium text-blue-600">{order.id}</td>
                    <td className="px-4 py-3">{order.date}</td>
                    <td className="px-4 py-3">₪{order.total.toLocaleString()}</td>
                    <td className="px-4 py-3"><Badge status={order.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <div className="space-y-6">
        <Card className="bg-gradient-to-br from-yellow-400 to-amber-500 text-gray-900 border-none">
          <h3 className="text-lg font-bold mb-2">תובנות AI</h3>
          <p className="text-amber-900 text-sm mb-4">זיהיתי חריגה של 15% בצריכת כפפות במחלקת מיון.</p>
          <div className="h-32 bg-white/20 rounded-lg p-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={[{v:10}, {v:15}, {v:12}, {v:25}, {v:30}, {v:45}]}>
                <Line type="monotone" dataKey="v" stroke="#78350f" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <h3 className="text-lg font-bold mb-4">הודעות מערכת</h3>
          <div className="space-y-4">
            <div className="flex gap-3 items-start">
              <div className="w-2 h-2 mt-2 bg-red-500 rounded-full shrink-0" />
              <div><p className="text-sm font-medium">עדכון מחירון תרופות</p><p className="text-xs text-gray-500">נכנס לתוקף ב-01/02/2026</p></div>
            </div>
            <div className="flex gap-3 items-start">
              <div className="w-2 h-2 mt-2 bg-blue-500 rounded-full shrink-0" />
              <div><p className="text-sm font-medium">הסכם מסגרת חדש אושר</p><p className="text-xs text-gray-500">מספר AGR-2025-999</p></div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  </div>
);

// 3. Catalog (List) - UPDATED with Filters
const Catalog = ({ addToCart, navigateTo }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: 'all',
    supplier: 'all',
    inStockOnly: false,
    minPrice: '',
    maxPrice: ''
  });

  // Extract unique values for filter dropdowns
  const uniqueCategories = useMemo(() => ['all', ...new Set(MOCK_PRODUCTS.map(p => p.category))], []);
  const uniqueSuppliers = useMemo(() => ['all', ...new Set(MOCK_PRODUCTS.map(p => p.supplier))], []);

  // Filter Logic
  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           product.sku.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filters.category === 'all' || product.category === filters.category;
      const matchesSupplier = filters.supplier === 'all' || product.supplier === filters.supplier;
      const matchesStock = !filters.inStockOnly || product.stock > 0;
      const matchesMinPrice = filters.minPrice === '' || product.price >= Number(filters.minPrice);
      const matchesMaxPrice = filters.maxPrice === '' || product.price <= Number(filters.maxPrice);

      return matchesSearch && matchesCategory && matchesSupplier && matchesStock && matchesMinPrice && matchesMaxPrice;
    });
  }, [searchTerm, filters]);

  const clearFilters = () => {
    setFilters({ category: 'all', supplier: 'all', inStockOnly: false, minPrice: '', maxPrice: '' });
    setSearchTerm("");
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-2xl font-bold">קטלוג מוצרים ({filteredProducts.length})</h2>
        <div className="flex gap-2 w-full md:w-auto">
           <div className="relative flex-1 md:w-80">
             <input 
              className="border border-gray-300 rounded-lg pl-4 pr-10 py-2 w-full focus:ring-2 focus:ring-blue-500 outline-none" 
              placeholder="חיפוש לפי שם או מק״ט..." 
              value={searchTerm} 
              onChange={e => setSearchTerm(e.target.value)} 
             />
             <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
           </div>
           <Button variant={showFilters ? 'primary' : 'secondary'} onClick={() => setShowFilters(!showFilters)}>
             <Filter size={20} />
             <span className="hidden md:inline">סינון</span>
           </Button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Filter Sidebar */}
        {showFilters && (
          <Card className="w-full lg:w-64 h-fit space-y-6 flex-shrink-0 animate-slideDown">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-gray-700 flex items-center gap-2"><Sliders size={18} /> מסננים</h3>
              <button onClick={clearFilters} className="text-xs text-blue-600 hover:underline">נקה הכל</button>
            </div>
            
            <div className="space-y-4">
              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">קטגוריה</label>
                <select 
                  className="w-full border rounded-md p-2 text-sm"
                  value={filters.category}
                  onChange={e => setFilters({...filters, category: e.target.value})}
                >
                  {uniqueCategories.map(c => <option key={c} value={c}>{c === 'all' ? 'כל הקטגוריות' : c}</option>)}
                </select>
              </div>

              {/* Supplier */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ספק</label>
                <select 
                  className="w-full border rounded-md p-2 text-sm"
                  value={filters.supplier}
                  onChange={e => setFilters({...filters, supplier: e.target.value})}
                >
                  {uniqueSuppliers.map(s => <option key={s} value={s}>{s === 'all' ? 'כל הספקים' : s}</option>)}
                </select>
              </div>

              {/* Price Range */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">טווח מחירים (₪)</label>
                <div className="flex gap-2">
                  <input 
                    type="number" 
                    placeholder="מ-" 
                    className="w-full border rounded-md p-2 text-sm"
                    value={filters.minPrice}
                    onChange={e => setFilters({...filters, minPrice: e.target.value})}
                  />
                  <input 
                    type="number" 
                    placeholder="עד" 
                    className="w-full border rounded-md p-2 text-sm"
                    value={filters.maxPrice}
                    onChange={e => setFilters({...filters, maxPrice: e.target.value})}
                  />
                </div>
              </div>

              {/* Stock Checkbox */}
              <div className="flex items-center gap-2">
                <input 
                  type="checkbox" 
                  id="inStock" 
                  checked={filters.inStockOnly}
                  onChange={e => setFilters({...filters, inStockOnly: e.target.checked})}
                  className="rounded text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="inStock" className="text-sm text-gray-700 cursor-pointer select-none">הצג רק במלאי</label>
              </div>
            </div>
          </Card>
        )}

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 rounded-xl border border-dashed border-gray-300">
              <Package size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 font-medium">לא נמצאו מוצרים התואמים את הסינון</p>
              <button onClick={clearFilters} className="text-blue-600 mt-2 text-sm hover:underline">נקה מסננים</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <Card key={product.id} className="hover:shadow-lg transition-all group flex flex-col">
                  <div className="cursor-pointer flex-1" onClick={() => navigateTo('product-details', { product })}>
                    <div className="flex justify-between items-start mb-4">
                      <div className="text-4xl bg-gray-50 p-4 rounded-xl group-hover:bg-blue-50 transition-colors">{product.image}</div>
                      {product.stock === 0 ? (
                        <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-bold">אזל במלאי</span>
                      ) : (
                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">במלאי: {product.stock}</span>
                      )}
                    </div>
                    <h3 className="font-bold text-lg mb-1">{product.name}</h3>
                    <div className="flex justify-between items-center text-sm text-gray-500 mb-2">
                       <span>{product.sku}</span>
                       <span className="bg-gray-100 px-2 py-0.5 rounded text-xs">{product.category}</span>
                    </div>
                    <p className="text-xs text-gray-400 mb-4">ספק: {product.supplier}</p>
                  </div>
                  <div className="flex justify-between items-end border-t pt-4 mt-auto">
                    <div>
                      <span className="text-xs text-gray-500 block">מחיר יחידה</span>
                      <span className="text-xl font-bold text-blue-600">₪{product.price.toFixed(2)}</span>
                    </div>
                    <Button 
                      size="sm" 
                      onClick={() => addToCart(product)} 
                      disabled={product.stock === 0}
                      className={product.stock === 0 ? "opacity-50 cursor-not-allowed bg-gray-300" : ""}
                    >
                      <Plus size={16} /> הוסף
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ... existing ProductDetails, OrdersList, OrderDetails, AgreementsList, AgreementDetails, MinMaxManagement, PriceQuotes, Cart, Profile, Support, Analytics, ChatBot, SarelFullSystem ...

// 4. Product Details (Child Screen)
const ProductDetails = ({ product, addToCart, navigateTo }) => (
  <div className="space-y-6 animate-fadeIn">
    <Button variant="ghost" onClick={() => navigateTo('catalog')}><ChevronRight size={20} /> חזרה לקטלוג</Button>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Card className="flex items-center justify-center bg-gray-50 h-96">
        <div className="text-9xl">{product.image}</div>
      </Card>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          <div className="flex gap-4 text-sm text-gray-500">
            <span>מק"ט שראל: {product.sku}</span>
            <span>מק"ט לקוח: {product.skuClient}</span>
            <span>ספק: {product.supplier}</span>
          </div>
        </div>
        <div className="text-gray-700">{product.description}</div>
        <div className="border-t border-b py-4 space-y-2">
          <div className="flex justify-between"><span>מחיר יחידה</span><span className="font-bold">₪{product.price}</span></div>
          <div className="flex justify-between"><span>מלאי זמין</span><span className="text-green-600 font-bold">{product.stock} יח'</span></div>
        </div>
        <div className="flex gap-4">
          <Button className="flex-1 h-12 text-lg" onClick={() => addToCart(product)}><ShoppingCart className="ml-2" /> הוסף לסל</Button>
          <Button variant="secondary" className="h-12"><FileText className="ml-2" /> הוסף להסכם</Button>
        </div>
      </div>
    </div>
  </div>
);

// 5. Orders List
const OrdersList = ({ navigateTo }) => (
  <div className="space-y-6 animate-fadeIn">
    <div className="flex justify-between items-center">
      <h2 className="text-2xl font-bold">היסטוריית הזמנות</h2>
      <Button><Download size={20} /> ייצוא לאקסל</Button>
    </div>
    <Card className="overflow-hidden">
      <table className="w-full text-right">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="p-4">מספר הזמנה</th>
            <th className="p-4">תאריך</th>
            <th className="p-4">בית חולים</th>
            <th className="p-4">פריטים</th>
            <th className="p-4">סכום כולל</th>
            <th className="p-4">סטטוס</th>
            <th className="p-4">פעולות</th>
          </tr>
        </thead>
        <tbody>
          {MOCK_ORDERS.map(order => (
            <tr key={order.id} className="border-b hover:bg-gray-50">
              <td className="p-4 font-bold text-blue-600 cursor-pointer" onClick={() => navigateTo('order-details', { order })}>{order.id}</td>
              <td className="p-4">{order.date}</td>
              <td className="p-4">{order.hospital}</td>
              <td className="p-4">{order.itemsCount}</td>
              <td className="p-4">{formatCurrency(order.total)}</td>
              <td className="p-4"><Badge status={order.status} /></td>
              <td className="p-4 flex gap-2">
                <Button variant="ghost" size="sm" onClick={() => navigateTo('order-details', { order })}><FileText size={16} /></Button>
                {order.status === 'Draft' && <Button variant="ghost" size="sm" className="text-red-500"><Trash2 size={16} /></Button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  </div>
);

// 6. Order Details (Child Screen)
const OrderDetails = ({ order, navigateTo }) => {
  if (!order) return <div>שגיאה: הזמנה לא נמצאה</div>;
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => navigateTo('orders')}><ChevronRight size={20} /> חזרה להזמנות</Button>
        <h2 className="text-2xl font-bold">הזמנה {order.id}</h2>
        <Badge status={order.status} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <h3 className="font-bold mb-4">פריטים בהזמנה</h3>
            <table className="w-full text-sm">
              <thead className="bg-gray-50"><tr><th className="p-2 text-right">מק"ט</th><th className="p-2 text-right">שם</th><th className="p-2 text-right">כמות</th><th className="p-2 text-right">מחיר</th><th className="p-2 text-right">סה"כ</th></tr></thead>
              <tbody>
                {order.lines.map((line, idx) => (
                  <tr key={idx} className="border-b">
                    <td className="p-2">{line.sku}</td>
                    <td className="p-2">{line.name}</td>
                    <td className="p-2">{line.qty}</td>
                    <td className="p-2">{formatCurrency(line.price)}</td>
                    <td className="p-2 font-bold">{formatCurrency(line.price * line.qty)}</td>
                  </tr>
                ))}
                {order.lines.length === 0 && <tr><td colSpan="5" className="p-4 text-center text-gray-500">אין פריטים להצגה</td></tr>}
              </tbody>
            </table>
          </Card>
          
          <Card>
            <h3 className="font-bold mb-4">מעקב סטטוס (Timeline)</h3>
            <div className="space-y-4">
              {order.timeline.map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className={`flex flex-col items-center`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step.active ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-400'}`}>
                      {step.active ? <CheckCircle size={16} /> : <Clock size={16} />}
                    </div>
                    {i < order.timeline.length - 1 && <div className={`w-0.5 h-full my-1 ${step.active ? 'bg-blue-600' : 'bg-gray-200'}`} />}
                  </div>
                  <div>
                    <p className="font-medium">{step.status}</p>
                    <p className="text-sm text-gray-500">{step.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <h3 className="font-bold mb-4">פרטי התקשרות</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span>בית חולים:</span><span className="font-medium">{order.hospital}</span></div>
              <div className="flex justify-between"><span>תאריך הזמנה:</span><span className="font-medium">{order.date}</span></div>
              <div className="flex justify-between"><span>סה"כ לתשלום:</span><span className="font-bold text-lg text-blue-600">{formatCurrency(order.total)}</span></div>
            </div>
            <div className="mt-6 flex gap-2">
              <Button className="flex-1" variant="secondary"><Printer size={16} /> הדפס</Button>
              {order.status === 'Draft' && <Button className="flex-1">שלח לאישור</Button>}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

// 7. Agreements List
const AgreementsList = ({ navigateTo }) => (
  <div className="space-y-6 animate-fadeIn">
    <div className="flex justify-between items-center">
      <h2 className="text-2xl font-bold">הסכמים תקציביים</h2>
      <Button onClick={() => navigateTo('create-agreement')}><Plus size={20} /> הסכם חדש</Button>
    </div>
    <div className="grid grid-cols-1 gap-4">
      {MOCK_AGREEMENTS.map(agreement => {
        const percent = (agreement.used / (agreement.budget || 1)) * 100;
        return (
          <Card key={agreement.id} className="cursor-pointer hover:border-blue-300" onClick={() => navigateTo('agreement-details', { agreement })}>
            <div className="flex flex-col md:flex-row justify-between gap-6">
              <div className="flex-1">
                <div className="flex justify-between mb-2">
                  <h3 className="text-lg font-bold text-blue-800">{agreement.name}</h3>
                  <div className="flex gap-2"><Badge status={agreement.type} /><Badge status={agreement.status} /></div>
                </div>
                <div className="text-sm text-gray-500 mb-4 flex gap-4">
                  <span>מספר: {agreement.id}</span>
                  <span>בתוקף עד: {agreement.validUntil}</span>
                </div>
                {agreement.type === 'Budgetary' && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm"><span>ניצול תקציב</span><span className="font-bold">{percent.toFixed(1)}%</span></div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className={`h-2.5 rounded-full ${percent > 90 ? 'bg-red-500' : 'bg-blue-600'}`} style={{ width: `${percent}%` }}></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500"><span>נוצל: {formatCurrency(agreement.used)}</span><span>מסגרת: {formatCurrency(agreement.budget)}</span></div>
                  </div>
                )}
              </div>
              <div className="flex items-center"><ChevronLeft className="text-gray-400" /></div>
            </div>
          </Card>
        );
      })}
    </div>
  </div>
);

// 8. Agreement Details (Child Screen)
const AgreementDetails = ({ agreement, navigateTo }) => {
  if (!agreement) return <div>שגיאה</div>;
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => navigateTo('agreements')}><ChevronRight size={20} /> חזרה להסכמים</Button>
        <h2 className="text-2xl font-bold">הסכם: {agreement.id}</h2>
      </div>
      
      <Card>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
          <div><p className="text-sm text-gray-500">שם הסכם</p><p className="font-bold">{agreement.name}</p></div>
          <div><p className="text-sm text-gray-500">סוג</p><p>{agreement.type}</p></div>
          <div><p className="text-sm text-gray-500">תוקף</p><p>{agreement.validUntil}</p></div>
          <div><p className="text-sm text-gray-500">תקציב כולל</p><p className="font-bold">{formatCurrency(agreement.budget)}</p></div>
        </div>
      </Card>

      <Card>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold">שורות הסכם (פריטים)</h3>
          <Button size="sm" variant="secondary"><Plus size={16} /> הוסף פריט</Button>
        </div>
        <table className="w-full text-right text-sm">
          <thead className="bg-gray-50"><tr><th className="p-3">מק"ט</th><th className="p-3">שם</th><th className="p-3">מחיר הסכם</th><th className="p-3">מכסה</th><th className="p-3">נוצל</th><th className="p-3">סטטוס</th></tr></thead>
          <tbody>
            {agreement.lines.map((line, idx) => (
              <tr key={idx} className="border-b">
                <td className="p-3">{line.sku}</td>
                <td className="p-3">{line.name}</td>
                <td className="p-3">{formatCurrency(line.price)}</td>
                <td className="p-3">{line.quota}</td>
                <td className="p-3">{line.used}</td>
                <td className="p-3">{line.used >= line.quota ? <span className="text-red-500">מוצה</span> : <span className="text-green-500">פעיל</span>}</td>
              </tr>
            ))}
            {agreement.lines.length === 0 && <tr><td colSpan="6" className="p-4 text-center">אין שורות להצגה</td></tr>}
          </tbody>
        </table>
      </Card>

      <div className="flex justify-end gap-2">
         <Button variant="danger">מחיקת הסכם</Button>
         <Button variant="secondary">הדפס הסכם</Button>
         <Button onClick={() => navigateTo('approve-agreement', { agreement })}>שלח לאישור</Button>
      </div>
    </div>
  );
};

// 9. MinMax Management
const MinMaxManagement = () => (
  <div className="space-y-6 animate-fadeIn">
    <div className="flex justify-between items-center">
      <h2 className="text-2xl font-bold">ניהול מינמקס (מלאי)</h2>
      <Button variant="secondary"><Download size={20} /> ייצוא/ייבוא</Button>
    </div>
    <Card>
      <div className="flex gap-4 mb-6">
        <select className="border rounded-md px-3 py-2"><option>כל המחסנים</option><option>חדר ניתוח</option><option>מיון</option></select>
        <input className="border rounded-md px-3 py-2 w-64" placeholder="חיפוש פריט..." />
      </div>
      <table className="w-full text-right text-sm">
        <thead className="bg-gray-50"><tr><th className="p-3">מק"ט</th><th className="p-3">שם</th><th className="p-3">מחסן</th><th className="p-3">מינימום</th><th className="p-3">מקסימום</th><th className="p-3">מלאי נוכחי</th><th className="p-3">המלצה</th><th className="p-3">פעולה</th></tr></thead>
        <tbody>
          {MOCK_MINMAX.map((item, idx) => (
             <tr key={idx} className="border-b hover:bg-gray-50">
               <td className="p-3">{item.sku}</td>
               <td className="p-3">{item.name}</td>
               <td className="p-3">{item.warehouse}</td>
               <td className="p-3"><input type="number" className="w-16 border rounded px-1" defaultValue={item.min} /></td>
               <td className="p-3"><input type="number" className="w-16 border rounded px-1" defaultValue={item.max} /></td>
               <td className="p-3 font-bold">{item.current}</td>
               <td className="p-3 text-blue-600 font-bold">{item.recommended > 0 ? item.recommended : '-'}</td>
               <td className="p-3"><Button size="sm" variant="secondary">עדכן</Button></td>
             </tr>
          ))}
        </tbody>
      </table>
    </Card>
  </div>
);

// 10. Price Quotes
const PriceQuotes = ({ navigateTo }) => (
  <div className="space-y-6 animate-fadeIn">
    <div className="flex justify-between items-center">
      <h2 className="text-2xl font-bold">הצעות מחיר</h2>
      <Button><Plus size={20} /> בקשה חדשה</Button>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {MOCK_QUOTES.map(quote => (
        <Card key={quote.id}>
          <div className="flex justify-between items-start mb-4">
            <div><h3 className="font-bold text-lg">{quote.id}</h3><p className="text-sm text-gray-500">{quote.supplier}</p></div>
            <Badge status={quote.status} />
          </div>
          <div className="flex justify-between items-end">
            <div><p className="text-xs text-gray-500">תאריך</p><p className="font-medium">{quote.date}</p></div>
            <div className="text-left"><p className="text-xs text-gray-500">סה"כ</p><p className="font-bold text-blue-600 text-lg">{formatCurrency(quote.total)}</p></div>
          </div>
          <Button variant="secondary" className="w-full mt-4" size="sm">צפה בפרטים</Button>
        </Card>
      ))}
    </div>
  </div>
);

// 11. Cart
const Cart = ({ items, removeFromCart, placeOrder }) => {
  const total = items.reduce((sum, item) => sum + item.price, 0);
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
      <h2 className="text-2xl font-bold">עגלת קניות ({items.length})</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          {items.map((item, idx) => (
            <Card key={idx} className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center text-2xl">{item.image}</div>
                <div><h4 className="font-bold">{item.name}</h4><p className="text-sm text-gray-500">{item.sku}</p></div>
              </div>
              <div className="flex items-center gap-6">
                <span className="font-bold">{formatCurrency(item.price)}</span>
                <button onClick={() => removeFromCart(idx)} className="text-red-500 hover:bg-red-50 p-2 rounded-full"><X size={20} /></button>
              </div>
            </Card>
          ))}
          {items.length === 0 && <Card className="text-center py-12"><ShoppingCart size={48} className="mx-auto text-gray-300 mb-4" /><p className="text-gray-500">העגלה ריקה</p></Card>}
        </div>
        <div>
          <Card>
            <h3 className="text-lg font-bold mb-4">סיכום</h3>
            <div className="space-y-2 text-sm border-b pb-4 mb-4">
              <div className="flex justify-between"><span className="text-gray-600">ביניים</span><span>{formatCurrency(total)}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">מע״מ</span><span>{formatCurrency(total * 0.17)}</span></div>
            </div>
            <div className="flex justify-between text-lg font-bold mb-6"><span>סה״כ</span><span>{formatCurrency(total * 1.17)}</span></div>
            <Button className="w-full" disabled={items.length === 0} onClick={placeOrder}>בצע הזמנה</Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

// 12. User Profile
const Profile = () => (
  <div className="max-w-2xl mx-auto space-y-6 animate-fadeIn">
    <h2 className="text-2xl font-bold">הגדרות משתמש</h2>
    <Card className="flex items-center gap-6">
      <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-600"><User size={40} /></div>
      <div>
        <h3 className="text-xl font-bold">{MOCK_USER.name}</h3>
        <p className="text-gray-600">{MOCK_USER.role}</p>
        <p className="text-gray-500 text-sm">{MOCK_USER.email}</p>
      </div>
    </Card>
    <Card>
      <h3 className="font-bold mb-4">הקשר עבודה (Context)</h3>
      <div className="space-y-4">
        <div><label className="block text-sm font-medium mb-1">בית חולים פעיל</label><select className="w-full border rounded-md px-3 py-2"><option>{MOCK_USER.hospital}</option><option>בית חולים וולפסון</option></select></div>
        <div><label className="block text-sm font-medium mb-1">מחלקה/מחסן</label><select className="w-full border rounded-md px-3 py-2"><option>{MOCK_USER.department}</option><option>בית מרקחת</option></select></div>
        <Button className="w-full mt-2">שמור שינויים</Button>
      </div>
    </Card>
  </div>
);

// 13. Support
const Support = () => (
    <div className="space-y-6 animate-fadeIn">
        <h2 className="text-2xl font-bold">מרכז תמיכה וקריאות שירות</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
                <h3 className="text-lg font-bold mb-4">פתיחת קריאה חדשה</h3>
                <form className="space-y-4">
                    <div><label className="block text-sm font-medium text-gray-700">נושא</label><input type="text" className="mt-1 block w-full px-3 py-2 border rounded-md" /></div>
                    <div><label className="block text-sm font-medium text-gray-700">דחיפות</label><select className="mt-1 block w-full px-3 py-2 border rounded-md"><option>רגילה</option><option>גבוהה</option></select></div>
                    <div><label className="block text-sm font-medium text-gray-700">תיאור התקלה</label><textarea rows="4" className="mt-1 block w-full px-3 py-2 border rounded-md"></textarea></div>
                    <Button className="w-full">שלח קריאה</Button>
                </form>
            </Card>
            <div className="space-y-6">
                <Card>
                    <h3 className="text-lg font-bold mb-2">מוקד תמיכה טלפוני</h3>
                    <p className="text-gray-600 mb-4">08:00-17:00</p>
                    <div className="text-3xl font-bold text-blue-600">09-8922000</div>
                </Card>
            </div>
        </div>
    </div>
);

// 14. Analytics (Full Implementation)
const Analytics = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header & Controls */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">דוחות ו-BI</h2>
          <p className="text-gray-500">תמונת מצב רכש, תקציב ולוגיסטיקה</p>
        </div>
        <div className="flex gap-2">
           <Button variant="secondary" size="sm"><Calendar size={16} /> טווח תאריכים</Button>
           <Button variant="secondary" size="sm"><Download size={16} /> ייצוא דוח</Button>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-none">
           <p className="text-indigo-100 text-sm mb-1">סה״כ רכש (YTD)</p>
           <h3 className="text-3xl font-bold">₪4,250,000</h3>
           <div className="mt-4 flex items-center gap-2 text-indigo-100 text-sm">
             <TrendingUp size={16} />
             <span>עלייה של 12% מהשנה שעברה</span>
           </div>
        </Card>
        <Card>
           <p className="text-gray-500 text-sm mb-1">חריגות תקציב</p>
           <h3 className="text-3xl font-bold text-red-600">2</h3>
           <div className="mt-4 text-sm text-gray-500">
             2 הסכמים מעל 95% ניצול
           </div>
        </Card>
         <Card>
           <p className="text-gray-500 text-sm mb-1">הזמנות פתוחות</p>
           <h3 className="text-3xl font-bold text-blue-600">12</h3>
           <div className="mt-4 text-sm text-gray-500">
             זמן אספקה ממוצע: 3.2 ימים
           </div>
        </Card>
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {/* Monthly Spend Trend */}
         <Card className="lg:col-span-2 h-96">
            <h3 className="font-bold text-lg mb-6">מגמת ניצול תקציב חודשי (תכנון מול ביצוע)</h3>
            <ResponsiveContainer width="100%" height="85%">
              <BarChart data={CHART_DATA_BUDGET}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <RechartsTooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                  formatter={(value) => `₪${value.toLocaleString()}`}
                />
                <Legend />
                <Bar dataKey="budget" name="תקציב מתוכנן" fill="#E5E7EB" radius={[4, 4, 0, 0]} />
                <Bar dataKey="actual" name="בפועל" fill="#4F46E5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
         </Card>

         {/* Category Distribution */}
         <Card className="h-80">
            <h3 className="font-bold text-lg mb-4">התפלגות רכש לפי קטגוריה</h3>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={CHART_DATA_CATEGORIES}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {CHART_DATA_CATEGORIES.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip formatter={(value) => `₪${value.toLocaleString()}`} />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
         </Card>

         {/* Order Status Breakdown */}
         <Card className="h-80">
            <h3 className="font-bold text-lg mb-4">סטטוס הזמנות פעילות</h3>
             <ResponsiveContainer width="100%" height="90%">
              <BarChart data={CHART_DATA_ORDERS} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={50} />
                <RechartsTooltip />
                <Bar dataKey="value" name="כמות הזמנות" radius={[0, 4, 4, 0]} barSize={30}>
                  {CHART_DATA_ORDERS.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
         </Card>
      </div>
    </div>
  );
};

// 15. ChatBot Component
const ChatBot = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([{ type: 'bot', text: 'שלום! אני הבוט החכם של שראל.' }]);
  const [input, setInput] = useState("");
  if (!isOpen) return null;
  return (
    <div className="fixed bottom-20 left-4 w-80 bg-white rounded-2xl shadow-2xl border flex flex-col z-50 h-96">
      <div className="bg-blue-600 p-4 flex justify-between text-white rounded-t-2xl"><span className="font-bold">צ׳אט שירות</span><button onClick={onClose}><X size={20} /></button></div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">{messages.map((m,i) => <div key={i} className={`p-2 rounded-lg text-sm ${m.type==='user'?'bg-blue-600 text-white self-end':'bg-white text-gray-800'}`}>{m.text}</div>)}</div>
      <div className="p-3 bg-white border-t flex gap-2"><input className="flex-1 border rounded px-2" value={input} onChange={e=>setInput(e.target.value)} /><button onClick={()=>{setMessages([...messages,{type:'user',text:input}]);setInput('')}} className="bg-blue-600 text-white p-2 rounded"><Send size={16} /></button></div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---

export default function SarelFullSystem() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [screenParams, setScreenParams] = useState({}); // To pass data between screens (Drill-down)
  const [isSidebarOpen, setSidebarOpen] = useState(false); // Mobile sidebar
  const [cart, setCart] = useState([]);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // --- NAVIGATION LOGIC ---
  const navigateTo = (screen, params = {}) => {
    setScreenParams(params);
    setActiveScreen(screen);
    if (window.innerWidth < 1024) setSidebarOpen(false); // Close sidebar on mobile nav
  };

  // --- CART LOGIC ---
  const addToCart = (product) => setCart([...cart, product]);
  const removeFromCart = (index) => setCart(cart.filter((_, i) => i !== index));
  const placeOrder = () => { alert("הזמנה בוצעה!"); setCart([]); navigateTo('dashboard'); };

  // --- RENDER SCREEN SWITCH ---
  const renderScreen = () => {
    switch(activeScreen) {
      // Main Screens
      case 'dashboard': return <Dashboard navigateTo={navigateTo} />;
      case 'catalog': return <Catalog addToCart={addToCart} navigateTo={navigateTo} />;
      case 'cart': return <Cart items={cart} removeFromCart={removeFromCart} placeOrder={placeOrder} />;
      case 'orders': return <OrdersList navigateTo={navigateTo} />;
      case 'agreements': return <AgreementsList navigateTo={navigateTo} />;
      case 'minmax': return <MinMaxManagement />;
      case 'quotes': return <PriceQuotes navigateTo={navigateTo} />;
      case 'analytics': return <Analytics />;
      case 'support': return <Support />;
      case 'profile': return <Profile />;
      
      // Child Screens (Drill-down)
      case 'order-details': return <OrderDetails order={screenParams.order} navigateTo={navigateTo} />;
      case 'product-details': return <ProductDetails product={screenParams.product} addToCart={addToCart} navigateTo={navigateTo} />;
      case 'agreement-details': return <AgreementDetails agreement={screenParams.agreement} navigateTo={navigateTo} />;
      case 'create-agreement': return <div className="p-8 text-center"><h2 className="text-xl">טופס יצירת הסכם חדש (Placeholder)</h2><Button className="mt-4" onClick={()=>navigateTo('agreements')}>חזרה</Button></div>;
      case 'approve-agreement': return <div className="p-8 text-center"><h2 className="text-xl">מסך אישור הסכם (Placeholder)</h2><Button className="mt-4" onClick={()=>navigateTo('agreements')}>חזרה</Button></div>;
      
      default: return <Dashboard navigateTo={navigateTo} />;
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'דף הבית', icon: Home },
    { id: 'catalog', label: 'קטלוג ורכש', icon: Search },
    { id: 'cart', label: 'עגלת קניות', icon: ShoppingCart, count: cart.length },
    { id: 'orders', label: 'הזמנות', icon: Truck },
    { id: 'agreements', label: 'הסכמים', icon: FileText },
    { id: 'minmax', label: 'מלאי מינמקס', icon: BarChart2 },
    { id: 'quotes', label: 'הצעות מחיר', icon: DollarSign },
    { id: 'analytics', label: 'דוחות ו-BI', icon: Activity },
    { id: 'support', label: 'תמיכה', icon: HelpCircle },
  ];

  if (!isLoggedIn) return <LoginScreen onLogin={() => setIsLoggedIn(true)} />;

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden" dir="rtl">
      {/* Mobile Backdrop */}
      {isSidebarOpen && <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 right-0 z-40 w-64 bg-white border-l transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'} lg:translate-x-0 lg:static lg:inset-auto lg:flex lg:flex-col lg:shrink-0`}>
        <div className="h-16 flex items-center justify-between px-6 border-b"><div className="flex items-center gap-2 font-bold text-xl text-blue-700"><Package /><span>שראל</span></div><button className="lg:hidden" onClick={() => setSidebarOpen(false)}><X size={24} /></button></div>
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          {navItems.map(item => (
            <button key={item.id} onClick={() => navigateTo(item.id)} className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm transition-colors ${activeScreen === item.id || (activeScreen.startsWith(item.id.slice(0,4))) ? 'bg-blue-50 text-blue-700 font-bold' : 'text-gray-600 hover:bg-gray-50'}`}>
              <div className="flex items-center gap-3"><item.icon size={20} /><span>{item.label}</span></div>
              {item.count > 0 && <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">{item.count}</span>}
            </button>
          ))}
        </div>
        <div className="p-4 border-t">
          <button onClick={() => navigateTo('profile')} className="w-full flex items-center gap-3 bg-gray-50 p-3 rounded-xl mb-2 hover:bg-gray-100">
            <div className="bg-blue-100 p-2 rounded-full text-blue-600"><User size={20} /></div>
            <div className="text-right overflow-hidden"><p className="text-sm font-bold truncate">{MOCK_USER.name}</p><p className="text-xs text-gray-500 truncate">{MOCK_USER.hospital}</p></div>
          </button>
          <button onClick={() => setIsLoggedIn(false)} className="w-full flex items-center gap-2 text-gray-500 hover:text-red-600 px-2 py-2 text-sm"><LogOut size={16} /> יציאה</button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-0">
        <header className="h-16 bg-white border-b flex items-center justify-between px-4 lg:px-8 sticky top-0 z-20">
          <button className="lg:hidden p-2 text-gray-600" onClick={() => setSidebarOpen(true)}><Menu size={24} /></button>
          <div className="hidden md:flex items-center gap-2 text-sm text-gray-500"><span>בית חולים:</span><span className="font-bold text-gray-800">{MOCK_USER.hospital}</span></div>
          <div className="flex items-center gap-4"><button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full"><Bell size={20} /><span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span></button></div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-7xl mx-auto pb-20 lg:pb-0">
            {renderScreen()}
          </div>
        </main>
      </div>

      <button onClick={() => setIsChatOpen(true)} className="fixed bottom-6 left-6 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700 z-40"><MessageSquare size={28} /></button>
      <ChatBot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}