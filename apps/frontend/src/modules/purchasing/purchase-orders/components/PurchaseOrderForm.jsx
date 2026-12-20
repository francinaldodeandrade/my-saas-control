// import { useMemo, useState, useEffect } from "react";

// import { Plus, Trash2 } from "lucide-react";

// import Input from "../../../../components/ui/Input";
// import Select from "../../../../components/ui/Select";

// import { useProducts }
//   from "../../../../hooks/products/useProducts";

// import { useSuppliers }
//   from "../../../../hooks/suppliers/useSuppliers";

// export default function PurchaseOrderForm({
//   order,
//   onSubmit,
//   loading = false,
// }) {
//   const {
//     data: suppliers = [],
//   } = useSuppliers();

//   const {
//     data: products = [],
//   } = useProducts();

//   // const [form, setForm] =
//   //   useState({
//   //     supplierId: "",
//   //     notes: "",
//   //     items: [],
//   //   });

//     const [form, setForm] =
//   useState({
//     supplierId: "",
//     notes: "",
//     items: [],
//   });

//   useEffect(() => {
//   if (!order) {
//     return;
//   }

//   setForm({
//     supplierId:
//       order.supplierId || "",

//     notes:
//       order.notes || "",

//     items:
//       order.items?.map(
//         (item) => ({
//           productId:
//             item.productId,

//           quantity:
//             Number(
//               item.quantity
//             ),

//           unitPrice:
//             Number(
//               item.unitPrice
//             ),
//         })
//       ) || [],
//   });
// }, [order]);

//   function handleAddItem() {
//     setForm((old) => ({
//       ...old,

//       items: [
//         ...old.items,
//         {
//           productId: "",
//           quantity: 1,
//           unitPrice: 0,
//         },
//       ],
//     }));
//   }

//   function handleRemoveItem(index) {
//     setForm((old) => ({
//       ...old,

//       items: old.items.filter(
//         (_, i) =>
//           i !== index
//       ),
//     }));
//   }

//   function updateItem(
//     index,
//     field,
//     value
//   ) {
//     setForm((old) => ({
//       ...old,

//       items: old.items.map(
//         (
//           item,
//           currentIndex
//         ) =>
//           currentIndex === index
//             ? {
//                 ...item,
//                 [field]: value,
//               }
//             : item
//       ),
//     }));
//   }

//   async function handleSave(
//     e
//   ) {
//     e.preventDefault();

//     await onSubmit?.(form);
//   }

//   const total = useMemo(() => {
//     return form.items.reduce(
//       (acc, item) =>
//         acc +
//         Number(
//           item.quantity || 0
//         ) *
//           Number(
//             item.unitPrice || 0
//           ),
//       0
//     );
//   }, [form.items]);

//   return (
//     <form
//       onSubmit={handleSave}
//       className="space-y-6"
//     >
//       <div className="crud-form-section">
//         <div className="crud-form-title">
//           Dados Gerais
//         </div>

//         <div className="crud-form-grid">
//           <Select
//             label="Fornecedor"
//             value={
//               form.supplierId
//             }
//             onChange={(e) =>
//               setForm({
//                 ...form,
//                 supplierId:
//                   e.target.value,
//               })
//             }
//             options={suppliers.map(
//               (
//                 supplier
//               ) => ({
//                 value:
//                   supplier.id,
//                 label:
//                   supplier.name,
//               })
//             )}
//           />
//         </div>

//         <div>
//           <label className="crud-input-label">
//             Observações
//           </label>

//           <textarea
//             rows={4}
//             value={form.notes}
//             onChange={(e) =>
//               setForm({
//                 ...form,
//                 notes:
//                   e.target.value,
//               })
//             }
//             className="crud-textarea"
//           />
//         </div>
//       </div>

//       <div className="crud-ion">
//         <div className="flex items-center justify-between mb-4">
//           <div className="crud-form-title">
//             Itens do Pedido
//           </div>

//           <button
//             type="button"
//             onClick={
//               handleAddItem
//             }
//             className="
//               crud-btn
//               crud-btn-primary
//             "
//           >
//             <Plus size={16} />
//             Adicionar Item
//           </button>
//         </div>

//         <div className="space-y-4">
//           {form.items.map(
//             (
//               item,
//               index
//             ) => (
//               <div
//                 key={index}
//                 className="
//                   grid
//                   grid-cols-12
//                   gap-4
//                   items-end
//                 "
//               >
//                 <div className="col-span-5">
                  
//                   <Select
//                     label="Produto"
//                     value={
//                       item.productId
//                     }
//                     onChange={(
//                       e
//                     ) =>
//                       updateItem(
//                         index,
//                         "productId",
//                         e.target
//                           .value
//                       )
//                     }
//                     options={products.map(
//                       (
//                         product
//                       ) => ({
//                         value:
//                           product.id,
//                         label: `${product.code} - ${product.name}`,
//                       })
//                     )}
//                   />
//                 </div>

//                 {/* <div className="col-span-2"> */}
//                   {!order && (
//   <div className="col-span-2">
//                   <Input
//                     label="Quantidade"
//                     type="number"
//                     min="1"
//                     value={
//                       item.quantity
//                     }
//                     onChange={(
//                       e
//                     ) =>
//                       updateItem(
//                         index,
//                         "quantity",
//                         e.target
//                           .value
//                       )
//                     }
//                   />
//                 </div>)}

//                 <div className="col-span-3">
//                   <Input
//                     label="Preço Unit."
//                     type="number"
//                     min="0"
//                     step="0.01"
//                     value={
//                       item.unitPrice
//                     }
//                     onChange={(
//                       e
//                     ) =>
//                       updateItem(
//                         index,
//                         "unitPrice",
//                         e.target
//                           .value
//                       )
//                     }
//                   />
//                 </div>

//                 <div className="col-span-2">
//                   <button
//                     type="button"
//                     onClick={() =>
//                       handleRemoveItem(
//                         index
//                       )
//                     }
//                     className="
//                       crud-btn
//                       crud-btn-danger
//                       w-full
//                     "
//                   >
//                     <Trash2
//                       size={16}
//                     />
//                   </button>
//                 </div>
//               </div>
//             )
//           )}
//         </div>
//       </div>

//       <div className="crud-form-section">
//         <div className="flex justify-between items-center">
//           <span className="font-medium">
//             Total do Pedido
//           </span>

//           <span className="text-lg font-bold">
//             R$ {total.toFixed(2)}
//           </span>
//         </div>
//       </div>

//       <div className="crud-modal-footer">
//         <button
//           type="submit"
//           disabled={
//             loading
//           }
//           className="
//             crud-btn
//             crud-btn-primary
//           "
//         >
//           {loading
//             ? "Salvando..."
//             : "Salvar Pedido"}
//         </button>
//       </div>
//     </form>
//   );
// }

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Plus,
  Trash2,
} from "lucide-react";

import Input
  from "../../../../components/ui/Input";

import Select
  from "../../../../components/ui/Select";

import {
  useProducts,
} from "../../../../hooks/products/useProducts";

import {
  useSuppliers,
} from "../../../../hooks/suppliers/useSuppliers";

export default function PurchaseOrderForm({
  order,
  onSubmit,
  loading = false,
}) {
  const {
    data: suppliers = [],
  } = useSuppliers();

  const {
    data: products = [],
  } = useProducts();

  const [form, setForm] =
    useState({
      supplierId: "",
      notes: "",
      items: [],
    });

  useEffect(() => {
    if (!order) {
      return;
    }

    setForm({
      supplierId:
        order.supplierId || "",

      notes:
        order.notes || "",

      items:
        order.items?.map(
          (item) => ({
            productId:
              item.productId,

            quantity:
              Number(
                item.quantity
              ),

            unitPrice:
              Number(
                item.unitPrice
              ),
          })
        ) || [],
    });
  }, [order]);

  function handleAddItem() {
    setForm((old) => ({
      ...old,

      items: [
        ...old.items,
        {
          productId: "",
          quantity: 1,
          unitPrice: 0,
        },
      ],
    }));
  }

  function handleRemoveItem(
    index
  ) {
    setForm((old) => ({
      ...old,

      items: old.items.filter(
        (_, i) =>
          i !== index
      ),
    }));
  }

  function updateItem(
    index,
    field,
    value
  ) {
    setForm((old) => ({
      ...old,

      items: old.items.map(
        (item, currentIndex) =>
          currentIndex === index
            ? {
                ...item,
                [field]:
                  value,
              }
            : item
      ),
    }));
  }

  async function handleSave(
    e
  ) {
    e.preventDefault();

    await onSubmit?.(form);
  }

  const total = useMemo(() => {
    return form.items.reduce(
      (acc, item) =>
        acc +
        Number(
          item.quantity || 0
        ) *
          Number(
            item.unitPrice || 0
          ),
      0
    );
  }, [form.items]);

  return (
    <form
      onSubmit={handleSave}
      className="space-y-6"
    >
      {order?.code && (
        <div
          className="
            bg-slate-50
            border
            rounded-xl
            p-4
          "
        >
          <div className="text-xs text-slate-500">
            Código do Pedido
          </div>

          <div className="font-semibold mt-1">
            {order.code}
          </div>
        </div>
      )}

      <div className="crud-form-section">
        <div className="crud-form-title">
          Dados Gerais
        </div>

        <div>
          <Select
            label="Fornecedor"
            value={
              form.supplierId
            }
            onChange={(e) =>
              setForm({
                ...form,
                supplierId:
                  e.target.value,
              })
            }
            options={suppliers.map(
              (
                supplier
              ) => ({
                value:
                  supplier.id,
                label:
                  supplier.name,
              })
            )}
          />
        </div>

        <div>
          <label className="crud-input-label">
            Observações
          </label>

          <textarea
            rows={4}
            value={
              form.notes
            }
            onChange={(e) =>
              setForm({
                ...form,
                notes:
                  e.target.value,
              })
            }
            className="crud-textarea"
          />
        </div>
      </div>

      <div className="crud-form-section">
        <div className="flex items-center justify-between mb-4">
          <div className="crud-form-title">
            Itens do Pedido
          </div>

          {!order && (
            <button
              type="button"
              onClick={
                handleAddItem
              }
              className="
                crud-btn
                crud-btn-primary
              "
            >
              <Plus
                size={16}
              />
              Adicionar Item
            </button>
          )}
        </div>

        <div className="space-y-4">
          {form.items.map(
            (
              item,
              index
            ) => (
              <div
                key={index}
                className="
                  grid
                  grid-cols-12
                  gap-4
                  items-end
                "
              >
                <div className="col-span-5">
                  <Select
                    label="Produto"
                    value={
                      item.productId
                    }
                    disabled={
                      !!order
                    }
                    onChange={(
                      e
                    ) =>
                      updateItem(
                        index,
                        "productId",
                        e.target
                          .value
                      )
                    }
                    options={products.map(
                      (
                        product
                      ) => ({
                        value:
                          product.id,
                        label: `${product.code} - ${product.name}`,
                      })
                    )}
                  />
                </div>

                <div className="col-span-2">
                  <Input
                    label="Quantidade"
                    type="number"
                    min="1"
                    disabled={
                      !!order
                    }
                    value={
                      item.quantity
                    }
                    onChange={(
                      e
                    ) =>
                      updateItem(
                        index,
                        "quantity",
                        e.target
                          .value
                      )
                    }
                  />
                </div>

                <div className="col-span-3">
                  <Input
                    label="Preço Unit."
                    type="number"
                    min="0"
                    step="0.01"
                    disabled={
                      !!order
                    }
                    value={
                      item.unitPrice
                    }
                    onChange={(
                      e
                    ) =>
                      updateItem(
                        index,
                        "unitPrice",
                        e.target
                          .value
                      )
                    }
                  />
                </div>

                {!order && (
                  <div className="col-span-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleRemoveItem(
                          index
                        )
                      }
                      className="
                        crud-btn
                        crud-btn-danger
                        w-full
                      "
                    >
                      <Trash2
                        size={16}
                      />
                    </button>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      </div>

      <div className="crud-form-section">
        <div className="flex justify-between items-center">
          <span className="font-medium">
            Total do Pedido
          </span>

          <span className="text-lg font-bold">
            R$ {total.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="crud-modal-footer">
        <button
          type="submit"
          disabled={
            loading
          }
          className="
            crud-btn
            crud-btn-primary
          "
        >
          {loading
            ? "Salvando..."
            : order
            ? "Atualizar Pedido"
            : "Salvar Pedido"}
        </button>
      </div>
    </form>
  );
}