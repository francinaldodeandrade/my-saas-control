import { useEffect, useState } from "react";

import {
  Truck,
  Save,
  Settings,
} from "lucide-react";

import Input
  from "../../../../components/ui/Input";

export default function SupplierDrawerForm({
  supplier,
  onSubmit,
  onSuccess,
}) {
  const [saving, setSaving] =
    useState(false);

  const [form, setForm] =
    useState({
      name: "",
      document: "",
      phone: "",
      email: "",
      active: true,
    });

  useEffect(() => {
    if (!supplier) {
      return;
    }

    setForm({
      name:
        supplier.name || "",

      document:
        supplier.document || "",

      phone:
        supplier.phone || "",

      email:
        supplier.email || "",

      active:
        supplier.active ??
        true,
    });
  }, [supplier]);

  function handleChange(e) {
    const {
      name,
      value,
    } = e.target;

    setForm((old) => ({
      ...old,
      value,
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
      {supplier?.code && (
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
            {supplier.code}
          </div>
        </div>
      )}

      <div className="crud-form-section">
        <div className="crud-form-title">
          <Truck size={18} />
          Dados do Fornecedor
        </div>

        <div className="crud-form-grid">
          <Input
            label="Nome"
            name="name"
            value={form.name}
            onChange={
              handleChange
            }
            required
          />

          <Input
            label="Documento"
            name="document"
            value={
              form.document
            }
            onChange={
              handleChange
            }
          />

          <Input
            label="Telefone"
            name="phone"
            value={form.phone}
            onChange={
              handleChange
            }
          />

          <Input
            label="E-mail"
            name="email"
            value={form.email}
            onChange={
              handleChange
            }
          />
        </div>
      </div>

      {supplier && (
        <div className="crud-form-section">
          <div className="crud-form-title">
            <Settings
              size={18}
            />
            Configurações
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

            Fornecedor ativo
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
            : supplier
            ? "Atualizar Fornecedor"
            : "Salvar Fornecedor"}
        </button>
      </div>
    </form>
  );
}