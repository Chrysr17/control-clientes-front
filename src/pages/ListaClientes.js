import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { listarClientes, eliminarCliente } from '../services/clienteService';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { listarPagosPorCliente } from '../services/pagoService';

function ListaClientes() {
  const [busqueda, setBusqueda] = useState('');
  const [pagina, setPagina] = useState(1);
  const porPagina = 5;
  const [clientes, setClientes] = useState([]);
  const [pagos, setPagos] = useState([]);
  const [clienteSeleccionado, setClienteSeleccionado] = useState(null);
  const [mostrarModal, setMostrarModal] = useState(false);
  const navigate = useNavigate();

  const cargarClientes = async () => {
    try {
      const response = await listarClientes();
      setClientes(response.data);
    } catch {
      toast.error('Error al cargar clientes');
    }
  };

  const clientesFiltrados = clientes.filter((c) =>
    c.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    c.distrito.toLowerCase().includes(busqueda.toLowerCase())
  );

  const totalPaginas = Math.ceil(clientesFiltrados.length / porPagina);
  const clientesPaginados = clientesFiltrados.slice(
    (pagina - 1) * porPagina,
    pagina * porPagina
  );

  const handleEliminar = async (id) => {
    const confirmar = window.confirm('¿Deseas eliminar este cliente?');
    if (!confirmar) return;
    try {
      await eliminarCliente(id);
      toast.success('Cliente eliminado');
      cargarClientes();
    } catch {
      toast.error('Error al eliminar cliente');
    }
  };

  const verPagos = async (clienteId) => {
    try {
      const response = await listarPagosPorCliente(clienteId);
      setPagos(response.data); // o mostrar en un modal
      setMostrarModal(true);
    } catch (error) {
      console.error("Error al obtener los pagos:", error);
    }
  };


  useEffect(() => {
    const cargar = async () => {
      try {
        const res = await listarClientes();
        setClientes(res.data);
      } catch (error) {
        console.error('Error al cargar clientes', error);
      }
    };
    cargar();
  }, []);


  return (
    <Layout>
      <div className="max-w-5xl mx-auto bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-indigo-600 dark:text-indigo-300">Lista de Clientes</h2>
          <Link
            to="/clientes/nuevo"
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md"
          >
            + Nuevo Cliente
          </Link>
        </div>

        <input
          type="text"
          placeholder="Buscar por nombre o distrito"
          className="w-full md:w-1/3 border border-gray-300 rounded-md p-2 mb-4"
          value={busqueda}
          onChange={(e) => {
            setBusqueda(e.target.value);
            setPagina(1); // Reiniciar a la primera página
          }}
        />
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="bg-indigo-100 dark:bg-indigo-700 text-left text-gray-800 dark:text-gray-100">
              <th className="p-2 border border-gray-300 dark:border-gray-600">Nombre</th>
              <th className="p-2 border border-gray-300 dark:border-gray-600">Apellidos</th>
              <th className="p-2 border border-gray-300 dark:border-gray-600">Distrito</th>
              <th className="p-2 border border-gray-300 dark:border-gray-600 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {clientesPaginados.map((cliente) => (
              <tr key={cliente.id} className="hover:bg-gray-100 dark:hover:bg-gray-700">
                <td className="p-2 border border-gray-200 dark:border-gray-600">{cliente.nombre}</td>
                <td className="p-2 border border-gray-200 dark:border-gray-600">{cliente.apellidos}</td>
                <td className="p-2 border border-gray-200 dark:border-gray-600">{cliente.distrito}</td>
                <td className="p-2 border border-gray-200 dark:border-gray-600 text-center space-x-2">
                  <button
                    onClick={() => navigate(`/clientes/editar/${cliente.id}`)}
                    className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-md"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleEliminar(cliente.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md"
                  >
                    Eliminar
                  </button>
                  <button
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                    onClick={() => verPagos(cliente.id)}
                  >
                    Ver Pagos
                  </button>

                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex justify-center mt-4 space-x-2">
          <button
            onClick={() => setPagina(pagina - 1)}
            disabled={pagina === 1}
            className="bg-gray-200 dark:bg-gray-700 dark:text-gray-100 px-3 py-1 rounded hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50"
          >
            Anterior
          </button>

          <span className="px-2 text-gray-700 dark:text-gray-200">
            Página {pagina} de {totalPaginas}
          </span>

          <button
            onClick={() => setPagina(pagina + 1)}
            disabled={pagina === totalPaginas}
            className="bg-gray-200 dark:bg-gray-700 dark:text-gray-100 px-3 py-1 rounded hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50"
          >
            Siguiente
          </button>
        </div>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            ← Volver al Menú
          </Link>
        </div>

      </div>
      {mostrarModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-[90%] max-w-2xl shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Pagos de {clienteSeleccionado?.nombre}
              </h2>
              <button
                onClick={() => setMostrarModal(false)}
                className="text-gray-500 hover:text-red-500 text-xl"
              >
                &times;
              </button>
            </div>

            <table className="w-full table-auto border border-gray-300 dark:border-gray-600">
              <thead className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white">
                <tr>
                  <th className="px-4 py-2 border">ID</th>
                  <th className="px-4 py-2 border">Fecha</th>
                  <th className="px-4 py-2 border">Estado</th>
                </tr>
              </thead>
              <tbody>
                {pagos.map((pago) => (
                  <tr key={pago.id} className="text-gray-700 dark:text-gray-200">
                    <td className="px-4 py-2 border">{pago.id}</td>
                    <td className="px-4 py-2 border">{new Date(pago.fecha).toLocaleString()}</td>
                    <td className="px-4 py-2 border">{pago.estado}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {pagos.length === 0 && (
              <p className="text-gray-500 dark:text-gray-400 mt-4">No hay pagos registrados.</p>
            )}
          </div>
        </div>
      )}

    </Layout>



  );
}

export default ListaClientes;
