// import {
//   ArrowUpDown,
//   Database,
// } from "lucide-react";

// import "../../styles/crud.css";

// export default function DataTable({
//   columns = [],
//   data = [],
//   actions,
// }) {
//   const hasActions =
//     typeof actions === "function";

//   return (
//     <div
//       className="
//         bg-white
//         border
//         border-slate-200
//         rounded-xl
//         shadow-sm
//         overflow-hidden
//       "
//     >
//       <div className="overflow-x-auto">
//         <table className="w-full">
//           <thead>
//             <tr
//               className="
//                 bg-slate-50
//                 border-b
//                 border-slate-200
//               "
//             >
//               {columns.map(
//                 (column) => (
//                   <th
//                     key={column.key}
//                     className="
//                       px-4
//                       py-3
//                       text-left
//                       text-xs
//                       font-semibold
//                       uppercase
//                       tracking-wide
//                       text-slate-500
//                       whitespace-nowrap
//                     "
//                   >
//                     <div className="flex items-center gap-2">
//                       {column.title}

//                       <ArrowUpDown
//                         size={14}
//                         className="text-slate-400"
//                       />
//                     </div>
//                   </th>
//                 )
//               )}

//               {hasActions && (
//                 <th
//                   className="
//                     px-4
//                     py-3
//                     text-right
//                     text-xs
//                     font-semibold
//                     uppercase
//                     tracking-wide
//                     text-slate-500
//                   "
//                 >
//                   Ações
//                 </th>
//               )}
//             </tr>
//           </thead>

//           <tbody>
//             {data.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan={
//                     columns.length +
//                     (hasActions
//                       ? 1
//                       : 0)
//                   }
//                   className="py-16"
//                 >
//                   <div className="flex flex-col items-center gap-3">
//                     <Database
//                       size={42}
//                       className="text-slate-300"
//                     />

//                     <h3 className="font-medium text-slate-600">
//                       Nenhum registro encontrado
//                     </h3>

//                     <p className="text-sm text-slate-400">
//                       Tente ajustar os
//                       filtros da consulta
//                     </p>
//                   </div>
//                 </td>
//               </tr>
//             ) : (
//               data.map(
//                 (row) => (
//                   <tr
//                     key={row.id}
//                     className="
//                       border-b
//                       border-slate-100
                      
//                       transition-colors
//                     "
//                   >
//                     {columns.map(
//                       (
//                         column
//                       ) => (
//                         <td
//                           key={`${row.id}-${column.key}`}
//                           className="
//                             px-4
//                             py-4
//                             text-sm
//                             text-slate-700
//                           "
//                         >
//                           {column.render
//                             ? column.render(
//                                 row
//                               )
//                             : row[
//                                 column
//                                   .key
//                               ]}
//                         </td>
//                       )
//                     )}

//                     {hasActions && (
//                       <td
//                         className="
//                           px-4
//                           py-4
//                           text-right
//                         "
//                       >
//                         {actions(
//                           row
//                         )}
//                       </td>
//                     )}
//                   </tr>
//                 )
//               )
//             )}
//           </tbody>
//         </table>
//       </div>

//       {data.length > 0 && (
//         <div
//           className="
//             flex
//             items-center
//             justify-between
//             px-4
//             py-3
//             border-t
//             border-slate-200
//             bg-slate-50
//           "
//         >
//           <span className="text-sm text-slate-500">
//             {data.length} registro(s)
//           </span>

//           <span className="text-sm text-slate-400">
//             Paginação em breve
//           </span>
//         </div>
//       )}
//     </div>
//   );
// }

import {
  ArrowUpDown,
  Database,
} from "lucide-react";

import "../../styles/crud.css";

export default function DataTable({
  columns = [],
  data = [],
  actions,
}) {
  const hasActions =
    typeof actions === "function";

  return (
    <div
      className="
        bg-white
        border
        border-slate-200
        rounded-2xl
        shadow-md
        overflow-hidden
      "
    >
      <div className="overflow-x-auto">
        <table className="crud-table">
          <thead>
            <tr>
              {columns.map(
                (column) => (
                  <th
                    key={column.key}
                  >
                    <div className="flex items-center gap-2">
                      {column.title}

                      <ArrowUpDown
                        size={14}
                      />
                    </div>
                  </th>
                )
              )}

              {hasActions && (
                <th
                  style={{
                    textAlign:
                      "right",
                  }}
                >
                  Ações
                </th>
              )}
            </tr>
          </thead>

          <tbody>
            {data.length ===
            0 ? (
              <tr>
                <td
                  colSpan={
                    columns.length +
                    (hasActions
                      ? 1
                      : 0)
                  }
                  className="py-16"
                >
                  <div className="flex flex-col items-center gap-3">
                    <Database
                      size={42}
                      className="text-slate-300"
                    />

                    <h3 className="font-medium text-slate-600">
                      Nenhum registro encontrado
                    </h3>

                    <p className="text-sm text-slate-400">
                      Tente ajustar os filtros
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              data.map(
                (
                  row,
                  index
                ) => (
                  <tr
                    key={
                      row.id
                    }
                  >
                    {columns.map(
                      (
                        column
                      ) => (
                        <td
                          key={`${row.id}-${column.key}`}
                        >
                          {column.render
                            ? column.render(
                                row
                              )
                            : row[
                                column
                                  .key
                              ]}
                        </td>
                      )
                    )}

                    {hasActions && (
                      <td>
                        {actions(
                          row
                        )}
                      </td>
                    )}
                  </tr>
                )
              )
            )}
          </tbody>
        </table>
      </div>

      {data.length >
        0 && (
        <div
          className="
            flex
            items-center
            justify-between
            px-4
            py-3
            border-t
            bg-slate-50
          "
        >
          <span className="text-sm text-slate-500">
            {
              data.length
            }{" "}
            registro(s)
          </span>

          <span className="text-sm text-slate-400">
            Página 1
          </span>
        </div>
      )}
    </div>
  );
}