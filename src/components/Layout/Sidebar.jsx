import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Wine, Users, Receipt, LogOut } from 'lucide-react';

export default function Sidebar() {
  const navigate = useNavigate();

  const navs = [
    { to: '/dashboard', icon: <LayoutDashboard size={22}/>, label: 'Inicio' },
    { to: '/products', icon: <Wine size={22}/>, label: 'Bodega' },
    { to: '/users', icon: <Users size={22}/>, label: 'Socios' },
    { to: '/sales', icon: <Receipt size={22}/>, label: 'Ventas' },
  ];

  return (
    <div className="w-24 h-full glass-panel rounded-[3rem] flex flex-col items-center py-10 border border-white/5">
      <div className="mb-12">
        <div className="w-12 h-12 rounded-2xl bg-elixir-gold flex items-center justify-center shadow-lg shadow-yellow-900/40">
          <span className="text-black font-serif font-bold text-xl">E</span>
        </div>
      </div>

      <nav className="flex-1 space-y-8">
        {navs.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `
              relative group flex flex-col items-center gap-1 transition-all
              ${isActive ? 'text-elixir-gold' : 'text-gray-600 hover:text-gray-300'}
            `}
          >
            {item.icon}
            <span className="text-[8px] font-bold uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">
              {item.label}
            </span>
            {/* Indicador activo dot */}
            <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-elixir-gold opacity-0 group-data-[active]:opacity-100 transition-all"></div>
          </NavLink>
        ))}
      </nav>

      <button 
        onClick={() => { localStorage.clear(); navigate('/login'); }}
        className="text-red-500/50 hover:text-red-500 transition-colors p-4"
      >
        <LogOut size={22} />
      </button>
    </div>
  );
}