// src/components/Loader.js
function Loader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 transition-colors">
      <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-indigo-500 border-opacity-75 mb-4"></div>
      <p className="text-lg font-medium animate-pulse">Cargando...</p>
    </div>
  );
}

export default Loader;
