import React, { useState, useEffect } from 'react';
import AdminLayout from '../components/Layout/AdminLayout';
import { adminServices } from '../services/adminApi';
import { Plus, Trash2, Edit3, X, Upload } from 'lucide-react';

export default function ProductsManagement() {
  const [products, setProducts] = useState([]);
  const [modal, setModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ nombreproducto: '', tipoLicor: '', presentacion: '', preciounitario: '', stock: '' });
  const [file, setFile] = useState(null);

  useEffect(() => { load(); }, []);
  const load = async () => { const res = await adminServices.getProducts(); setProducts(res.data); };

  const handleOpenModal = (p = null) => {
    if (p) { setForm({...p}); setEditId(p.idproducto); }
    else { setForm({ nombreproducto: '', tipoLicor: '', presentacion: '', preciounitario: '', stock: '' }); setEditId(null); }
    setFile(null);
    setModal(true);
  };

const handleSave = async (e) => {
  e.preventDefault();
  const fd = new FormData();
  
  // Mapeo exacto de campos para coincidir con @RequestParam del Backend
  fd.append('nombreproducto', form.nombreproducto);
  fd.append('tipoLicor', form.tipoLicor);
  fd.append('presentacion', form.presentacion);
  fd.append('preciounitario', form.preciounitario);
  fd.append('stock', form.stock);
  
  // Solo adjuntar si hay un archivo nuevo seleccionado
  if (file) {
    fd.append('imagen', file);
  }

  try {
    if (editId) {
      // Actualización
      await adminServices.updateProduct(editId, fd);
      alert("Reserva actualizada en bodega");
    } else {
      // Creación
      await adminServices.saveProduct(fd);
      alert("Nueva etiqueta registrada");
    }
    setModal(false);
    load(); // Recargar la lista
  } catch (err) {
    console.error("Error en la operación:", err);
    if (err.response) {
      alert(`Error del servidor: ${err.response.status}`);
    } else {
      alert("Error de conexión. Verifique que el Backend esté corriendo.");
    }
  }
};



  

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-10">
        <div>
          <h2 className="text-4xl font-serif italic text-white">Inventario</h2>
          <p className="text-gray-600 text-[10px] tracking-widest mt-2 uppercase">Gestión de barricas y botellas</p>
        </div>
        <button onClick={() => handleOpenModal()} className="bg-elixir-gold text-black p-5 rounded-full hover:rotate-90 transition-all duration-500 shadow-xl shadow-yellow-900/20">
          <Plus />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {products.map(p => (
          <div key={p.idproducto} className="bg-elixir-panel border border-elixir-border p-8 rounded-[2rem] flex items-center space-x-8 hover:border-elixir-gold/40 transition-all group">
            <div className="w-28 h-28 bg-black rounded-2xl overflow-hidden border border-elixir-border">
               {p.imagenBase64 ? <img src={p.imagenBase64} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-800 font-serif">750ml</div>}
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white group-hover:text-elixir-gold transition-colors">{p.nombreproducto}</h3>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">{p.tipoLicor} • {p.presentacion}</p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-elixir-gold font-serif text-2xl">${p.preciounitario}</span>
                <div className="flex space-x-4">
                  <button onClick={() => handleOpenModal(p)} className="text-gray-600 hover:text-white transition-colors"><Edit3 size={18}/></button>
                  <button onClick={async () => { if(confirm("¿Eliminar etiqueta?")) { await adminServices.deleteProduct(p.idproducto); load(); }}} className="text-red-900 hover:text-red-500 transition-colors"><Trash2 size={18}/></button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {modal && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-md flex items-center justify-center z-50 p-6">
          <div className="bg-elixir-panel border border-elixir-gold/20 w-full max-w-xl rounded-[3rem] p-12 shadow-3xl">
            <h3 className="text-3xl font-serif italic text-elixir-gold mb-10 text-center">{editId ? 'Editar Etiqueta' : 'Nueva Adquisición'}</h3>
            <form onSubmit={handleSave} className="space-y-6">
              <input required className="w-full bg-black border border-elixir-border p-5 rounded-2xl outline-none focus:border-elixir-gold text-sm tracking-widest" placeholder="Nombre" value={form.nombreproducto} onChange={e => setForm({...form, nombreproducto: e.target.value})} />
              <div className="grid grid-cols-2 gap-6">
                <input required className="bg-black border border-elixir-border p-5 rounded-2xl outline-none focus:border-elixir-gold text-sm" placeholder="Categoría" value={form.tipoLicor} onChange={e => setForm({...form, tipoLicor: e.target.value})} />
                <input required className="bg-black border border-elixir-border p-5 rounded-2xl outline-none focus:border-elixir-gold text-sm" placeholder="Presentación" value={form.presentacion} onChange={e => setForm({...form, presentacion: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <input required type="number" step="0.01" className="bg-black border border-elixir-border p-5 rounded-2xl outline-none focus:border-elixir-gold text-sm" placeholder="Precio" value={form.preciounitario} onChange={e => setForm({...form, preciounitario: e.target.value})} />
                <input required type="number" className="bg-black border border-elixir-border p-5 rounded-2xl outline-none focus:border-elixir-gold text-sm" placeholder="Stock" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} />
              </div>
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-elixir-border rounded-2xl cursor-pointer hover:bg-white/5 transition-colors">
                <Upload className="text-elixir-gold mb-2" size={24} />
                <span className="text-[10px] text-gray-600 uppercase tracking-[0.2em]">{file ? file.name : 'Subir Imagen'}</span>
                <input type="file" className="hidden" onChange={e => setFile(e.target.files[0])} />
              </label>
              <div className="flex space-x-6 pt-4">
                <button type="button" onClick={() => setModal(false)} className="flex-1 py-5 text-gray-500 font-bold text-xs tracking-widest">CANCELAR</button>
                <button type="submit" className="flex-1 bg-elixir-gold text-black font-bold py-5 rounded-2xl text-xs tracking-widest">GUARDAR</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}