import { Plus } from "lucide-react";

import "../../styles/crud.css";

export default function PrimaryAction({
  children,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        crud-btn
        crud-btn-primary
      "
    >
      <Plus size={18} />

      {children}
    </button>
  );
}