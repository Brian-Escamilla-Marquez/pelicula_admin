import React, { useState, useEffect } from 'react';
import AdminLayout from '../components/Layout/AdminLayout';
import { adminServices } from '../services/adminApi';
import { UserCheck, Trash2, Mail, Edit3, X } from 'lucide-react';

export default function UsersManagement() {
  const [users, setUsers] = useState([]);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ idUsuario: '', nombreUsuario: '', apellidoUsuario: '', correoUsuario: '', telefono: '', direccion: '' });

  useEffect(() => { load(); }, []);
  const load = async () => { 
    const res = await adminServices.getUsers(); 
    setUsers(res.data); 
  };

  const handleEdit = (u) => {
    setForm({ ...u });
    setModal(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      // Usamos el servicio de actualización que ya existe en adminApi (adaptado a Usuario)
      await adminServices.updateUser(form.idUsuario, form);
      setModal(false);
      load();
    } catch (err) { alert("Error al actualizar usuario"); }
  };

  return (
    <AdminLayout>
      <div className="mb-12">
        <h2 className="text-4xl font-serif italic text-white">Coleccionistas</h2>
        <p className="text-gray-600 text-[10px] tracking-[0.3em] uppercase mt-2">Gestión de acceso a la bodega</p>
      </div>

      <div className="space-y-4">
        {users.map(u => (
          <div key={u.idUsuario} className="bg-elixir-panel border border-elixir-border p-8 rounded-[2.5rem] flex items-center justify-between hover:bg-white/[0.02] transition-all">
            <div className="flex items-center space-x-8">
              <div className="w-16 h-16 rounded-2xl bg-elixir-gold/10 flex items-center justify-center text-elixir-gold border border-elixir-gold/20">
                <UserCheck size={28} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white uppercase tracking-tight">{u.nombreUsuario} {u.apellidoUsuario}</h3>
                <div className="flex items-center text-gray-500 text-xs mt-2 italic">
                  <Mail size={14} className="mr-2"/> {u.correoUsuario}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-6">
               <button onClick={() => handleEdit(u)} className="p-3 text-gray-500 hover:text-elixir-gold transition-colors">
                  <Edit3 size={22} />
               </button>
               <button onClick={async () => { if(confirm("¿Eliminar cuenta?")) { await adminServices.deleteUser(u.idUsuario); load(); }}} className="text-gray-800 hover:text-red-500 transition-colors">
                  <Trash2 size={22} />
               </button>
            </div>
          </div>
        ))}
      </div>

      {modal && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-md flex items-center justify-center z-50 p-6">
          <div className="bg-elixir-panel border border-elixir-gold/20 w-full max-w-lg rounded-[3rem] p-12 relative">
            <button onClick={() => setModal(false)} className="absolute top-8 right-8 text-gray-500 hover:text-white"><X/></button>
            <h3 className="text-3xl font-serif italic text-elixir-gold mb-10 text-center">Editar Perfil</h3>
            <form onSubmit={handleUpdate} className="space-y-6">
              <input required className="w-full bg-black border border-elixir-border p-5 rounded-2xl outline-none focus:border-elixir-gold" placeholder="Nombre" value={form.nombreUsuario} onChange={e => setForm({...form, nombreUsuario: e.target.value})} />
              <input required className="w-full bg-black border border-elixir-border p-5 rounded-2xl outline-none focus:border-elixir-gold" placeholder="Apellido" value={form.apellidoUsuario} onChange={e => setForm({...form, apellidoUsuario: e.target.value})} />
              <input required className="w-full bg-black border border-elixir-border p-5 rounded-2xl outline-none focus:border-elixir-gold text-gray-500" placeholder="Correo" value={form.correoUsuario} readOnly />
              <input className="w-full bg-black border border-elixir-border p-5 rounded-2xl outline-none focus:border-elixir-gold" placeholder="Teléfono" value={form.telefono || ''} onChange={e => setForm({...form, telefono: e.target.value})} />
              <button type="submit" className="w-full bg-elixir-gold text-black font-bold py-5 rounded-2xl text-xs tracking-widest uppercase shadow-lg">Actualizar Coleccionista</button>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}