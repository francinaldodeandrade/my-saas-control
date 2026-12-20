import CrudFilters
  from "../../../../components/crud/CrudFilters";

import CrudSearch
  from "../../../../components/crud/CrudSearch";

export default function UnitFilters({
  search,
  setSearch,
}) {
  return (
    <CrudFilters
      activeFilters={
        search
          ? 1
          : 0
      }
      onClear={() =>
        setSearch("")
      }
    >
      <CrudSearch
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
        placeholder="Pesquisar unidade..."
      />
    </CrudFilters>
  );
}