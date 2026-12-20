import { useMemo, useState } from "react";

import CrudPage from "../../../../components/crud/CrudPage";
import CrudModal from "../../../../components/crud/CrudModal";
import ConfirmDialog from "../../../../components/crud/ConfirmDialog";

import PageToolbar from "../../../../components/crud/PageToolbar";
import PrimaryAction from "../../../../components/crud/PrimaryAction";

import StockMovementStatsCards from "../components/StockMovementStatsCards";
import StockMovementFilters from "../components/StockMovementFilters";
import StockMovementTable from "../components/StockMovementTable";
import StockMovementForm from "../components/StockMovementForm";

import {
  useProducts,
} from "../../../../hooks/products/useProducts";

import {
  useWarehouses,
} from "../../../../hooks/warehouses/useWarehouses";

import {
  useStockMovements,
} from "../hooks/useStockMovements";

import {
  useCreateStockMovement,
} from "../hooks/useCreateStockMovement";

export default function StockMovementsPage() {
  const {
  data: products = [],
} = useProducts();

const {
  data: warehouses = [],
} = useWarehouses();

  const [modalOpen, setModalOpen] =
    useState(false);

  const [deleteOpen, setDeleteOpen] =
    useState(false);

  const [selectedMovement,
    setSelectedMovement] =
    useState(null);

  const [search, setSearch] =
    useState("");

  const [type, setType] =
    useState("");

  const {
    data: movements = [],
    isLoading,
  } = useStockMovements();

  const createMovement =
    useCreateStockMovement();

  const filteredMovements =
    useMemo(() => {
      return movements.filter(
        (movement) => {
          const searchMatch =
            !search ||
            movement.product?.name
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              );

          const typeMatch =
            !type ||
            movement.type === type;

          return (
            searchMatch &&
            typeMatch
          );
        }
      );
    }, [
      movements,
      search,
      type,
    ]);

  function handleCreate() {
    setSelectedMovement(null);
    setModalOpen(true);
  }

  function handleEdit(
    movement
  ) {
    setSelectedMovement(
      movement
    );

    setModalOpen(true);
  }

  function handleDelete(
    movement
  ) {
    setSelectedMovement(
      movement
    );

    setDeleteOpen(true);
  }

  async function handleSubmit(
    payload
  ) {
    try {
      await createMovement.mutateAsync(
        payload
      );

      setModalOpen(false);

      setSelectedMovement(
        null
      );
    } catch (error) {
      console.error(error);
    }
  }

  async function confirmDelete() {
    console.log(
      "Excluir movimentação",
      selectedMovement
    );

    setDeleteOpen(false);
  }

  return (
    <CrudPage
      loading={isLoading}
      toolbar={
        <PageToolbar
          title="Movimentações de Estoque"
          subtitle="Controle de entradas, saídas e ajustes"
          breadcrumbs={[
            "Estoque",
            "Movimentações",
          ]}
          actions={
            <PrimaryAction
              onClick={
                handleCreate
              }
            >
              Nova Movimentação
            </PrimaryAction>
          }
        />
      }
      cards={
        <StockMovementStatsCards
          movements={movements}
        />
      }
      filters={
        <StockMovementFilters
          search={search}
          setSearch={setSearch}
          type={type}
          setType={setType}
        />
      }
      table={
        <StockMovementTable
          movements={
            filteredMovements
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
              selectedMovement
                ? "Editar Movimentação"
                : "Nova Movimentação"
            }
            onClose={() => {
              setModalOpen(false);

              setSelectedMovement(
                null
              );
            }}
          >
            <StockMovementForm
  movement={selectedMovement}
  products={products}
  warehouses={warehouses}
  onSubmit={handleSubmit}
  onSuccess={() => {
    setModalOpen(false);
    setSelectedMovement(null);
  }}
/>
          </CrudModal>

          <ConfirmDialog
            open={deleteOpen}
            title="Excluir Movimentação"
            message="Deseja realmente excluir esta movimentação?"
            onClose={() =>
              setDeleteOpen(false)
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