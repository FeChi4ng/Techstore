import { useProducts } from "../../hooks/useProducts";

function Products() {
  const { data, isPending, isError, refetch } = useProducts();

  return (
    <main className="px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-4xl font-bold text-slate-900">Produtos</h1>

        <p className="mt-4 text-lg text-slate-600">
          Explore nosso catálogo de tecnologia.
        </p>

        <div className="mt-8">
          {isPending ? (
            <p role="status">Carregando produtos...</p>
          ) : isError ? (
            <div role="alert">
              <p className="text-red-700">
                Não foi possível carregar os produtos.
              </p>

              <button
                type="button"
                onClick={() => void refetch()}
                className="mt-4 rounded bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800"
              >
                Tentar novamente
              </button>
            </div>
          ) : data.products.length === 0 ? (
            <p>Nenhum produto encontrado.</p>
          ) : (
            <ul className="space-y-3">
              {data.products.map((product) => (
                <li
                  key={product.id}
                  className="rounded border border-slate-200 bg-white p-4"
                >
                  {product.title}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </main>
  );
}

export default Products;
