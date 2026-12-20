// import CrudModal from "./CrudModal";

// export default function ConfirmDialog({
//   open,
//   title = "Confirmação",
//   message,
//   onClose,
//   onConfirm,
// }) {
//   return (
//     <CrudModal
//       open={open}
//       title={title}
//       onClose={onClose}
//       size="sm"
//     >
//       <div className="space-y-4">
//         <p>{message}</p>

//         <div className="flex justify-end gap-2">
//           <button
//             onClick={onClose}
//             className="
//               px-4
//               py-2
//               border
//               rounded
//             "
//           >
//             Cancelar
//           </button>

//           <button
//             onClick={onConfirm}
//             className="
//               px-4
//               py-2
//               bg-red-600
//               text-white
//               rounded
//             "
//           >
//             Confirmar
//           </button>
//         </div>
//       </div>
//     </CrudModal>
//   );
// }

import CrudModal from "./CrudModal";

export default function ConfirmDialog({
  open,
  title = "Confirmação",
  message,
  loading = false,
  onClose,
  onConfirm,
}) {
  return (
    <CrudModal
      open={open}
      title={title}
      size="sm"
      onClose={onClose}
    >
      <div className="space-y-4">
        <p className="text-slate-600">
          {message}
        </p>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            disabled={loading}
            onClick={onClose}
            className="
              px-4
              py-2
              border
              rounded-lg
              hover:bg-slate-50
            "
          >
            Cancelar
          </button>

          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className="
              px-4
              py-2
              bg-red-600
              text-white
              rounded-lg
              hover:bg-red-700
            "
          >
            {loading
              ? "Processando..."
              : "Confirmar"}
          </button>
        </div>
      </div>
    </CrudModal>
  );
}