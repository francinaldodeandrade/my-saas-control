import CrudFilters
  from "../../../../components/crud/CrudFilters";

import CrudSearch
  from "../../../../components/crud/CrudSearch";

import CrudSelect
  from "../../../../components/crud/CrudSelect";

export default function SupplierFilters({
  search,
  setSearch,
  status,
  setStatus,
}) {
  return (
    <CrudFilters
      activeFilters={
        (search ? 1 : 0) +
        (status ? 1 : 0)
      }
      onClear={() => {
        setSearch("");
        setStatus("");
      }}
    >
      <CrudSearch
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
        placeholder="Pesquisar fornecedor..."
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
          Todos
        </option>

        <option value="ACTIVE">
          Ativos
        </option>

        <option value="INACTIVE">
          Inativos
        </option>
      </CrudSelect>
    </CrudFilters>
  );
}