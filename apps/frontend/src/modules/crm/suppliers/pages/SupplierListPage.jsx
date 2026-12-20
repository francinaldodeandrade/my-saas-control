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

import SupplierStatsCards
  from "../components/SupplierStatsCards";

import SupplierFilters
  from "../components/SupplierFilters";

import SupplierTable
  from "../components/SupplierTable";

import SupplierDrawerForm
  from "../components/SupplierDrawerForm";

import {
  useSuppliers,
} from "../../../../hooks/suppliers/useSuppliers";

import {
  useCreateSupplier,
} from "../../../../hooks/suppliers/useCreateSupplier";

import {
  useUpdateSupplier,
} from "../../../../hooks/suppliers/useUpdateSupplier";

import {
  useDeleteSupplier,
} from "../../../../hooks/suppliers/useDeleteSupplier";

export default function SupplierListPage() {
  const [modalOpen, setModalOpen] =
    useState(false);

  const [deleteOpen, setDeleteOpen] =
    useState(false);

  const [selectedSupplier,
    setSelectedSupplier] =
    useState(null);

  const [search, setSearch] =
    useState("");

  const [status, setStatus] =
    useState("");

  const {
    data: suppliers = [],
    isLoading,
  } = useSuppliers();

  const createSupplier =
    useCreateSupplier();

  const updateSupplier =
    useUpdateSupplier();

  const deleteSupplier =
    useDeleteSupplier();

  function handleCreate() {
    setSelectedSupplier(null);

    setModalOpen(true);
  }

  function handleEdit(
    supplier
  ) {
    setSelectedSupplier(
      supplier
    );

    setModalOpen(true);
  }

  function handleDelete(
    supplier
  ) {
    setSelectedSupplier(
      supplier
    );

    setDeleteOpen(true);
  }

  async function handleSubmit(
    payload
  ) {
    try {
      if (
        selectedSupplier
      ) {
        await updateSupplier.mutateAsync(
          {
            id:
              selectedSupplier.id,

            payload,
          }
        );
      } else {
        await createSupplier.mutateAsync(
          payload
        );
      }

      setModalOpen(false);

      setSelectedSupplier(
        null
      );
    } catch (error) {
      console.error(error);
    }
  }

  async function confirmDelete() {
    try {
      await deleteSupplier.mutateAsync(
        selectedSupplier.id
      );

      setDeleteOpen(false);

      setSelectedSupplier(
        null
      );
    } catch (error) {
      console.error(error);
    }
  }

  const filteredSuppliers =
    useMemo(() => {
      return suppliers.filter(
        (supplier) => {
          const searchMatch =
            !search ||
            supplier.name
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              ) ||
            supplier.document
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              ) ||
            supplier.email
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              );

          const statusMatch =
            !status ||
            (status ===
              "ACTIVE" &&
              supplier.active) ||
            (status ===
              "INACTIVE" &&
              !supplier.active);

          return (
            searchMatch &&
            statusMatch
          );
        }
      );
    }, [
      suppliers,
      search,
      status,
    ]);

  return (
    <CrudPage
      loading={isLoading}
      toolbar={
        <PageToolbar
          title="Fornecedores"
          subtitle="Gestão de fornecedores e parceiros comerciais"
          breadcrumbs={[
            "CRM",
            "Fornecedores",
          ]}
          actions={
            <PrimaryAction
              onClick={
                handleCreate
              }
            >
              Novo Fornecedor
            </PrimaryAction>
          }
        />
      }
      cards={
        <SupplierStatsCards
          suppliers={
            suppliers
          }
        />
      }
      filters={
        <SupplierFilters
          search={
            search
          }
          setSearch={
            setSearch
          }
          status={
            status
          }
          setStatus={
            setStatus
          }
        />
      }
      table={
        <SupplierTable
          suppliers={
            filteredSuppliers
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
            open={
              modalOpen
            }
            title={
              selectedSupplier
                ? "Editar Fornecedor"
                : "Novo Fornecedor"
            }
            onClose={() => {
              setModalOpen(
                false
              );

              setSelectedSupplier(
                null
              );
            }}
          >
            <SupplierDrawerForm
              supplier={
                selectedSupplier
              }
              onSubmit={
                handleSubmit
              }
              onSuccess={() => {
                setModalOpen(
                  false
                );

                setSelectedSupplier(
                  null
                );
              }}
            />
          </CrudModal>

          <ConfirmDialog
            open={
              deleteOpen
            }
            title="Excluir Fornecedor"
            message={`Deseja realmente excluir "${selectedSupplier?.name}"?`}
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