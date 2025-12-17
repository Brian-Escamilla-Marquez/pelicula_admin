import React, { useState, useEffect } from 'react';
import AdminLayout from '../components/Layout/AdminLayout';
import { adminServices } from '../services/adminApi';
import { Wine, Users, ShoppingCart, DollarSign, ArrowUpRight } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState({ p: 0, u: 0, s: 0, r: 0 });

  useEffect(() => {
    const load = async () => {
      try {
        const [p, u, s] = await Promise.all([
          adminServices.getProducts(),
          adminServices.getUsers(),
          adminServices.getSales()
        ]);
        const rev = s.data.reduce((acc, c) => acc + parseFloat(c.total), 0);
        setStats({ p: p.data.length, u: u.data.length, s: s.data.length, r: rev });
      } catch (e) { console.error(e); }
    };
    load();
  }, []);

  return (
    <AdminLayout>
      <section className="space-y-8">
        {/* Banner de Bienvenida */}
        <div className="relative overflow-hidden rounded-[2rem] p-10 bg-gradient-to-br from-elixir-gold/20 to-transparent border border-elixir-gold/20">
          <h2 className="text-4xl font-serif text-white italic">Panel de Control</h2>
          <p className="text-gray-400 mt-2 max-w-md text-sm">Bienvenido a la gestión de alta gama de ElixirApp. Supervisa tu inventario y ventas exclusivas aquí.</p>
        </div>

        {/* Rejilla Asimétrica */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Tarjeta Grande de Ingresos */}
          <div className="md:col-span-2 glass-panel gold-border-glow p-10 rounded-[2rem] flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className="text-xs tracking-[0.3em] text-gray-500 font-bold">RECAUDACIÓN TOTAL</span>
              <DollarSign className="text-elixir-gold" size={32} />
            </div>
            <div>
              <p className="text-6xl font-serif text-white tracking-tighter">${stats.r.toLocaleString()}</p>
              <div className="flex items-center gap-2 text-green-500 mt-4 text-sm font-bold">
                <ArrowUpRight size={16} /> <span>+12.5% este mes</span>
              </div>
            </div>
          </div>

          {/* Tarjetas Pequeñas */}
          <div className="grid grid-rows-2 gap-6">
            <MiniCard icon={<Wine size={20}/>} label="PRODUCTOS" value={stats.p} />
            <MiniCard icon={<Users size={20}/>} label="CLIENTES" value={stats.u} />
          </div>
        </div>
      </section>
    </AdminLayout>
  );
}

const MiniCard = ({ icon, label, value }) => (
  <div className="glass-panel p-8 rounded-[2rem] flex items-center justify-between group hover:bg-white/5 transition-all">
    <div>
      <p className="text-[10px] tracking-widest text-gray-500 font-bold mb-1">{label}</p>
      <p className="text-3xl font-serif text-white italic">{value}</p>
    </div>
    <div className="text-elixir-gold opacity-40 group-hover:opacity-100 transition-opacity">
      {icon}
    </div>
  </div>
);