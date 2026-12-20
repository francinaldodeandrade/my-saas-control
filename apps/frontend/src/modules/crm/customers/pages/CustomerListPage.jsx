// import PageHeader from "../../../../components/ui/PageHeader";
// import CustomerTable from "../components/CustomerTable";
// import Loading from "../../../../components/ui/Loading";
// import Button from "../../../../components/ui/Button";
// import { useCustomer } from "../../../../hooks/customers/useCustomer";
// import { useUpdateCustomer } from "../../../../hooks/customers/useUpdateCustomer";

// import { useNavigate } from "react-router-dom";

// export default function CustomerListPage() {
//   const navigate = useNavigate();

//   const { data, isLoading } =
//     useCustomers();

//   if (isLoading) {
//     return <Loading />;
//   }

//   return (
//     <>
//       <PageHeader
//         title="Clientes"
//         actions={
//           <Button
//             onClick={() =>
//               navigate(
//                 "/crm/customers/new"
//               )
//             }
//           >
//             Novo Cliente
//           </Button>
//         }
//       />

//       <CustomerTable
//         customers={data || []}
//       />
//     </>
//   );
// }

// import { useCustomers } from "../../../../hooks/customers/useCustomers";

// export default function CustomerListPage() {
//   const {
//     data,
//     isLoading,
//     error,
//   } = useCustomers();

//   console.log("CLIENTES", data);
//   console.log("ERRO", error);

//   if (isLoading) {
//     return <h1>Carregando...</h1>;
//   }

//   if (error) {
//     return (
//       <pre>
//         {JSON.stringify(
//           error,
//           null,
//           2
//         )}
//       </pre>
//     );
//   }

//   return (
//     <pre>
//       {JSON.stringify(
//         data,
//         null,
//         2
//       )}
//     </pre>
//   );
// }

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

import CustomerStatsCards
  from "../components/CustomerStatsCards";

import CustomerFilters
  from "../components/CustomerFilters";

import CustomerTable
  from "../components/CustomerTable";

import CustomerDrawerForm
  from "../components/CustomerDrawerForm";

import {
  useCustomers,
} from "../../../../hooks/customers/useCustomers";

import {
  useCreateCustomer,
} from "../../../../hooks/customers/useCreateCustomer";

import {
  useUpdateCustomer,
} from "../../../../hooks/customers/useUpdateCustomer";

import {
  useDeleteCustomer,
} from "../../../../hooks/customers/useDeleteCustomer";

export default function CustomerListPage() {
  const [modalOpen, setModalOpen] =
    useState(false);

  const [deleteOpen, setDeleteOpen] =
    useState(false);

  const [selectedCustomer,
    setSelectedCustomer] =
    useState(null);

  const [search, setSearch] =
    useState("");

  const [status, setStatus] =
    useState("");

  const {
    data: customers = [],
    isLoading,
  } = useCustomers();

  const createCustomer =
    useCreateCustomer();

  const updateCustomer =
    useUpdateCustomer();

  const deleteCustomer =
    useDeleteCustomer();

  function handleCreate() {
    setSelectedCustomer(null);

    setModalOpen(true);
  }

  function handleEdit(
    customer
  ) {
    setSelectedCustomer(
      customer
    );

    setModalOpen(true);
  }

  function handleDelete(
    customer
  ) {
    setSelectedCustomer(
      customer
    );

    setDeleteOpen(true);
  }

  async function handleSubmit(
    payload
  ) {
    try {
      if (
        selectedCustomer
      ) {
        await updateCustomer.mutateAsync(
          {
            id:
              selectedCustomer.id,

            payload,
          }
        );
      } else {
        await createCustomer.mutateAsync(
          payload
        );
      }

      setModalOpen(false);

      setSelectedCustomer(
        null
      );
    } catch (error) {
      console.error(error);
    }
  }

  async function confirmDelete() {
    try {
      await deleteCustomer.mutateAsync(
        selectedCustomer.id
      );

      setDeleteOpen(false);

      setSelectedCustomer(
        null
      );
    } catch (error) {
      console.error(error);
    }
  }

  const filteredCustomers =
    useMemo(() => {
      return customers.filter(
        (customer) => {
          const searchMatch =
            !search ||
            customer.name
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              ) ||
            customer.document
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              ) ||
            customer.email
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              );

          const statusMatch =
            !status ||
            (status ===
              "ACTIVE" &&
              customer.active) ||
            (status ===
              "INACTIVE" &&
              !customer.active);

          return (
            searchMatch &&
            statusMatch
          );
        }
      );
    }, [
      customers,
      search,
      status,
    ]);

  return (
    <CrudPage
      loading={isLoading}
      toolbar={
        <PageToolbar
          title="Clientes"
          subtitle="Gestão de clientes e relacionamento comercial"
          breadcrumbs={[
            "CRM",
            "Clientes",
          ]}
          actions={
            <PrimaryAction
              onClick={
                handleCreate
              }
            >
              Novo Cliente
            </PrimaryAction>
          }
        />
      }
      cards={
        <CustomerStatsCards
          customers={
            customers
          }
        />
      }
      filters={
        <CustomerFilters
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
        <CustomerTable
          customers={
            filteredCustomers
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
              selectedCustomer
                ? "Editar Cliente"
                : "Novo Cliente"
            }
            onClose={() => {
              setModalOpen(
                false
              );

              setSelectedCustomer(
                null
              );
            }}
          >
            <CustomerDrawerForm
              customer={
                selectedCustomer
              }
              onSubmit={
                handleSubmit
              }
              onSuccess={() => {
                setModalOpen(
                  false
                );

                setSelectedCustomer(
                  null
                );
              }}
            />
          </CrudModal>

          <ConfirmDialog
            open={
              deleteOpen
            }
            title="Excluir Cliente"
            message={`Deseja realmente excluir "${selectedCustomer?.name}"?`}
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