import { useEffect, useState } from "react";
import { saveProduct, updateProduct } from "../services/products.js";

const initialForm = { id: "", nombre: "", precio: "", stock: "0" };

export default function ProductForm({ editingProduct, onProductSaved, onCancelEdit }) {
  const [form, setForm] = useState(initialForm);
  const [notice, setNotice] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (editingProduct) {
      setForm({
        id: String(editingProduct.id),
        nombre: editingProduct.nombre,
        precio: String(editingProduct.precio),
        stock: "0",
      });
    } else {
      setForm(initialForm);
    }
    if (editingProduct) setNotice(null);
  }, [editingProduct]);

  const precioVenta = Number(form.precio) > 0 ? Number(form.precio) / 0.7 : null;

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setNotice(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setNotice(null);
    setSaving(true);

    try {
      const result = editingProduct
        ? await updateProduct(editingProduct.id, {
            nombre: form.nombre.trim(),
            precio: Number(form.precio),
          })
        : await saveProduct({
            id: Number(form.id),
            nombre: form.nombre.trim(),
            precio: Number(form.precio),
            stock: Number(form.stock),
          });
      setNotice({ type: "success", text: result.message });
      setForm(initialForm);
      onProductSaved?.();
    } catch (error) {
      setNotice({ type: "error", text: error.message });
    } finally {
      setSaving(false);
    }
  }

  return (
    <section
      id="datos-producto"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="mb-7">
        <h2 className="text-xl font-semibold text-slate-900">
          {editingProduct ? "Editar producto" : "Registrar producto"}
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          {editingProduct
            ? "Actualiza el nombre o el precio base. Las existencias solo cambian mediante movimientos."
            : "El precio de un ID existente se actualiza sin modificar su nombre ni sus existencias."}
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="grid gap-5 sm:grid-cols-2">
          {editingProduct ? (
            <p className="text-sm font-medium text-slate-700">
              ID del producto
              <span className="mt-2 block rounded-lg bg-slate-100 px-3 py-2.5 text-slate-700">
                {editingProduct.id}
              </span>
            </p>
          ) : (
            <label className="block text-sm font-medium text-slate-700">
              ID del producto
              <input
                className="form-input mt-2"
                type="number"
                name="id"
                min="1"
                step="1"
                value={form.id}
                onChange={handleChange}
                placeholder="Ej. 1001"
                required
              />
            </label>
          )}
          <label className="block text-sm font-medium text-slate-700">
            Nombre
            <input
              className="form-input mt-2"
              type="text"
              name="nombre"
              maxLength="200"
              value={form.nombre}
              onChange={handleChange}
              placeholder="Ej. Cuaderno universitario"
              required
            />
          </label>
          <label className="block text-sm font-medium text-slate-700 sm:col-span-2">
            Precio base
            <div className="relative mt-2">
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-500">
                $
              </span>
              <input
                className="form-input pl-8"
                type="number"
                name="precio"
                min="0.01"
                step="0.01"
                value={form.precio}
                onChange={handleChange}
                placeholder="0.00"
                required
              />
            </div>
          </label>
          {!editingProduct && (
            <label className="block text-sm font-medium text-slate-700 sm:col-span-2">
              Stock inicial (solo al crear)
              <input
                className="form-input mt-2"
                type="number"
                name="stock"
                min="0"
                step="1"
                value={form.stock}
                onChange={handleChange}
                placeholder="0"
                required
              />
              <span className="mt-1 block text-xs font-normal text-slate-500">
                Para productos existentes, registra cambios desde Recepción de mercancía.
              </span>
            </label>
          )}
        </div>

        <div className="rounded-xl bg-indigo-50 px-4 py-4 sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-indigo-900">Precio de venta estimado</p>
            <p className="mt-1 text-xs text-indigo-700">
              Precio base ÷ 0.7 (margen esperado)
            </p>
          </div>
          <p className="mt-2 text-2xl font-bold text-indigo-700 sm:mt-0">
            {precioVenta === null
              ? "$0.00"
              : `$${precioVenta.toLocaleString("es-EC", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}`}
          </p>
        </div>

        {notice && (
          <p
            className={`rounded-lg px-4 py-3 text-sm ${
              notice.type === "success"
                ? "bg-emerald-50 text-emerald-800"
                : "bg-red-50 text-red-800"
            }`}
            role={notice.type === "error" ? "alert" : "status"}
          >
            {notice.text}
          </p>
        )}

        <button
          className="w-full rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          type="submit"
          disabled={saving}
        >
          {saving
            ? editingProduct
              ? "Actualizando..."
              : "Guardando..."
            : editingProduct
              ? "Guardar cambios"
              : "Registrar producto"}
        </button>
        {editingProduct && (
          <button
            className="ml-3 rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
            type="button"
            onClick={() => {
              setNotice(null);
              onCancelEdit?.();
            }}
            disabled={saving}
          >
            Cancelar edición
          </button>
        )}
      </form>
    </section>
  );
}
