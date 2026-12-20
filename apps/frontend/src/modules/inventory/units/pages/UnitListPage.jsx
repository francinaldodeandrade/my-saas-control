import { useMemo, useState } from "react";

import CrudPage
  from "../../../../components/crud/CrudPage";

import CrudModal
  from "../../../../components/crud/CrudModal";

import PageToolbar
  from "../../../../components/crud/PageToolbar";

import PrimaryAction
  from "../../../../components/crud/PrimaryAction";

import UnitStatsCards
  from "../components/UnitStatsCards";

import UnitFilters
  from "../components/UnitFilters";

import UnitTable
  from "../components/UnitTable";

import UnitDrawerForm
  from "../components/UnitDrawerForm";

import {
  useUnits,
} from "../../../../hooks/units/useUnits";

import {
  useCreateUnit,
} from "../../../../hooks/units/useCreateUnit";

import {
  useUpdateUnit,
} from "../../../../hooks/units/useUpdateUnit";

export default function UnitListPage() {
  const [modalOpen, setModalOpen] =
    useState(false);

  const [selectedUnit,
    setSelectedUnit] =
    useState(null);

  const [search, setSearch] =
    useState("");

  const {
    data: units = [],
    isLoading,
  } = useUnits();

  const createUnit =
    useCreateUnit();

  const updateUnit =
    useUpdateUnit();

  function handleCreate() {
    setSelectedUnit(null);

    setModalOpen(true);
  }

  function handleEdit(
    unit
  ) {
    setSelectedUnit(unit);

    setModalOpen(true);
  }

  async function handleSubmit(
    payload
  ) {
    try {
      if (
        selectedUnit
      ) {
        await updateUnit.mutateAsync(
          {
            id:
              selectedUnit.id,

            payload,
          }
        );
      } else {
        await createUnit.mutateAsync(
          payload
        );
      }

      setModalOpen(false);

      setSelectedUnit(
        null
      );
    } catch (error) {
      console.error(error);
    }
  }

  const filteredUnits =
    useMemo(() => {
      return units.filter(
        (unit) =>
          !search ||
          unit.name
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||
          unit.code
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            )
      );
    }, [
      units,
      search,
    ]);

  return (
    <CrudPage
      loading={isLoading}
      toolbar={
        <PageToolbar
          title="Unidades"
          subtitle="Gestão de unidades de medida"
          breadcrumbs={[
            "Estoque",
            "Unidades",
          ]}
          actions={
            <PrimaryAction
              onClick={
                handleCreate
              }
            >
              Nova Unidade
            </PrimaryAction>
          }
        />
      }
      cards={
        <UnitStatsCards
          units={units}
        />
      }
      filters={
        <UnitFilters
          search={search}
          setSearch={
            setSearch
          }
        />
      }
      table={
        <UnitTable
          units={
            filteredUnits
          }
          onEdit={
            handleEdit
          }
        />
      }
      dialogs={
        <CrudModal
          open={modalOpen}
          title={
            selectedUnit
              ? "Editar Unidade"
              : "Nova Unidade"
          }
          onClose={() => {
            setModalOpen(
              false
            );

            setSelectedUnit(
              null
            );
          }}
        >
          <UnitDrawerForm
            unit={
              selectedUnit
            }
            onSubmit={
              handleSubmit
            }
            onSuccess={() => {
              setModalOpen(
                false
              );

              setSelectedUnit(
                null
              );
            }}
          />
        </CrudModal>
      }
    />
  );
}