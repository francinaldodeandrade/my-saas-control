// import Input from "../../../../components/ui/Input";
// import Select from "../../../../components/ui/Select";
// import Button from "../../../../components/ui/Button";

// export default function WarehouseForm({
//   register,
//   handleSubmit,
//   onSubmit,
// }) {
//   return (
//     <form
//       onSubmit={handleSubmit(onSubmit)}
//       className="bg-white p-6 rounded-xl shadow space-y-4"
//     >
//       <Input
//         label="Código"
//         {...register("code")}
//       />

//       <Input
//         label="Nome"
//         {...register("name")}
//       />

//       <Select
//         label="Tipo"
//         {...register("warehouseType")}
//         options={[
//           {
//             label: "Matéria Prima",
//             value: "RAW_MATERIAL",
//           },
//           {
//             label: "Produto Acabado",
//             value: "FINISHED_PRODUCT",
//           },
//           {
//             label: "Vendas",
//             value: "SALES",
//           },
//           {
//             label: "Expedição",
//             value: "EXPEDITION",
//           },
//         ]}
//       />

//       <Button type="submit">
//         Salvar
//       </Button>
//     </form>
//   );
// }
