import { useMemo, useState } from "react";

import CrudPage from "../../../../components/crud/CrudPage";
import CrudModal from "../../../../components/crud/CrudModal";
import ConfirmDialog from "../../../../components/crud/ConfirmDialog";

import PageToolbar from "../../../../components/crud/PageToolbar";
import PrimaryAction from "../../../../components/crud/PrimaryAction";

import CategoryTable from "../components/CategoryTable";
import CategoryFilters from "../components/CategoryFilters";
import CategoryStatsCards from "../components/CategoryStatsCards";
import CategoryDrawerForm from "../components/CategoryDrawerForm";

import { useCategories }
  from "../../../../hooks/categories/useCategories";

import { useCreateCategory }
  from "../../../../hooks/categories/useCreateCategory";

import { useUpdateCategory }
  from "../../../../hooks/categories/useUpdateCategory";

import { useDeleteCategory }
  from "../../../../hooks/categories/useDeleteCategory";

export default function CategoryListPage() {
  const [modalOpen, setModalOpen] =
    useState(false);

  const [deleteOpen, setDeleteOpen] =
    useState(false);

  const [selectedCategory,
    setSelectedCategory] =
    useState(null);

  const [search, setSearch] =
    useState("");

  const [status, setStatus] =
    useState("");

  const {
    data: categories = [],
    isLoading,
  } = useCategories();

  const createCategory =
    useCreateCategory();

  const updateCategory =
    useUpdateCategory();

  const deleteCategory =
    useDeleteCategory();

  function handleCreate() {
    setSelectedCategory(null);
    setModalOpen(true);
  }

  function handleEdit(
    category
  ) {
    setSelectedCategory(
      category
    );

    setModalOpen(true);
  }

  function handleDelete(
    category
  ) {
    setSelectedCategory(
      category
    );

    setDeleteOpen(true);
  }

  async function handleSubmit(
    payload
  ) {
    try {
      if (
        selectedCategory
      ) {
        await updateCategory.mutateAsync(
          {
            id:
              selectedCategory.id,

            payload,
          }
        );
      } else {
        await createCategory.mutateAsync(
          payload
        );
      }

      setModalOpen(false);

      setSelectedCategory(
        null
      );
    } catch (error) {
      console.error(error);
    }
  }

  async function confirmDelete() {
    try {
      await deleteCategory.mutateAsync(
        selectedCategory.id
      );

      setDeleteOpen(false);

      setSelectedCategory(
        null
      );
    } catch (error) {
      console.error(error);
    }
  }

  const filteredCategories =
    useMemo(() => {
      return categories.filter(
        (category) => {
          const searchMatch =
            !search ||
            category.name
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              );

          const statusMatch =
            !status ||
            (status ===
              "ACTIVE" &&
              category.active) ||
            (status ===
              "INACTIVE" &&
              !category.active);

          return (
            searchMatch &&
            statusMatch
          );
        }
      );
    }, [
      categories,
      search,
      status,
    ]);

  return (
    <CrudPage
      loading={isLoading}
      toolbar={
        <PageToolbar
          title="Categorias"
          subtitle="Gestão de categorias de produtos"
          breadcrumbs={[
            "Estoque",
            "Categorias",
          ]}
          actions={
            <PrimaryAction
              onClick={
                handleCreate
              }
            >
              Nova Categoria
            </PrimaryAction>
          }
        />
      }
      cards={
        <CategoryStatsCards
          categories={
            categories
          }
        />
      }
      filters={
        <CategoryFilters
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
        <CategoryTable
          categories={
            filteredCategories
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
              selectedCategory
                ? "Editar Categoria"
                : "Nova Categoria"
            }
            onClose={() => {
              setModalOpen(
                false
              );

              setSelectedCategory(
                null
              );
            }}
          >
            <CategoryDrawerForm
              category={
                selectedCategory
              }
              onSubmit={
                handleSubmit
              }
              onSuccess={() => {
                setModalOpen(
                  false
                );

                setSelectedCategory(
                  null
                );
              }}
            />
          </CrudModal>

          <ConfirmDialog
            open={
              deleteOpen
            }
            title="Excluir Categoria"
            message={`Deseja realmente excluir "${selectedCategory?.name}"?`}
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