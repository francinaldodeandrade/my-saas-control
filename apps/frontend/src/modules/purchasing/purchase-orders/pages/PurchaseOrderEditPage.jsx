import { useParams }
  from "react-router-dom";

import { useNavigate }
  from "react-router-dom";

import CrudPage
  from "../../../../components/crud/CrudPage";

import PageToolbar
  from "../../../../components/crud/PageToolbar";

import PurchaseOrderForm
  from "../components/PurchaseOrderForm";

import {
  usePurchaseOrder,
} from "../hooks/usePurchaseOrder";

import {
  useUpdatePurchaseOrder,
} from "../hooks/useUpdatePurchaseOrder";

export default function PurchaseOrderEditPage() {
  const { id } =
    useParams();

  const navigate =
    useNavigate();

  const {
    data: order,
    isLoading,
  } =
    usePurchaseOrder(
      id
    );

  const updateOrder =
    useUpdatePurchaseOrder();

  async function handleSubmit(
    payload
  ) {
    try {
      await updateOrder.mutateAsync(
        {
          id,
          payload,
        }
      );

      navigate(
        "/purchasing/orders"
      );
    } catch (error) {
      console.error(error);
    }
  }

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
          subtitle="Editar pedido de compra"
          breadcrumbs={[
            "Compras",
            "Pedidos",
            order?.code,
          ]}
        />
      }
      table={
        order && (
          <PurchaseOrderForm
            order={order}
            loading={
              updateOrder.isPending
            }
            onSubmit={
              handleSubmit
            }
          />
        )
      }
    />
  );
}