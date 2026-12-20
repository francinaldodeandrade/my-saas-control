import Input from "../../../../components/ui/Input";

export default function StockFilter({
  search,
  setSearch,
}) {
  return (
    <Input
      label="Pesquisar Produto"
      value={search}
      onChange={(e) =>
        setSearch(e.target.value)
      }
    />
  );
}