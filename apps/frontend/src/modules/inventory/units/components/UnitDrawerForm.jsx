import { useEffect, useState } from "react";

import {
  Scale,
  Save,
  Settings,
} from "lucide-react";

import Input
  from "../../../../components/ui/Input";

export default function UnitDrawerForm({
  unit,
  onSubmit,
  onSuccess,
}) {
  const [saving, setSaving] =
    useState(false);

  const [form, setForm] =
    useState({
      code: "",
      name: "",
      active: true,
    });

  useEffect(() => {
    if (!unit) {
      return;
    }

    setForm({
      code:
        unit.code || "",

      name:
        unit.name || "",

      active:
        unit.active ?? true,
    });
  }, [unit]);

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
      <div className="crud-form-section">
        <div className="crud-form-title">
          <Scale size={18} />
          Dados da Unidade
        </div>

        <div className="crud-form-grid">
          <Input
            label="Código"
            name="code"
            value={form.code}
            onChange={
              handleChange
            }
            required
            />
                <Input
            label="Nome"
            name="name"
            value={form.name}
            onChange={
              handleChange
            }
            required
          />
        </div>
      </div>

      {unit && (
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
                    e.target
                      .checked,
                })
              }
            />

            Unidade ativa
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
            : unit
            ? "Atualizar Unidade"
            : "Salvar Unidade"}
        </button>
      </div>
    </form>
  );
}