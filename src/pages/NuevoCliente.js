import React, { useState } from 'react';
import { crearCliente } from '../services/clienteService';
import { useNavigate } from 'react-router-dom';
import ClienteForm from '../components/ClienteForm';
import Layout from '../components/Layout';
import { toast } from 'react-toastify';

function NuevoCliente() {
  const [cliente, setCliente] = useState({ nombre: '', apellidos: '', distrito: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await crearCliente(cliente);
      toast.success('Cliente registrado');
      navigate('/clientes');
    } catch {
      toast.error('Error al registrar cliente');
    }
  };

  return (
    <Layout>
      <div className="max-w-xl mx-auto bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-bold text-center text-indigo-600 dark:text-indigo-300 mb-4">
          Registrar Nuevo Cliente
        </h2>
        <ClienteForm
          clienteForm={cliente}
          setClienteForm={setCliente}
          modoEdicion={false}
          handleSubmit={handleSubmit}
        />
      </div>
    </Layout>
  );
}

export default NuevoCliente;
