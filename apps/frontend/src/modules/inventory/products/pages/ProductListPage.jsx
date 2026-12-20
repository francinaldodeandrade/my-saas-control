import { useMemo, useState } from "react";

import CrudPage from "../../../../components/crud/CrudPage";
import CrudModal from "../../../../components/crud/CrudModal";
import ConfirmDialog from "../../../../components/crud/ConfirmDialog";

import PageToolbar from "../../../../components/crud/PageToolbar";
import PrimaryAction from "../../../../components/crud/PrimaryAction";

import ProductStatsCards from "../components/ProductStatsCards";
import ProductFilters from "../components/ProductFilters";
import ProductTable from "../components/ProductTable";
import ProductDrawerForm from "../components/ProductDrawerForm";

import { useProducts } from "../../../../hooks/products/useProducts";
import { useCreateProduct } from "../../../../hooks/products/useCreateProduct";
import { useUpdateProduct } from "../../../../hooks/products/useUpdateProduct";
import { useDeleteProduct } from "../../../../hooks/products/useDeleteProduct";

import { useCategories } from "../../../../hooks/categories/useCategories";
import { useUnits } from "../../../../hooks/units/useUnits";

export default function ProductListPage() {
  const [modalOpen, setModalOpen] =
    useState(false);

  const [deleteOpen, setDeleteOpen] =
    useState(false);

  const [selectedProduct, setSelectedProduct] =
    useState(null);

  const [search, setSearch] =
    useState("");

  const [type, setType] =
    useState("");

  const [status, setStatus] =
  useState("");

  const {
    data: products = [],
    isLoading,
  } = useProducts();

  const {
    data: categoriesData = [],
  } = useCategories();

  const {
    data: unitsData = [],
  } = useUnits();

  const createProduct =
    useCreateProduct();

  const updateProduct =
    useUpdateProduct();

  const deleteProduct =
    useDeleteProduct();

  const categories =
    categoriesData.map(
      (category) => ({
        label: category.name,
        value: category.id,
      })
    );

  const units =
    unitsData.map((unit) => ({
      label: unit.name,
      value: unit.id,
    }));


    const filteredProducts =
  useMemo(() => {
    return products.filter(
      (product) => {
        const searchMatch =
          !search ||
          product.name
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            );

        const typeMatch =
          !type ||
          product.productType === type;

        const statusMatch =
          !status ||
          (status ===
            "ACTIVE" &&
            product.active) ||
          (status ===
            "INACTIVE" &&
            !product.active);

        return (
          searchMatch &&
          typeMatch &&
          statusMatch
        );
      }
    );
  }, [
    products,
    search,
    type,
    status,
  ]);

  function handleCreate() {
    setSelectedProduct(null);
    setModalOpen(true);
  }

  function handleEdit(product) {
    setSelectedProduct(
      product
    );

    setModalOpen(true);
  }

  function handleDelete(product) {
    setSelectedProduct(
      product
    );

    setDeleteOpen(true);
  }

  async function handleSubmit(
    payload
  ) {
    try {
      if (
        selectedProduct
      ) {
        await updateProduct.mutateAsync(
          {
            id:
              selectedProduct.id,

            payload,
          }
        );
      } else {
        await createProduct.mutateAsync(
          payload
        );
      }

      setModalOpen(false);
      setSelectedProduct(
        null
      );
    } catch (error) {
      console.error(error);
    }
  }

  async function confirmDelete() {
    try {
      await deleteProduct.mutateAsync(
        selectedProduct.id
      );

      setDeleteOpen(false);

      setSelectedProduct(
        null
      );
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <CrudPage
      loading={isLoading}
      toolbar={
        <PageToolbar
          title="Produtos"
          subtitle="Gestão de produtos e serviços"
          breadcrumbs={[
            "Estoque",
            "Produtos",
          ]}
          actions={
            <PrimaryAction
              onClick={
                handleCreate
              }
            >
              Novo Produto
            </PrimaryAction>
          }
        />
      }
      cards={
        <ProductStatsCards
          products={
            products
          }
        />
      }
      filters={
        <ProductFilters
          search={search}
          setSearch={
            setSearch
          }
          type={type}
          setType={setType}
          status={status}
          setStatus={setStatus}
        />
      }
      table={
        <ProductTable
          products={
            filteredProducts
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
            size="lg"
            title={
              selectedProduct
                ? "Editar Produto"
                : "Novo Produto"
            }
            onClose={() => {
              setModalOpen(
                false
              );

              setSelectedProduct(
                null
              );
            }}
          >
            <ProductDrawerForm
              product={
                selectedProduct
              }
              categories={
                categories
              }
              units={units}
              onSubmit={
                handleSubmit
              }
              onSuccess={() => {
                setModalOpen(
                  false
                );

                setSelectedProduct(
                  null
                );
              }}
            />
          </CrudModal>

          <ConfirmDialog
            open={
              deleteOpen
            }
            title="Excluir Produto"
            message={`Deseja realmente excluir o produto "${selectedProduct?.name}"?`}
            loading={
              deleteProduct.isPending
            }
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