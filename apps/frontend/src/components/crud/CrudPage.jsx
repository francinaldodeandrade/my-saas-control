export default function CrudPage({
  toolbar,
  cards,
  filters,
  table,
  dialogs,
  loading,
}) {
  return (
    <div className="crud-page">
      {toolbar}

      {cards}

      {filters}

      {loading ? (
        <div>Carregando...</div>
      ) : (
        table
      )}

      {dialogs}
    </div>
  );
}