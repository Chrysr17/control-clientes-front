import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import ListaClientes from './pages/ListaClientes';
import NuevoCliente from './pages/NuevoCliente';
import EditarCliente from './pages/EditarCliente';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function RutasProtegidas({ children }) {
  const { token } = useAuth();

  if (token === undefined) {
    return <div className="text-center mt-10">Cargando...</div>;
  }

  // sin token: redirige
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
function App() {
  return (
    <>
  {/* Resto de componentes */}
  <ToastContainer position="top-right" autoClose={3000} />

    <AuthProvider>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/"
              element={
                <RutasProtegidas>
                  <HomePage />
                </RutasProtegidas>
              }
            />
            <Route
              path="/clientes"
              element={
                <RutasProtegidas>
                  <ListaClientes />
                </RutasProtegidas>
              }
            />
            <Route
              path="/clientes/nuevo"
              element={
                <RutasProtegidas>
                  <NuevoCliente />
                </RutasProtegidas>
              }
            />
            <Route
              path="/clientes/editar/:id"
              element={
                <RutasProtegidas>
                  <EditarCliente />
                </RutasProtegidas>
              }
            />
            {/* Redirección final si la ruta no existe */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </AuthProvider>
    </>
  );
}

export default App;
