import {
  useParams,
} from "react-router-dom";

import CrudPage
  from "../../../../components/crud/CrudPage";

import PageToolbar
  from "../../../../components/crud/PageToolbar";

import PurchaseStatusBadge
  from "../components/PurchaseStatusBadge";

import {
  usePurchaseOrder,
} from "../hooks/usePurchaseOrder";

export default function PurchaseOrderViewPage() {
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
        Pedido não encontrado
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
            "Pedido"
          }
          subtitle="Detalhes do pedido de compra"
          breadcrumbs={[
            "Compras",
            "Pedidos",
            order?.code,
          ]}
        />
      }
      table={
        order && (
          <div className="space-y-6">
            <div className="crud-form-section">
              <div className="crud-form-title">
                Dados Gerais
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <strong>
                    Código:
                  </strong>{" "}
                  {order.code}
                </div>

                <div>
                  <strong>
                    Status:
                  </strong>{" "}
                  <PurchaseStatusBadge
                    status={
                      order.status
                    }
                  />
                </div>

                <div>
                  <strong>
                    Fornecedor:
                  </strong>{" "}
                  {
                    order
                      .supplier
                      ?.name
                  }
                </div>

                <div>
                  <strong>
                    Data:
                  </strong>{" "}
                  {new Date(
                    order.issueDate
                  ).toLocaleDateString(
                    "pt-BR"
                  )}
                </div>
              </div>
            </div>

            <div className="crud-form-section">
              <div className="crud-form-title">
                Itens
              </div>

              <table className="w-full">
                <thead>
                  <tr>
                    <th>
                      Produto
                    </th>

                    <th>
                      Quantidade
                    </th>

                    <th>
                      Unitário
                    </th>

                    <th>
                      Total
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {order.items.map(
                    (
                      item
                    ) => (
                      <tr
                        key={
                          item.id
                        }
                      >
                        <td>
                          {
                            item
                              .product
                              ?.name
                          }
                        </td>

                        <td>
                          {
                            item.quantity
                          }
                        </td>

                        <td>
                          {Number(
                            item.unitPrice
                          ).toLocaleString(
                            "pt-BR",
                            {
                              style:
                                "currency",
                              currency:
                                "BRL",
                            }
                          )}
                        </td>

                        <td>
                          {Number(
                            item.totalPrice
                          ).toLocaleString(
                            "pt-BR",
                            {
                              style:
                                "currency",
                              currency:
                                "BRL",
                            }
                          )}
                        </td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>

            <div className="crud-form-section">
              <div className="flex justify-between">
                <span className="font-semibold">
                  Total do Pedido
                </span>

                <span className="text-xl font-bold">
                  {Number(
                    order.totalAmount
                  ).toLocaleString(
                    "pt-BR",
                    {
                      style:
                        "currency",
                      currency:
                        "BRL",
                    }
                  )}
                </span>
              </div>
            </div>

            {order.notes && (
              <div className="crud-form-section">
                <div className="crud-form-title">
                  Observações
                </div>

                <p>
                  {
                    order.notes
                  }
                </p>
              </div>
            )}
          </div>
        )
      }
    />
  );
}