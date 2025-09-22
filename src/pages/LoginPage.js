import React, { useState } from 'react';
import api from '../api/axiosConfig';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { modoOscuro } = useTheme();
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', {
        username,
        password,
      });
      console.log('RESPUESTA BACKEND:', res.data);

      login(res.data.token, res.data.rol); // usa el contexto
      toast.success('Login exitoso');
      navigate('/'); // redirige al inicio
    } catch {
      toast.error('Credenciales incorrectas');
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center ${modoOscuro ? 'bg-gray-900 text-white' : 'bg-gray-100'}`}>
      <form
        onSubmit={handleLogin}
        className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Iniciar Sesión</h2>

        <input
          type="text"
          placeholder="Usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-2 mb-4 border rounded-md bg-gray-100 dark:bg-gray-700 dark:text-white"
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-4 border rounded-md bg-gray-100 dark:bg-gray-700 dark:text-white"
        />

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-md"
        >
          Entrar
        </button>
      </form>
    </div>
  );
}

export default LoginPage;
