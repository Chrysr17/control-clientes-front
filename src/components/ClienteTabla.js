import React from 'react';

function ClienteTabla({ clientes, handleEditar, handleEliminar}) {
  return (
    <table className="w-full table-auto border-collapse">
      <thead>
        <tr className="bg-indigo-100 text-left">
          <th className="p-2 border">Nombre</th>
          <th className="p-2 border">Apellidos</th>
          <th className="p-2 border">Distrito</th>
          <th className="p-2 border text-center">Acciones</th>
        </tr>
      </thead>
      <tbody>
        {clientes.map((cliente) => (
          <tr key={cliente.id} className="hover:bg-gray-50">
            <td className="p-2 border">{cliente.nombre}</td>
            <td className="p-2 border">{cliente.apellidos}</td>
            <td className="p-2 border">{cliente.distrito}</td>
            <td className="p-2 border text-center space-x-2">
              <button
                onClick={() => handleEditar(cliente)}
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
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ClienteTabla;
