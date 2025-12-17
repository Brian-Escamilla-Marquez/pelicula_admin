import React from 'react';
import Sidebar from './Sidebar';

export default function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen p-4 lg:p-6 gap-6">
      {/* Sidebar Flotante */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>
      
      {/* Contenido Principal con bordes redondeados extremos */}
      <div className="flex-1 flex flex-col glass-panel rounded-[2.5rem] overflow-hidden border border-white/5">
        <header className="h-20 px-10 flex items-center justify-between border-b border-white/5 bg-white/2">
          <div className="lg:hidden italic font-serif text-elixir-gold text-xl">Elixir_Peliculas</div>
          <div className="flex items-center gap-4 ml-auto">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[10px] tracking-[0.4em] text-gray-500 uppercase font-bold">Bodega Online</span>
          </div>
        </header>

        <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}