import {
  useMemo,
  useState,
} from "react";

import CrudPage
  from "../../../../components/crud/CrudPage";

import PageToolbar
  from "../../../../components/crud/PageToolbar";

import ReceivingStatsCards
  from "../components/ReceivingStatsCards";

import ReceivingFilters
  from "../components/ReceivingFilters";

import ReceivingTable
  from "../components/ReceivingTable";

import ReceivingEmptyState
  from "../components/ReceivingEmptyState";

import {
  usePurchaseOrders,
} from "../../purchase-orders/hooks/usePurchaseOrders";

export default function ReceivingListPage() {
  const [search, setSearch] =
    useState("");

  const [period, setPeriod] =
    useState("MONTH");

  const {
    data: orders = [],
    isLoading,
  } = usePurchaseOrders();

  const today =
    new Date();

 const receivedOrders = 
    useMemo(() => {
      return orders.filter(
        (order) =>
          order.status ===
          "RECEIVED"
      );
    }, [orders]);

  const filteredOrders =
    useMemo(() => {
      return receivedOrders.filter(
        (order) => {
          const issueDate =
            new Date(
              order.issueDate
            );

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

          let periodMatch =
            true;

          if (
            period ===
            "TODAY"
          ) {
            periodMatch =
              issueDate.toDateString() ===
              today.toDateString();
          }

          if (
            period ===
            "WEEK"
          ) {
            const weekAgo =
              new Date();

            weekAgo.setDate(
              today.getDate() -
                7
            );

            periodMatch =
              issueDate >=
              weekAgo;
          }

          if (
            period ===
            "MONTH"
          ) {
            periodMatch =
              issueDate.getMonth() ===
                today.getMonth() &&
              issueDate.getFullYear() ===
                today.getFullYear();
          }

          if (
            period ===
            "YEAR"
          ) {
            periodMatch =
              issueDate.getFullYear() ===
              today.getFullYear();
          }

          return (
            searchMatch &&
            periodMatch
          );
        }
      );
    }, [
      receivedOrders,
      search,
      period,
      today,
    ]);

  const previousMonthOrders =
    useMemo(() => {
      const previousMonth =
        new Date();

      previousMonth.setMonth(
        previousMonth.getMonth() -
          1
      );

      return receivedOrders.filter(
        (order) => {
          const date =
            new Date(
              order.issueDate
            );

          return (
            date.getMonth() ===
              previousMonth.getMonth() &&
            date.getFullYear() ===
              previousMonth.getFullYear()
          );
        }
      );
    }, [receivedOrders]);

  return (
    <CrudPage
      loading={isLoading}
      toolbar={
        <PageToolbar
          title="Recebimentos"
          subtitle="Controle de recebimentos de compras"
          breadcrumbs={[
            "Compras",
            "Recebimentos",
          ]}
        />
      }
      cards={
        <ReceivingStatsCards
          orders={
            filteredOrders
          }
          previousOrders={
            previousMonthOrders
          }
        />
      }
      filters={
        <ReceivingFilters
          search={search}
          setSearch={
            setSearch
          }
          period={period}
          setPeriod={
            setPeriod
          }
        />
      }
      table={
        filteredOrders.length >
        0 ? (
          <ReceivingTable
            orders={
              filteredOrders
            }
          />
        ) : (
          <ReceivingEmptyState />
        )
      }
    />
  );
}