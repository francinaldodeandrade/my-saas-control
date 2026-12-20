// import {
//   AlertTriangle,
//   Loader2,
//   Trash2,
// } from "lucide-react";

// export default function ConfirmDialog({
//   open,
//   title = "Confirmar ação",
//   message,
//   confirmText = "Confirmar",
//   cancelText = "Cancelar",
//   loading = false,
//   danger = true,
//   onClose,
//   onConfirm,
// }) {
//   if (!open) {
//     return null;
//   }

//   return (
//     <div className="fixed inset-0 z-[999]">
//       {/* Overlay */}

//       <div
//         className="
//           absolute
//           inset-0
//           bg-black/50
//           backdrop-blur-sm
//         "
//         onClick={() => {
//           if (!loading) {
//             onClose?.();
//           }
//         }}
//       />

//       {/* Dialog */}

//       <div className="absolute inset-0 flex items-center justify-center p-4">
//         <div
//           className="
//             bg-white
//             rounded-2xl
//             shadow-2xl
//             w-full
//             max-w-md
//             overflow-hidden
//           "
//         >
//           {/* Header */}

//           <div className="p-6">
//             <div className="flex items-start gap-4">
//               <div
//                 className={`
//                   p-3
//                   rounded-xl
//                   ${
//                     danger
//                       ? "bg-red-100"
//                       : "bg-blue-100"
//                   }
//                 `}
//               >
//                 <AlertTriangle
//                   size={24}
//                   className={
//                     danger
//                       ? "text-red-600"
//                       : "text-blue-600"
//                   }
//                 />
//               </div>

//               <div className="flex-1">
//                 <h3 className="text-lg font-semibold text-slate-900">
//                   {title}
//                 </h3>

//                 <p className="text-sm text-slate-500 mt-2">
//                   {message}
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Footer */}

//           <div
//             className="
//               border-t
//               bg-slate-50
//               px-6
//               py-4
//               flex
//               justify-end
//               gap-3
//             "
//           >
//             <button
//               type="button"
//               disabled={loading}
//               onClick={onClose}
//               className="
//                 px-4
//                 py-2
//                 rounded-lg
//                 border
//                 border-slate-300
//                 text-slate-700
//                 hover:bg-slate-100
//                 transition
//               "
//             >
//               {cancelText}
//             </button>

//             <button
//               type="button"
//               disabled={loading}
//               onClick={onConfirm}
//               className="
//                 inline-flex
//                 items-center
//                 gap-2
//                 px-4
//                 py-2
//                 rounded-lg
//                 bg-red-600
//                 text-white
//                 hover:bg-red-700
//                 transition
//               "
//             >
//               {loading ? (
//                 <>
//                   <Loader2
//                     size={16}
//                     className="animate-spin"
//                   />
//                   Processando...
//                 </>
//               ) : (
//                 <>
//                   <Trash2 size={16} />
//                   {confirmText}
//                 </>
//               )}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { X } from "lucide-react";

export default function CrudDrawer({
  open,
  title,
  subtitle,
  children,
  onClose,
  size = "lg",
}) {
  if (!open) {
    return null;
  }

  const widths = {
    sm: "max-w-md",
    md: "max-w-xl",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
  };

  return (
    <div className="fixed inset-0 z-50">
      <div
        onClick={onClose}
        className="
          absolute
          inset-0
          bg-black/50
          backdrop-blur-sm
        "
      />

      <div
        className={`
          absolute
          right-0
          top-0
          h-full
          w-full
          ${widths[size]}
          bg-white
          shadow-2xl
          flex
          flex-col
        `}
      >
        <div
          className="
            flex
            items-center
            justify-between
            border-b
            px-6
            py-4
          "
        >
          <div>
            <h2 className="text-xl font-semibold">
              {title}
            </h2>

            {subtitle && (
              <p className="text-sm text-slate-500">
                {subtitle}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="
              rounded-lg
              p-2
              hover:bg-slate-100
            "
          >
            <X size={20} />
          </button>
        </div>

        <div
          className="
            flex-1
            overflow-y-auto
            p-6
          "
        >
          {children}
        </div>
      </div>
    </div>
  );
}