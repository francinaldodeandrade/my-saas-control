import { useEffect, useState } from "react";

import {
  Warehouse,
  Save,
  Settings,
} from "lucide-react";

import Input
  from "../../../../components/ui/Input";

import Select
  from "../../../../components/ui/Select";

export default function WarehouseDrawerForm({
  warehouse,
  onSubmit,
  onSuccess,
}) {
  const [saving, setSaving] =
    useState(false);

  const [form, setForm] =
    useState({
      name: "",
      warehouseType:
        "RAW_MATERIAL",
      active: true,
    });

  useEffect(() => {
    if (!warehouse) {
      return;
    }

    setForm({
      name:
        warehouse.name || "",

      warehouseType:
        warehouse.warehouseType ||
        "RAW_MATERIAL",

      active:
        warehouse.active ??
        true,
    });
  }, [warehouse]);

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
      setSaving(true);

      await onSubmit?.(
        form
      );
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={
        handleSubmitForm
      }
      className="space-y-6"
    >
      {warehouse && (
        <div
          className="
            bg-slate-50
            border
            rounded-xl
            p-4
          "
        >
          <div className="text-xs text-slate-500">
            Código gerado automaticamente
          </div>

          <div className="font-semibold mt-1">
            {warehouse.code}
          </div>
        </div>
      )}

      <div className="crud-form-section">
        <div className="crud-form-title">
          <Warehouse size={18} />

          <span>
            Dados do Depósito
          </span>
        </div>

        <div className="crud-form-grid">
          <Input
            label="Nome"
            name="name"
            value={
              form.name
            }
            onChange={
              handleChange
            }
            required
          />

          <Select
            label="Tipo"
            name="warehouseType"
            value={
              form.warehouseType
            }
            onChange={
              handleChange
            }
            options={[
              {
                label:
                  "Matéria Prima",
                value:
                  "RAW_MATERIAL",
              },

              {
                label:
                  "Produto Acabado",
                value:
          "FINISHED_PRODUCT",
              },

              {
                label:
                  "Vendas",
                value:
                  "SALES",
              },

              {
                label:
                  "Expedição",
                value:
                  "EXPEDITION",
              },
            ]}
          />
        </div>
      </div>

      {warehouse && (
        <div className="crud-form-section">
          <div className="crud-form-title">
            <Settings
              size={18}
            />

            <span>
              Configurações
            </span>
          </div>

          <label className="crud-checkbox">
            <input
              type="checkbox"
              checked={
                form.active
              }
              onChange={(e) =>
                setForm({
                  ...form,
                  active:
                    e.target
                      .checked,
                })
              }
            />

            Depósito ativo
          </label>
        </div>
      )}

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
            saving
          }
          className="
            crud-btn
            crud-btn-primary
          "
        >
          <Save size={18} />

          {saving
            ? "Salvando..."
            : warehouse
            ? "Atualizar Depósito"
            : "Salvar Depósito"}
        </button>
      </div>
    </form>
  );
}