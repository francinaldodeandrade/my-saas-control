import { useEffect, useState } from "react";

import {
  FolderTree,
  Save,
  Settings,
} from "lucide-react";

import Input from "../../../../components/ui/Input";

export default function CategoryDrawerForm({
  category,
  onSubmit,
  onSuccess,
}) {
  const [saving, setSaving] =
    useState(false);

  const [form, setForm] =
    useState({
      name: "",
      description: "",
      active: true,
    });

  useEffect(() => {
    if (!category) {
      return;
    }

    setForm({
      name:
        category.name || "",

      description:
        category.description ||
        "",

      active:
        category.active ??
        true,
    });
  }, [category]);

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
      <div className="crud-form-section">
        <div className="crud-form-title">
          <FolderTree size={18} />

          <span>
            Informações da Categoria
          </span>
        </div>

        <div className="crud-form-grid">
          <Input
            label="Nome da Categoria"
            name="name"
            value={form.name}
            onChange={
              handleChange
            }
            required
          />
        </div>
      </div>

      <div className="crud-form-section">
        <label className="crud-input-label">
          Descrição
        </label>

        <textarea
          rows={4}
          name="description"
          value={
            form.description
          }
          onChange={
            handleChange
          }
          className="crud-textarea"
          placeholder="Descrição opcional da categoria"
        />
      </div>

      {category && (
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
                form.active}
              onChange={(
                e
              ) =>
                setForm({
                  ...form,
                  active:
                    e.target
                      .checked,
                })
              }
            />

            Categoria ativa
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
            : category
            ? "Atualizar Categoria"
            : "Salvar Categoria"}
        </button>
      </div>
    </form>
  );
}