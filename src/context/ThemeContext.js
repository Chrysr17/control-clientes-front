// src/context/ThemeContext.js
import { createContext, useContext, useEffect, useState } from 'react';
import Loader from '../components/Loader';

const ThemeContext = createContext();
export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }) {
  const [modoOscuro, setModoOscuro] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('modoOscuro');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setModoOscuro(saved === null ? prefersDark : saved === 'true');
  }, []);

  useEffect(() => {
    if (modoOscuro === null) return;
    const root = document.documentElement;
    root.classList.toggle('dark', modoOscuro);
    localStorage.setItem('modoOscuro', modoOscuro);
  }, [modoOscuro]);

  if (modoOscuro === null) return <Loader />;

  return (
    <ThemeContext.Provider value={{ modoOscuro, setModoOscuro }}>
      {children}
    </ThemeContext.Provider>
  );
}
