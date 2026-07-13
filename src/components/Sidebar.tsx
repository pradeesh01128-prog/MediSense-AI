import React from 'react';
import { 
  LayoutDashboard, 
  Stethoscope, 
  Pill, 
  TrendingUp, 
  UserSquare2, 
  AlertOctagon, 
  UserCheck, 
  LogOut,
  Moon,
  Sun,
  Accessibility,
  Menu,
  X
} from 'lucide-react';
import { translations, LanguageCode } from '../translations';

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
  user: any;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  reducedMotion: boolean;
  onToggleMotion: () => void;
  onLogout: () => void;
  language?: LanguageCode;
}

export default function Sidebar({
  currentView,
  onViewChange,
  user,
  theme,
  onToggleTheme,
  reducedMotion,
  onToggleMotion,
  onLogout,
  language = 'en'
}: SidebarProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const t = translations[language];

  const menuItems = [
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
    { id: 'symptoms', label: t.symptomChecker, icon: Stethoscope },
    { id: 'medicines', label: t.medicineReminder, icon: Pill },
    { id: 'reports', label: t.healthReports, icon: TrendingUp },
    { id: 'doctors', label: t.findDoctors, icon: UserSquare2 },
    { id: 'emergency', label: t.emergencySos, icon: AlertOctagon, critical: true },
    { id: 'profile', label: t.profileSettings, icon: UserSquare2 },
    { id: 'admin', label: t.adminConsole, icon: UserCheck, adminOnly: true }
  ];

  return (
    <>
      {/* Mobile Top Nav */}
      <div className="md:hidden flex items-center justify-between bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 px-4 py-3 sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-gradient-to-tr from-sky-500 to-cyan-400 flex items-center justify-center text-white font-bold font-display text-sm">M</span>
          <span className="font-display font-bold text-slate-800 dark:text-slate-100 text-base">MediSense <span className="text-sky-500">AI</span></span>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-1.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Drawer */}
      <aside
        className={`fixed md:sticky top-0 left-0 h-full w-64 bg-white/80 dark:bg-slate-950/40 dark:backdrop-blur-xl border-r border-slate-100 dark:border-white/5 flex flex-col justify-between py-6 px-4 z-40 transition-transform duration-300 md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="space-y-6">
          {/* Logo */}
          <div className="hidden md:flex items-center gap-2.5 px-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white font-bold font-display text-base shadow-lg shadow-cyan-500/20">
              M
            </div>
            <span className="font-display font-bold text-slate-800 dark:text-slate-100 text-lg">
              MediSense <span className="text-cyan-400">AI</span>
            </span>
          </div>

          {/* User Brief card */}
          <div className="bg-sky-50/40 dark:bg-slate-900/40 border border-sky-100/30 dark:border-white/5 rounded-2xl p-3 flex items-center gap-3 backdrop-blur-md">
            <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-cyan-500/15 flex items-center justify-center font-bold text-sky-600 dark:text-cyan-400 font-display">
              {user?.name?.split(' ').map((n: string) => n[0]).join('') || 'AM'}
            </div>
            <div className="min-w-0">
              <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">{user?.name}</h4>
              <span className="text-[10px] text-sky-600 dark:text-cyan-400 font-mono font-bold tracking-wide">{user?.bloodType || 'A+'}</span>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isSelected = currentView === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => {
                    onViewChange(item.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                    isSelected
                      ? item.critical
                        ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/20'
                        : 'bg-gradient-to-r from-sky-500 to-cyan-500 dark:from-cyan-400 dark:to-blue-600 text-white dark:text-white shadow-md dark:shadow-cyan-500/20 border dark:border-cyan-400/30'
                      : item.critical
                        ? 'text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-slate-800 dark:hover:text-cyan-400'
                  }`}
                >
                  <Icon className="w-4.5 h-4.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Accessibility & Settings Controls */}
        <div className="space-y-3 pt-6 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between px-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>
              {language === 'ta' ? 'இரவுப் பார்வை' : language === 'hi' ? 'डार्क मोड' : language === 'te' ? 'డార్క్ మోడ్' : language === 'kn' ? 'ಡಾರ್ಕ್ ಮೋಡ್' : language === 'ml' ? 'ഡാർക്ക് മോഡ്' : 'Dark Mode'}
            </span>
            <button
              onClick={onToggleTheme}
              className="p-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-slate-600 dark:text-slate-300 transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          <div className="flex items-center justify-between px-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>
              {language === 'ta' ? 'அசைவைக் குறை' : language === 'hi' ? 'मोशन कम करें' : language === 'te' ? 'మందగించిన కదలిక' : language === 'kn' ? 'ಚಲನೆ ಕಡಿತಗೊಳಿಸು' : language === 'ml' ? 'ചലനം കുറയ്ക്കുക' : 'Reduced Motion'}
            </span>
            <button
              onClick={onToggleMotion}
              className={`p-1 rounded-lg transition-colors ${
                reducedMotion 
                  ? 'bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
              }`}
              title="Toggle animations speed"
            >
              <Accessibility className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2 text-xs font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all"
          >
            <LogOut className="w-4.5 h-4.5" />
            <span>
              {language === 'ta' ? 'வெளியேறு' : language === 'hi' ? 'साइन आउट' : language === 'te' ? 'సైన్ అవుట్' : language === 'kn' ? 'ಸೈನ್ ಔಟ್' : language === 'ml' ? 'സൈൻ ഔട്ട്' : 'Sign Out'}
            </span>
          </button>
        </div>
      </aside>

      {/* Backdrop overlay on mobile */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-30 md:hidden"
        />
      )}
    </>
  );
}
