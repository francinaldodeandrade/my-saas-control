import CrudFilters
  from "../../../../components/crud/CrudFilters";

import CrudSearch
  from "../../../../components/crud/CrudSearch";

import CrudSelect
  from "../../../../components/crud/CrudSelect";

export default function PurchaseOrderFilters({
  search,
  setSearch,
  status,
  setStatus,
  supplier,
  setSupplier,
  suppliers = [],
}) {
  return (
    <CrudFilters
      activeFilters={
        (search ? 1 : 0) +
        (status ? 1 : 0) +
        (supplier ? 1 : 0)
      }
      onClear={() => {
        setSearch("");
        setStatus("");
        setSupplier("");
      }}
    >
      <CrudSearch
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
        placeholder="Pesquisar pedido ou fornecedor..."
      />

      <CrudSelect
        value={status}
        onChange={(e) =>
          setStatus(
            e.target.value
          )
        }
      >
        <option value="">
          Todos os Status
        </option>

        <option value="DRAFT">
          Rascunho
        </option>

        <option value="APPROVED">
          Aprovado
        </option>

        <option value="RECEIVED">
          Recebido
        </option>

        <option value="CANCELED">
          Cancelado
        </option>
      </CrudSelect>

      <CrudSelect
        value={supplier}
        onChange={(e) =>
          setSupplier(
            e.target.value
          )
        }
      >
        <option value="">
          Todos os Fornecedores
        </option>

        {suppliers.map(
          (item) => (
            <option
              key={item.id}
              value={item.id}
            >
              {item.name}
            </option>
          )
        )}
      </CrudSelect>
    </CrudFilters>
  );
}