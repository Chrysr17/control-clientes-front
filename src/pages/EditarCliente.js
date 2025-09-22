import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { actualizarCliente, listarClientes } from '../services/clienteService';
import ClienteForm from '../components/ClienteForm';
import Layout from '../components/Layout';
import { toast } from 'react-toastify';

function EditarCliente() {
  const [cliente, setCliente] = useState({ nombre: '', apellidos: '', distrito: '' });
  const [cargando, setCargando] = useState(true);
  const { id } = useParams();
  const navigate = useNavigate();

  const cargarCliente = async () => {
    try {
      const response = await listarClientes();
      const clienteBuscado = response.data.find((c) => c.id === parseInt(id));
      if (!clienteBuscado) {
        toast.error('Cliente no encontrado');
        navigate('/clientes');
        return;
      }
      setCliente(clienteBuscado);
      setCargando(false);
    } catch {
      toast.error('Error al cargar cliente');
    }
  };

  useEffect(() => {
    cargarCliente();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await actualizarCliente(id, cliente);
      toast.success('Cliente actualizado');
      navigate('/clientes');
    } catch {
      toast.error('Error al actualizar cliente');
    }
  };

  if (cargando) {
    return (
      <Layout>
        <div className="text-center text-gray-600 dark:text-gray-300 mt-10">
          Cargando cliente...
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-xl mx-auto bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-bold text-center text-indigo-600 dark:text-indigo-300 mb-4">
          Editar Cliente
        </h2>
        <ClienteForm
          clienteForm={cliente}
          setClienteForm={setCliente}
          modoEdicion={true}
          handleSubmit={handleSubmit}
        />
      </div>
    </Layout>
  );
}

export default EditarCliente;
