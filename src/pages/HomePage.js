import Layout from '../components/Layout';

function HomePage() {

  return (
    <Layout>
      <div className="flex flex-col items-center space-y-4 mt-10">
        <h1 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">Menú Principal</h1>
        <div className="space-x-4">
          <a href="/clientes" className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-md">Ver Clientes</a>
          <a href="/clientes/nuevo" className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md">Nuevo Cliente</a>
        </div>
      </div>
    </Layout>
  );
}

export default HomePage;