import { useCallback, useEffect, useState } from "react";
import { getProducts } from "../services/products.js";

const formatPrice = (value) =>
  Number(value).toLocaleString("es-EC", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export default function InventoryList({ revision, onAddProduct, onEditProduct }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      setProducts(await getProducts());
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts, revision]);

  return (
    <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Inventario general</h2>
          <p className="mt-1 text-sm text-slate-500">
            Productos registrados, precios y existencias actuales.
          </p>
        </div>
        <button
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          type="button"
          onClick={loadProducts}
          disabled={loading}
        >
          {loading ? "Actualizando..." : "Actualizar lista"}
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-4" role="alert">
          <p className="text-sm text-red-800">{error}</p>
          <button
            className="mt-3 text-sm font-semibold text-red-900 underline"
            type="button"
            onClick={loadProducts}
          >
            Reintentar
          </button>
        </div>
      )}

      {loading && !error && (
        <p className="rounded-xl bg-slate-50 px-4 py-6 text-center text-sm text-slate-600" role="status">
          Cargando inventario...
        </p>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center">
          <p className="font-medium text-slate-800">
            El guardador está vacío. ¡Agrega tu primer producto!
          </p>
          <button
            className="mt-4 inline-flex rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            type="button"
            onClick={onAddProduct}
          >
            Agregar primer producto
          </button>
        </div>
      )}

      {!loading && !error && products.length > 0 && (
        <>
          <p className="mb-3 text-sm text-slate-500" aria-live="polite">
            {products.length} {products.length === 1 ? "producto registrado" : "productos registrados"}
          </p>

          <ul className="grid gap-3 sm:hidden">
            {products.map((product) => (
              <li key={product.id} className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                      ID {product.id}
                    </p>
                    <p className="mt-1 break-words font-semibold text-slate-900">{product.nombre}</p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold text-slate-700">
                    {product.stock} {Number(product.stock) === 1 ? "unidad" : "unidades"}
                  </p>
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
                  <div>
                    <dt className="text-xs text-slate-500">Precio base</dt>
                    <dd className="mt-1 font-medium text-slate-800">{formatPrice(product.precio)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Precio a vender</dt>
                    <dd className="mt-1 font-semibold text-indigo-700">
                      {formatPrice(product.precio_venta)}
                    </dd>
                  </div>
                </dl>
                <button
                  className="mt-4 text-sm font-semibold text-indigo-700 hover:text-indigo-900"
                  type="button"
                  onClick={() => onEditProduct(product)}
                >
                  Editar producto
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden overflow-x-auto rounded-xl border border-slate-200 sm:block">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
                <tr>
                  <th className="px-4 py-3 font-semibold" scope="col">ID</th>
                  <th className="px-4 py-3 font-semibold" scope="col">Nombre</th>
                  <th className="px-4 py-3 text-right font-semibold" scope="col">Precio base</th>
                  <th className="px-4 py-3 text-right font-semibold" scope="col">Precio a vender</th>
                  <th className="px-4 py-3 text-right font-semibold" scope="col">Stock</th>
                  <th className="px-4 py-3 text-right font-semibold" scope="col">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap px-4 py-3 text-slate-600">{product.id}</td>
                    <td className="px-4 py-3 font-medium text-slate-900">{product.nombre}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-right text-slate-700">
                      {formatPrice(product.precio)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right font-semibold text-indigo-700">
                      {formatPrice(product.precio_venta)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right text-slate-700">
                      {product.stock}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      <button
                        className="font-semibold text-indigo-700 hover:text-indigo-900"
                        type="button"
                        onClick={() => onEditProduct(product)}
                      >
                        Editar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
