import { useState } from "react";
import ProductForm from "./components/ProductForm.jsx";
import ProductSearch from "./components/ProductSearch.jsx";
import InventoryEntry from "./components/InventoryEntry.jsx";
import InventoryList from "./components/InventoryList.jsx";
import SalesCart from "./components/SalesCart.jsx";

export default function App() {
  const [inventoryRevision, setInventoryRevision] = useState(0);
  const [editingProduct, setEditingProduct] = useState(null);
  const refreshInventory = () => setInventoryRevision((revision) => revision + 1);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600">
            Papelería · Inventario
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Inventario y ventas
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Registra productos y mercancía recibida, consulta existencias y
            confirma ventas con actualización automática del stock.
          </p>
        </header>
        <ProductSearch revision={inventoryRevision} />
        <InventoryList
          revision={inventoryRevision}
          onAddProduct={() =>
            document.getElementById("datos-producto")?.scrollIntoView({ behavior: "smooth" })
          }
          onEditProduct={(product) => {
            setEditingProduct(product);
            document
              .getElementById("datos-producto")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        />
        <div className="mb-8 grid gap-6 lg:grid-cols-2">
          <InventoryEntry onInventoryChange={refreshInventory} />
          <SalesCart onInventoryChange={refreshInventory} />
        </div>
        <ProductForm
          editingProduct={editingProduct}
          onCancelEdit={() => setEditingProduct(null)}
          onProductSaved={() => {
            setEditingProduct(null);
            refreshInventory();
          }}
        />
      </div>
    </main>
  );
}