// import {
//   Filter,
//   Search,
// } from "lucide-react";

// export default function StockMovementFilters({
//   search,
//   setSearch,
//   type,
//   setType,
// }) {
//   return (
//     <div
//       className="
//         bg-white
//         border
//         rounded-xl
//         shadow-sm
//         p-5
//         mb-6
//       "
//     >
//       <div className="flex items-center gap-2 mb-4">
//         <Filter
//           size={18}
//         />

//         <h3 className="font-semibold">
//           Filtros
//         </h3>
//       </div>

//       <div
//         className="
//           grid
//           grid-cols-1
//           md:grid-cols-2
//           gap-4
//         "
//       >
//         <div className="relative">
//           <Search
//             size={18}
//             className="
//               absolute
//               left-3
//               top-3
//               text-slate-400
//             "
//           />

//           <input
//             type="text"
//             value={search}
//             placeholder="Pesquisar produto..."
//             onChange={(e) =>
//               setSearch(
//                 e.target.value
//               )
//             }
//             className="
//               w-full
//               border
//               rounded-lg
//               py-2
//               pl-10
//               pr-3
//               focus:outline-none
//               focus:ring-2
//               focus:ring-blue-500
//             "
//           />
//         </div>

//         <select
//           value={type}
//           onChange={(e) =>
//             setType(
//               e.target.value
//             )
//           }
//           className="
//             border
//             rounded-lg
//             px-3
//             py-2
//             focus:outline-none
//             focus:ring-2
//             focus:ring-blue-500
//           "
//         >
//           <option value="">
//             Todos os movimentos
//           </option>

//           <option value="IN">
//             Entradas
//           </option>

//           <option value="OUT">
//             Saídas
//           </option>

//           <option value="ADJUSTMENT">
//             Ajustes
//           </option>
//         </select>
//       </div>
//     </div>
//   );
// }

import CrudFilters
  from "../../../../components/crud/CrudFilters";

import CrudSearch
  from "../../../../components/crud/CrudSearch";

import CrudSelect
  from "../../../../components/crud/CrudSelect";

export default function StockMovementFilters({
  search,
  setSearch,
  type,
  setType,
}) {
  return (
    <CrudFilters
      activeFilters={
        (search ? 1 : 0) +
        (type ? 1 : 0)
      }
      onClear={() => {
        setSearch("");
        setType("");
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
          Todos
        </option>

        <option value="IN">
          Entradas
        </option>

        <option value="OUT">
          Saídas
        </option>

        <option value="ADJUSTMENT">
          Ajustes
        </option>
      </CrudSelect>
    </CrudFilters>
  );
}