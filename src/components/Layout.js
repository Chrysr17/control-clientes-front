import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sun, Moon } from 'lucide-react';


function Layout({ children }) {
  const { modoOscuro, setModoOscuro } = useTheme();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition">
      <header className="bg-indigo-600 dark:bg-indigo-800 text-white px-6 py-3 shadow-md flex justify-between">
        <div className="font-bold">Gestión de Clientes</div>
        <nav className="flex items-center space-x-4">
          <Link to="/" className="hover:underline">Inicio</Link>
          <Link to="/clientes" className="hover:underline">Clientes</Link>

          <button
            onClick={() => setModoOscuro(!modoOscuro)}
            className="ml-4 bg-indigo-500 hover:bg-indigo-700 px-3 py-1 rounded-md flex items-center"
          >
            {modoOscuro ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700"
          >
            Cerrar sesión
          </button>
        </nav>
      </header>

      <main className="p-6">{children}</main>
    </div>
  );
}

export default Layout;
