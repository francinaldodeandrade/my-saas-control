import { useMemo, useState }
  from "react";

import { useNavigate }
  from "react-router-dom";

import CrudPage
  from "../../../../components/crud/CrudPage";

import PageToolbar
  from "../../../../components/crud/PageToolbar";

import PrimaryAction
  from "../../../../components/crud/PrimaryAction";

import PurchaseOrderTable
  from "../components/PurchaseOrderTable";

import PurchaseOrderFilters
  from "../components/PurchaseOrderFilters";

import PurchaseOrderStatsCards
  from "../components/PurchaseOrderStatsCards";

import {
  usePurchaseOrders,
} from "../hooks/usePurchaseOrders";

import {
  useSuppliers,
} from "../../../../hooks/suppliers/useSuppliers";

export default function PurchaseOrderListPage() {
  const navigate =
    useNavigate();

  const [search, setSearch] =
    useState("");

  const [status, setStatus] =
    useState("");

  const [supplier, setSupplier] =
    useState("");

  const {
    data: orders = [],
    isLoading,
  } = usePurchaseOrders();

  const {
    data: suppliers = [],
  } = useSuppliers();

  const filteredOrders =
    useMemo(() => {
      return orders.filter(
        (order) => {
          const searchMatch =
            !search ||
            order.code
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              ) ||
            order.supplier?.name
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              );

          const statusMatch =
            !status ||
            order.status ===
              status;

          const supplierMatch =
            !supplier ||
            order.supplierId ===
              supplier;

          return (
            searchMatch &&
            statusMatch &&
            supplierMatch
          );
        }
      );
    }, [
      orders,
      search,
      status,
      supplier,
    ]);

  return (
    <CrudPage
      loading={isLoading}
      toolbar={
        <PageToolbar
          title="Pedidos de Compra"
          subtitle="Gestão de compras e recebimentos"
          breadcrumbs={[
            "Compras",
            "Pedidos",
          ]}
          actions={
            <PrimaryAction
              onClick={() =>
                navigate(
                  "/purchasing/orders/new"
                )
              }
            >
              Novo Pedido
            </PrimaryAction>
          }
        />
      }
      cards={
        <PurchaseOrderStatsCards
          orders={orders}
        />
      }
      filters={
        <PurchaseOrderFilters
          search={search}
          setSearch={
            setSearch
          }
          status={status}
          setStatus={
            setStatus
          }
          supplier={
            supplier
          }
          setSupplier={
            setSupplier
          }
          suppliers={
            suppliers
          }
        />
      }
      table={
        <PurchaseOrderTable
          orders={
            filteredOrders
          }
        />
      }
    />
  );
}