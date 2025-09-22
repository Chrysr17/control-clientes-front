import React from 'react';
import { useNavigate } from 'react-router-dom';


function ClienteForm({ clienteForm, setClienteForm, modoEdicion, handleSubmit }) {
const navigate = useNavigate();

  return (
    
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Nombre</label>
        <input
          type="text"
          placeholder="Ingrese nombre"
          className="w-full border border-gray-300 dark:border-gray-600 rounded-md px-4 py-2 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={clienteForm.nombre}
          onChange={(e) => setClienteForm({ ...clienteForm, nombre: e.target.value })}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Apellidos</label>
        <input
          type="text"
          placeholder="Ingrese apellidos"
          className="w-full border border-gray-300 dark:border-gray-600 rounded-md px-4 py-2 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={clienteForm.apellidos}
          onChange={(e) => setClienteForm({ ...clienteForm, apellidos: e.target.value })}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Distrito</label>
        <input
          type="text"
          placeholder="Ingrese distrito"
          className="w-full border border-gray-300 dark:border-gray-600 rounded-md px-4 py-2 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={clienteForm.distrito}
          onChange={(e) => setClienteForm({ ...clienteForm, distrito: e.target.value })}
          required
        />
      </div>

      <div className="flex justify-end space-x-2 mt-4">
        <button
          type="button"
          onClick={() => navigate('/clientes')}
          className="bg-yellow-400 text-white font-semibold px-6 py-2 rounded-md hover:bg-orange-500 transition"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="bg-indigo-600 text-white font-semibold px-6 py-2 rounded-md hover:bg-indigo-700 transition"
        >
          {modoEdicion ? 'Actualizar' : 'Guardar'}
        </button>
      </div>
    </form>
  );
}

export default ClienteForm;

