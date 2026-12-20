import { useEffect, useState } from "react";

import {
  Package,
  Save,
  Settings,
} from "lucide-react";

import Input from "../../../../components/ui/Input";
import Select from "../../../../components/ui/Select";

export default function ProductDrawerForm({
  product,
  categories = [],
  units = [],
  onSubmit,
  onSuccess,
}) {
  const [saving, setSaving] =
    useState(false);

  const [form, setForm] =
    useState({
      name: "",
      description: "",
      productType:
        "FINISHED_PRODUCT",
      categoryId: "",
      unitId: "",
      costPrice: "",
      salePrice: "",
      stockControlled: true,
      active: true,
    });

  useEffect(() => {
    if (!product) {
      return;
    }

    setForm({
      name:
        product.name || "",

      description:
        product.description ||
        "",

      productType:
        product.productType ||
        "FINISHED_PRODUCT",

      categoryId:
        product.categoryId || "",

      unitId:
        product.unitId || "",

      costPrice:
        product.costPrice || "",

      salePrice:
        product.salePrice || "",

      stockControlled:
        product.stockControlled ??
        true,

      active:
        product.active ??
        true,
    });
  }, [product]);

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
      {product && (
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
            {product.code}
          </div>
        </div>
      )}

      {/* Dados Gerais */}

      <div className="crud-form-section">
        <div className="crud-form-title">
          <Package size={18} />

          <span>
            Dados Gerais
          </span>
        </div>

        <div className="crud-form-grid">
          <Input
            label="Produto"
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
            name="productType"
            value={
              form.productType
            }
            onChange={
              handleChange
            }
            options={[
              {
                label:
                  "Matéria-Prima",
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
          "Serviço",
                value:
                  "SERVICE",
              },
            ]}
          />

          <Select
            label="Categoria"
            name="categoryId"
            value={
              form.categoryId
            }
            onChange={
              handleChange
            }
            options={categories}
          />

          <Select
            label="Unidade"
            name="unitId"
            value={
              form.unitId
            }
            onChange={
              handleChange
            }
            options={units}
          />
        </div>
      </div>

      {/* Comercial */}

      <div className="crud-form-section">
        <div className="crud-form-title">
          Comercial
        </div>

        <div className="crud-form-grid">
          <Input
            label="Preço de Custo"
            type="number"
            step="0.01"
            name="costPrice"
            value={
              form.costPrice
            }
            onChange={
              handleChange
            }
          />

          <Input
            label="Preço de Venda"
            type="number"
            step="0.01"
            name="salePrice"
            value={
              form.salePrice
            }
            onChange={
              handleChange
            }
          />
        </div>
      </div>

      {/* Descrição */}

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
        />
      </div>

      {/* Configurações */}

      <div className="crud-form-section">
        <div className="crud-form-title">
          <Settings
            size={18}
          />

          <span>
            Configurações
          </span>
        </div>

        <div className="crud-checkbox-group">
          <label className="crud-checkbox">
            <input
              type="checkbox"
              checked={
                form.stockControlled
              }
              onChange={(
                e
              ) =>
                setForm({
                  ...form,
                  stockControlled:
                    e.target
                      .checked,
                })
              }
            />

            Controla estoque
          </label>

          {product && (
            <label className="crud-checkbox">
              <input
                type="checkbox"
                checked={
                  form.active
                }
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

              Produto ativo
            </label>
          )}
        </div>
      </div>

      {/* Rodapé */}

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
            : product
            ? "Atualizar Produto"
            : "Salvar Produto"}
        </button>
      </div>
    </form>
  );
}