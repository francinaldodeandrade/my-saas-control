import CrudFilters
  from "../../../../components/crud/CrudFilters";

import CrudSearch
  from "../../../../components/crud/CrudSearch";

import CrudSelect
  from "../../../../components/crud/CrudSelect";

export default function ReceivingFilters({
  search,
  setSearch,
  period,
  setPeriod,
}) {
  return (
    <CrudFilters
      activeFilters={
        (search ? 1 : 0) +
        (period ? 1 : 0)
      }
      onClear={() => {
        setSearch("");
        setPeriod("MONTH");
      }}
    >
      <CrudSearch
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
        placeholder="Pesquisar..."
      />

      <CrudSelect
        value={period}
        onChange={(e) =>
          setPeriod(
            e.target.value
          )
        }
      >
        <option value="TODAY">
          Hoje
        </option>

        <option value="WEEK">
          Últimos 7 dias
        </option>

        <option value="MONTH">
          Este mês
        </option>

        <option value="YEAR">
          Este ano
        </option>

        <option value="ALL">
          Todo período
        </option>
      </CrudSelect>
    </CrudFilters>
  );
}