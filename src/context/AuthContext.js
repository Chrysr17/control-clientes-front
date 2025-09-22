import { createContext, useContext, useState, useEffect } from 'react';
import {jwtDecode }from 'jwt-decode';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [rol, setRol] = useState('');

  useEffect(() => {
    const almacenado = localStorage.getItem('token');
    const rolGuardado = localStorage.getItem('rol');

    if (almacenado) {
      try {
        const decoded = jwtDecode(almacenado);
        const now = Date.now() / 1000;
        if (decoded.exp > now) {
          setToken(almacenado);
          if (rolGuardado) setRol(rolGuardado);
        } else {
          logout();
        }
      } catch {
        logout();
      }
    }
  }, []);

  const login = (nuevoToken, nuevoRol) => {
    localStorage.setItem('token', nuevoToken);
    localStorage.setItem('rol', nuevoRol);
    setToken(nuevoToken);
    setRol(nuevoRol);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('rol');
    setToken(null);
    setRol('');
  };

  const tieneRol = (rolEsperado) => rol === rolEsperado;

  return (
    <AuthContext.Provider value={{ token, rol, isAuthenticated: !!token, login, logout, tieneRol }}>
      {children}
    </AuthContext.Provider>
  );
}
