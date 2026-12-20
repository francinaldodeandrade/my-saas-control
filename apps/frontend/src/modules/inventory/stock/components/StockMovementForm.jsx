import { useEffect, useState } from "react";

import Input from "../../../../components/ui/Input";
import Select from "../../../../components/ui/Select";

export default function StockMovementForm({
  movement,
  onSubmit,
  onSuccess,
  products=[],
  warehouses =[],
}) {
  const [loading, setLoading] =
    useState(false);

  // const [products, setProducts] =
  //   useState([]);

  // const [warehouses, setWarehouses] =
  //   useState([]);

  const [form, setForm] =
    useState({
      productId: "",
      warehouseId: "",
      type: "IN",
      quantity: "",
      notes: "",
    });

  useEffect(() => {
    if (!movement) {
      return;
    }

    setForm({
      productId:
        movement.productId || "",

      warehouseId:
        movement.warehouseId || "",

      type:
        movement.type || "IN",

      quantity:
        movement.quantity || "",

      notes:
        movement.notes || "",
    });
  }, [movement]);

  function handleChange(e) {
    const {
      name,
      value,
    } = e.target;

    setForm((old) => ({
      ...old,
      [name]: value,
    }));
  }

  async function handleSubmitForm(
    e
  ) {
    e.preventDefault();

    try {
      setLoading(true);

      await onSubmit?.(
        form
      );
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={
        handleSubmitForm
      }
      className="space-y-6"
    >
      <div className="crud-form-section">
        <div className="crud-form-title">
          Dados da Movimentação
        </div>

        <div className="crud-form-grid">
          <Select
            label="Produto"
            name="productId"
            value={
              form.productId
            }
            onChange={
              handleChange
            }
            options={products.map(
              (
                product
              ) => ({
                label: `${product.code} - ${product.name}`,
                value:
                  product.id,
              })
            )}
          />

          <Select
            label="Depósito"
            name="warehouseId"
            value={
              form.warehouseId
            }
            onChange={
              handleChange
            }
            options={warehouses.map(
              (
                warehouse
              ) => ({
                label:
                  warehouse.name,

                value:
                  warehouse.id,
              })
            )}
          />

          <Select
            label="Tipo de Movimento"
            name="type"
            value={
              form.type
            }
            onChange={
              handleChange
            }
            options={[
              {
                label:
                  "Entrada",
                value: "IN",
              },

              {
                label:
                  "Saída",
                value:
                  "OUT",
              },

              {
                label:
                  "Ajuste",
                value:
                  "ADJUSTMENT",
              },
    ]}
          />

          <Input
            label="Quantidade"
            name="quantity"
            type="number"
            value={
              form.quantity
            }
            onChange={
              handleChange
            }
          />
        </div>
      </div>

      <div className="crud-form-section">
        <label className="crud-input-label">
          Observações
        </label>

        <textarea
          rows={4}
          name="notes"
          value={
            form.notes
          }
          onChange={
            handleChange
          }
          className="crud-textarea"
        />
      </div>

      <div className="crud-modal-footer">
        <button
          type="button"
          onClick={
            onSuccess
          }
          className="
            crud-btn
            crud-btn-secondary
          "
        >
          Cancelar
        </button>

        <button
          type="submit"
          disabled={
            loading
          }
          className="
            crud-btn
            crud-btn-primary
          "
        >
          {loading
            ? "Salvando..."
            : movement
            ? "Atualizar Movimentação"
            : "Salvar Movimentação"}
        </button>
      </div>
    </form>
  );
}
