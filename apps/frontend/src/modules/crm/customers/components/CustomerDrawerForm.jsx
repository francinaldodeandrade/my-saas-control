import { useEffect, useState } from "react";

import {
  Users,
  Save,
  Settings,
} from "lucide-react";

import Input
  from "../../../../components/ui/Input";

export default function CustomerDrawerForm({
  customer,
  onSubmit,
  onSuccess,
}) {
  const [saving, setSaving] =
    useState(false);

  const [form, setForm] =
    useState({
      name: "",
      document: "",
      email: "",
      phone: "",
      active: true,
    });

  useEffect(() => {
    if (!customer) {
      return;
    }

    setForm({
      name:
        customer.name || "",

      document:
        customer.document || "",

      email:
        customer.email || "",

      phone:
        customer.phone || "",

      active:
        customer.active ?? true,
    });
  }, [customer]);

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
      {customer?.code && (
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
            {customer.code}
          </div>
        </div>
      )}

      <div className="crud-form-section">
        <div className="crud-form-title">
          <Users size={18} />
          Dados do Cliente
        </div>

        <div className="crud-form-grid">
          <Input
            label="Nome"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <Input
            label="Documento"
            name="document"
            value={form.document}
            onChange={handleChange}
          />

          <Input
            label="E-mail"
            name="email"
            value={form.email}
            onChange={handleChange}
          />

          <Input
            label="Telefone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
          />
        </div>
      </div>

      {customer && (
        <div className="crud-form-section">
          <div className="crud-form-title">
            <Settings size={18} />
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
                    e.target.checked,
                })
              }
            />

            Cliente ativo
          </label>
        </div>
      )}

      <div className="crud-modal-footer">
        <button
          type="button"
          onClick={onSuccess}
          className="
            crud-btn
            crud-btn-secondary
          "
        >
          Cancelar
        </button>

        <button
          type="submit"
          disabled={saving}
          className="
            crud-btn
            crud-btn-primary
          "
        >
          <Save size={18} />

          {saving
            ? "Salvando..."
            : customer
            ? "Atualizar Cliente"
            : "Salvar Cliente"}
        </button>
      </div>
    </form>
  );
}