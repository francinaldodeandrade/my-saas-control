// import {
//   useParams,
// } from "react-router-dom";

// import CrudPage
//   from "../../../../components/crud/CrudPage";

// import PageToolbar
//   from "../../../../components/crud/PageToolbar";

// import PurchaseStatusBadge
//   from "../../purchase-orders/components/PurchaseStatusBadge";

// import {
//   usePurchaseOrder,
// } from "../../purchase-orders/hooks/usePurchaseOrder";

// export default function ReceivingPage() {
//   const { id } =
//     useParams();

//   const {
//     data: order,
//     isLoading,
//   } = usePurchaseOrder(
//     id
//   );

//   if (
//     !order &&
//     !isLoading
//   ) {
//     return (
//       <div>
//         Recebimento não encontrado
//       </div>
//     );
//   }

//   return (
//     <CrudPage
//       loading={isLoading}
//       toolbar={
//         <PageToolbar
//           title={
//             order?.code ||
//             "Recebimento"
//           }
//           subtitle="Detalhes do recebimento"
//           breadcrumbs={[
//             "Compras",
//             "Recebimentos",
//             order?.code,
//           ]}
//         />
//       }
//       table={
//         order && (
//           <div className="space-y-6">
//             <div className="crud-form-section">
//               <div className="crud-form-title">
//                 Dados do Recebimento
//               </div>

//               <div className="grid grid-cols-2 gap-6">
//                 <div>
//                   <strong>
//                     Pedido:
//                   </strong>{" "}
//                   {order.code}
//                 </div>

//                 <div>
//                   <strong>
//                     Status:
//                   </strong>{" "}
//                   <PurchaseStatusBadge
//                     status={
//                       order.status
//                     }
//                   />
//                 </div>

//                 <div>
//                   <strong>
//                     Fornecedor:
//                   </strong>{" "}
//                   {
//                     order
//                       .supplier
//                       ?.name
//                   }
//                 </div>

//                 <div>
//                   <strong>
//                     Data:
//                   </strong>{" "}
//                   {new Date(
//                     order.issueDate
//                   ).toLocaleDateString(
//                     "pt-BR"
//                   )}
//                 </div>
//               </div>
//             </div>

//             <div className="crud-form-section">
//               <div className="crud-form-title">
//                 Itens Recebidos
//               </div>

//               <div className="overflow-hidden rounded-xl border">
//                 <table className="w-full">
//                   <thead className="bg-slate-50">
//                     <tr>
//                       <th className="p-3 text-left">
//                         Produto
//                       </th>

//                       <th className="p-3 text-right">
//                         Quantidade
//                       </th>

//                       <th className="p-3 text-right">
//                         Unitário
//                       </th>

//                       <th className="p-3 text-right">
//                         Total
//                       </th>
//                     </tr>
//                   </thead>

//                   <tbody>
//                     {order.items.map(
//                       (item) => (
//                         <tr
//                           key={
//                             item.id
//                           }
//                           className="border-t"
//                         >
//                           <td className="p-3">
//                             {
//                               item
//                                 .product
//                                 ?.name
//                             }
//                           </td>

//                           <td className="p-3 text-right">
//                             {
//                               item.quantity
//                             }
//                           </td>

//                           <td className="p-3 text-right">
//                             {Number(
//                               item.unitPrice
//                             ).toLocaleString(
//                               "pt-BR",
//                               {
//                                 style:
//                                   "currency",
//                                 currency:
//                                   "BRL",
//                               }
//                             )}
//                           </td>

//                           <td className="p-3 text-right">
//                             {Number(
//                               item.totalPrice
//                             ).toLocaleString(
//                               "pt-BR",
//                               {
//                                 style:
//                                   "currency",
//                                 currency:
//                                   "BRL",
//                               }
//                             )}
//                           </td>
//                         </tr>
//                       )
//                     )}
//                   </tbody>
//                 </table>
//               </div>
//             </div>

//             <div className="crud-form-section">
//               <div className="flex justify-between">
//                 <span className="font-semibold">
//                   Valor Recebido
//                 </span>

//                 <span className="text-xl font-bold">
//                   {Number(
//                     order.totalAmount
//                   ).toLocaleString(
//                     "pt-BR",
//                     {
//                       style:
//                         "currency",
//                       currency:
//                         "BRL",
//                     }
//                   )}
//                 </span>
//               </div>
//             </div>

//             {order.notes && (
//               <div className="crud-form-section">
//                 <div className="crud-form-title">
//                   Observações
//                 </div>

//                 <p>
//                   {
//                     order.notes
//                   }
//                 </p>
//               </div>
//             )}
//           </div>
//         )
//       }
//     />
//   );
// }

import {
  useParams,
} from "react-router-dom";

import CrudPage
  from "../../../../components/crud/CrudPage";

import PageToolbar
  from "../../../../components/crud/PageToolbar";

import {
  usePurchaseOrder,
} from "../../purchase-orders/hooks/usePurchaseOrder";

import ReceivingHeader
  from "../components/ReceivingHeader";

import ReceivingItemsTable
  from "../components/ReceivingItemsTable";

import ReceivingSummary
  from "../components/ReceivingSummary";

export default function ReceivingPage() {
  const { id } =
    useParams();

  const {
    data: order,
    isLoading,
  } = usePurchaseOrder(
    id
  );

  if (
    !order &&
    !isLoading
  ) {
    return (
      <div>
        Recebimento não encontrado
      </div>
    );
  }

  return (
    <CrudPage
      loading={isLoading}
      toolbar={
        <PageToolbar
          title={
            order?.code ||
            "Recebimento"
          }
          subtitle="Detalhes do recebimento"
          breadcrumbs={[
            "Compras",
            "Recebimentos",
            order?.code,
          ]}
        />
      }
      table={
        order && (
          <div className="space-y-6">
            <ReceivingHeader
              order={order}
            />

            <ReceivingItemsTable
              items={
                order.items
              }
            />

            <ReceivingSummary
              order={order}
            />
          </div>
        )
      }
    />
  );
}