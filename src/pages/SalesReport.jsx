import React, { useState, useEffect } from 'react';
import AdminLayout from '../components/Layout/AdminLayout';
import { adminServices } from '../services/adminApi';
import { Calendar, Receipt } from 'lucide-react';

export default function SalesReport() {
  const [sales, setSales] = useState([]);

  useEffect(() => { load(); }, []);
  const load = async () => { const res = await adminServices.getSales(); setSales(res.data); };

  return (
    <AdminLayout>
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-4xl font-serif italic text-white">Bodega de Ventas</h2>
          <p className="text-gray-600 text-[10px] tracking-[0.3em] uppercase mt-2">Control de transacciones Premium</p>
        </div>
        <div className="bg-elixir-gold/5 border border-elixir-gold/30 px-10 py-5 rounded-3xl">
          <span className="text-[9px] text-gray-500 block mb-1 font-bold tracking-widest uppercase">Total Facturado</span>
          <span className="text-elixir-gold font-serif text-3xl font-bold">
            ${sales.reduce((acc, s) => acc + parseFloat(s.total), 0).toLocaleString()}
          </span>
        </div>
      </div>

      <div className="bg-elixir-panel border border-elixir-border rounded-[3rem] overflow-hidden shadow-2xl">
        <table className="w-full text-left">
          <thead className="bg-white/5 border-b border-elixir-border text-[10px] tracking-[0.3em] text-elixir-gold font-bold uppercase">
            <tr>
              <th className="p-8">Referencia</th>
              <th className="p-8">Cliente</th>
              <th className="p-8">Licor</th>
              <th className="p-8">Cant.</th>
              <th className="p-8">Total</th>
              <th className="p-8">Fecha</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.03]">
            {sales.map(s => (
              <tr key={s.idTicket} className="hover:bg-white/[0.01] transition-colors">
                <td className="p-8 text-gray-600 font-mono text-xs">#{s.idTicket}</td>
                <td className="p-8 font-bold text-white">{s.usuario.nombreUsuario}</td>
                <td className="p-8 text-gray-400 italic text-sm">{s.producto.nombreproducto}</td>
                <td className="p-8 text-gray-500 font-bold">{s.cantidad}</td>
                <td className="p-8 text-elixir-gold font-bold text-lg">${s.total}</td>
                <td className="p-8">
                   <div className="flex items-center text-[10px] text-gray-600 uppercase tracking-widest font-bold">
                      <Calendar size={12} className="mr-2"/> {new Date(s.fechaCompra).toLocaleDateString()}
                   </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}