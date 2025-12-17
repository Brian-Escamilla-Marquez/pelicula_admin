import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminServices } from '../services/adminApi';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ correo: '', contrasena: '' });
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await adminServices.login(form.correo, form.contrasena);
      const user = res.data.usuario;
      if (user && user.rol.id_rol === 1) {
        localStorage.setItem('adminUser', JSON.stringify(user));
        navigate('/dashboard');
      } else {
        setError('Acceso restringido a administradores.');
      }
    } catch (err) {
      setError('Credenciales inválidas.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-elixir-black p-6">
      <div className="w-full max-w-md bg-elixir-panel border border-elixir-border p-12 rounded-[2.5rem] shadow-2xl">
        <div className="text-center mb-12">
          <h1 className="text-elixir-gold text-5xl font-serif italic mb-2">Elixir</h1>
          <p className="text-[10px] tracking-[0.5em] text-gray-500 uppercase">Vault Access</p>
        </div>

        {error && <div className="bg-red-900/20 text-red-500 p-4 rounded-xl text-[10px] mb-8 text-center border border-red-500/20 font-bold tracking-widest uppercase">{error}</div>}

        <form onSubmit={handleLogin} className="space-y-6">
          <input 
            type="email" required
            placeholder="CORREO ELECTRÓNICO"
            className="w-full bg-black border border-elixir-border p-5 rounded-2xl outline-none focus:border-elixir-gold transition-all text-white text-xs tracking-widest placeholder:text-gray-700"
            onChange={e => setForm({...form, correo: e.target.value})}
          />
          <input 
            type="password" required
            placeholder="CONTRASEÑA"
            className="w-full bg-black border border-elixir-border p-5 rounded-2xl outline-none focus:border-elixir-gold transition-all text-white text-xs tracking-widest placeholder:text-gray-700"
            onChange={e => setForm({...form, contrasena: e.target.value})}
          />
          <button type="submit" className="w-full bg-elixir-gold text-black font-bold py-5 rounded-2xl text-[11px] tracking-[0.4em] hover:bg-yellow-600 transition-all shadow-lg shadow-yellow-900/20">
            ENTRAR
          </button>
        </form>
      </div>
    </div>
  );
}