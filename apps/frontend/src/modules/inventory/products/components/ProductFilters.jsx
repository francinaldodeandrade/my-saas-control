// import CrudFilters
//   from "../../../../components/crud/CrudFilters";

// import CrudSearch
//   from "../../../../components/crud/CrudSearch";

// import CrudSelect
//   from "../../../../components/crud/CrudSelect";

// export default function ProductFilters({
//   search,
//   setSearch,
//   type,
//   setType,
// }) {
//   return (
//     <CrudFilters
//       activeFilters={
//         (search ? 1 : 0) +
//         (type ? 1 : 0)
//       }
//       onClear={() => {
//         setSearch("");
//         setType("");
//       }}
//     >
//       <CrudSearch
//         value={search}
//         onChange={(e) =>
//           setSearch(
//             e.target.value
//           )
//         }
//         placeholder="Pesquisar produto..."
//       />

//       <CrudSelect
//         value={type}
//         onChange={(e) =>
//           setType(
//             e.target.value
//           )
//         }
//       >
//         <option value="">
//           Todos os tipos
//         </option>

//         <option value="RAW_MATERIAL">
//           Matéria-prima
//         </option>

//         <option value="FINISHED_PRODUCT">
//           Produto acabado
//         </option>

//         <option value="SERVICE">
//           Serviço
//         </option>
//       </CrudSelect>
//     </CrudFilters>
//   );
// }

import CrudFilters
  from "../../../../components/crud/CrudFilters";

import CrudSearch
  from "../../../../components/crud/CrudSearch";

import CrudSelect
  from "../../../../components/crud/CrudSelect";

export default function ProductFilters({
  search,
  setSearch,
  type,
  setType,
  status,
  setStatus,
}) {
  return (
    <CrudFilters
      activeFilters={
        (search ? 1 : 0) +
        (type ? 1 : 0) +
        (status ? 1 : 0)
      }
      onClear={() => {
        setSearch("");
        setType("");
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
        placeholder="Pesquisar produto..."
      />

      <CrudSelect
        value={type}
        onChange={(e) =>
          setType(
            e.target.value
          )
        }
      >
        <option value="">
          Todos os Tipos
        </option>

        <option value="RAW_MATERIAL">
          Matéria-Prima
        </option>

        <option value="FINISHED_PRODUCT">
          Produto Acabado
        </option>

        <option value="SERVICE">
          Serviço
        </option>
      </CrudSelect>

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