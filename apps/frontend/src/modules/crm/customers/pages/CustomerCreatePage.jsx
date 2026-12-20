import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";


import CustomerForm from "../components/CustomerForm";
import PageHeader from "../../../../components/ui/PageHeader";

import { useCreateCustomer } from "../../../../hooks/customers/useCreateCustomer";

export default function CustomerCreatePage() {
  const navigate = useNavigate();

  const { mutateAsync } =
    useCreateCustomer();

  const methods = useForm();

  async function onSubmit(data) {
    await mutateAsync(data);

    navigate("/crm/customers");
  }

  return (
    <>
      <PageHeader title="Novo Cliente" />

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