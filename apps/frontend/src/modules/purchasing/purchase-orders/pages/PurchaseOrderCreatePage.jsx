import { useNavigate }
  from "react-router-dom";

import CrudPage
  from "../../../../components/crud/CrudPage";

import PageToolbar
  from "../../../../components/crud/PageToolbar";

import PurchaseOrderForm
  from "../components/PurchaseOrderForm";

import {
  useCreatePurchaseOrder,
} from "../hooks/useCreatePurchaseOrder";

export default function PurchaseOrderCreatePage() {
  const navigate =
    useNavigate();

  const createOrder =
    useCreatePurchaseOrder();

  async function handleSubmit(
    payload
  ) {
    try {
      await createOrder.mutateAsync(
        payload
      );

      navigate(
        "/purchasing/orders"
      );
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <CrudPage
      toolbar={
        <PageToolbar
          title="Novo Pedido de Compra"
          subtitle="Cadastro de pedido de compra"
          breadcrumbs={[
            "Compras",
            "Pedidos",
            "Novo",
          ]}
        />
      }
      table={
        <PurchaseOrderForm
          loading={
            createOrder.isPending
          }
          onSubmit={
            handleSubmit
          }
        />
      }
    />
  );
}