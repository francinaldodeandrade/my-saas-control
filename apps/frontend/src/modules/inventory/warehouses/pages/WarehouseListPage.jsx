import { useMemo, useState } from "react";

import CrudPage
  from "../../../../components/crud/CrudPage";

import CrudModal
  from "../../../../components/crud/CrudModal";

import ConfirmDialog
  from "../../../../components/crud/ConfirmDialog";

import PageToolbar
  from "../../../../components/crud/PageToolbar";

import PrimaryAction
  from "../../../../components/crud/PrimaryAction";

import WarehouseStatsCards
  from "../components/WarehouseStatsCards";

import WarehouseFilters
  from "../components/WarehouseFilters";

import WarehouseTable
  from "../components/WarehouseTable";

import WarehouseDrawerForm
  from "../components/WarehouseDrawerForm";

import {
  useWarehouses,
} from "../../../../hooks/warehouses/useWarehouses";

import {
  useCreateWarehouse,
} from "../../../../hooks/warehouses/useCreateWarehouse";

import {
  useUpdateWarehouse,
} from "../../../../hooks/warehouses/useUpdateWarehouse";

import {
  useDeleteWarehouse,
} from "../../../../hooks/warehouses/useDeleteWarehouse";

export default function WarehouseListPage() {
  const [modalOpen, setModalOpen] =
    useState(false);

  const [deleteOpen, setDeleteOpen] =
    useState(false);

  const [selectedWarehouse,
    setSelectedWarehouse] =
    useState(null);

  const [search, setSearch] =
    useState("");

  const [status, setStatus] =
    useState("");

  const {
    data: warehouses = [],
    isLoading,
  } = useWarehouses();

  const createWarehouse =
    useCreateWarehouse();

  const updateWarehouse =
    useUpdateWarehouse();

  const deleteWarehouse =
    useDeleteWarehouse();

  function handleCreate() {
    setSelectedWarehouse(null);

    setModalOpen(true);
  }

  function handleEdit(
    warehouse
  ) {
    setSelectedWarehouse(
      warehouse
    );

    setModalOpen(true);
  }

  function handleDelete(
    warehouse
  ) {
    setSelectedWarehouse(
      warehouse
    );

    setDeleteOpen(true);
  }

  async function handleSubmit(
    payload
  ) {
    try {
      if (
        selectedWarehouse
      ) {
        await updateWarehouse.mutateAsync(
          {
            id:
              selectedWarehouse.id,

            payload,
          }
        );
      } else {
        await createWarehouse.mutateAsync(
          payload
        );
      }

      setModalOpen(false);

      setSelectedWarehouse(
        null
      );
    } catch (error) {
      console.error(error);
    }
  }

  async function confirmDelete() {
    try {
      await deleteWarehouse.mutateAsync(
        selectedWarehouse.id
      );

      setDeleteOpen(false);

      setSelectedWarehouse(
        null
      );
    } catch (error) {
      console.error(error);
    }
  }

  const filteredWarehouses =
    useMemo(() => {
      return warehouses.filter(
        (warehouse) => {
          const searchMatch =
            !search ||
            warehouse.name
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              ) ||
            warehouse.code
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              );

          const statusMatch =
            !status ||
            (status ===
              "ACTIVE" &&
              warehouse.active) ||
            (status ===
              "INACTIVE" &&
              !warehouse.active);

          return (
            searchMatch &&
            statusMatch
          );
        }
      );
    }, [
      warehouses,
      search,
      status,
    ]);

  return (
    <CrudPage
      loading={isLoading}
      toolbar={
        <PageToolbar
          title="Depósitos"
          subtitle="Gestão de depósitos e estoques físicos"
          breadcrumbs={[
            "Estoque",
            "Depósitos",
          ]}
          actions={
            <PrimaryAction
              onClick={
                handleCreate
              }
            >
              Novo Depósito
            </PrimaryAction>
          }
        />
      }
      cards={
        <WarehouseStatsCards
          warehouses={
            warehouses
          }
        />
      }
      filters={
        <WarehouseFilters
          search={search}
          setSearch={
            setSearch
          }
          status={status}
          setStatus={
            setStatus
          }
        />
      }
      table={
        <WarehouseTable
          warehouses={
            filteredWarehouses
          }
          onEdit={
            handleEdit
          }
          onDelete={
            handleDelete
          }
        />
      }
      dialogs={
        <>
          <CrudModal
            open={modalOpen}
            title={
              selectedWarehouse
                ? "Editar Depósito"
                : "Novo Depósito"
            }
            onClose={() => {
              setModalOpen(
                false
              );

              setSelectedWarehouse(
                null
              );
            }}
          >
            <WarehouseDrawerForm
              warehouse={
                selectedWarehouse
              }
              onSubmit={
                handleSubmit
              }
              onSuccess={() => {
                setModalOpen(
                  false
                );

                setSelectedWarehouse(
                  null
                );
              }}
            />
          </CrudModal>

          <ConfirmDialog
            open={
              deleteOpen
            }
            title="Excluir Depósito"
            message={`Deseja realmente excluir "${selectedWarehouse?.name}"?`}
            onClose={() =>
              setDeleteOpen(
                false
              )
            }
            onConfirm={
              confirmDelete
            }
          />
        </>
      }
    />
  );
}