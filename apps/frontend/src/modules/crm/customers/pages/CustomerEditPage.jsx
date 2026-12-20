import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useEffect } from "react";

import PageHeader from "../../../../components/ui/PageHeader";

import CustomerForm from "../components/CustomerForm";

import { useCustomer } from "../../../../hooks/customers/useCustomer";
import { useUpdateCustomer } from "../../../../hooks/customers/useUpdateCustomer";

export default function CustomerEditPage() {
  const { id } = useParams();

  const { data } =
    useCustomer(id);

  const { mutateAsync } =
    useUpdateCustomer();

  const methods = useForm();

  useEffect(() => {
    if (data) {
      methods.reset(data);
    }
  }, [data]);

  async function onSubmit(formData) {
    await mutateAsync({
      id,
      payload: formData,
    });
  }

  return (
    <>
      <PageHeader title="Editar Cliente" />

      <CustomerForm
        register={methods.register}
        handleSubmit={
          methods.handleSubmit
        }
        onSubmit={onSubmit}
      />
    </>
  );
}