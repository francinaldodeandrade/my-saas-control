// import { X } from "lucide-react";
// import "../../styles/crud.css";

// export default function CrudModal({
//   open,
//   title,
//   children,
//   onClose,
//   size = "lg",
// }) {
//   if (!open) {
//     return null;
//   }

//   const sizes = {
//     sm: "max-w-lg",
//     md: "max-w-2xl",
//     lg: "max-w-4xl",
//     xl: "max-w-6xl",
//   };

//   return (
//     <div className="fixed inset-0 z-[9999]">
//       {/* Overlay */}

//       <div
//         className="
//           absolute
//           inset-0
//           bg-black/60
//           backdrop-blur-sm
//         "
//         onClick={onClose}
//       />

//       {/* Modal */}

//       <div
//         className="
//           absolute
//           inset-0
//           flex
//           items-center
//           justify-center
//           p-6
//         "
//       >
//         <div
//           className={`
//             bg-white
//             rounded-2xl
//             shadow-2xl
//             w-full
//             ${sizes[size]}
//             max-h-[90vh]
//             flex
//             flex-col
//             overflow-hidden
//             animate-in
//             fade-in
//             zoom-in-95
//           `}
//         >
//           {/* Header */}

//           <div
//             className="
//               flex
//               items-center
//               justify-between
//               px-6
//               py-4
//               border-b
//               bg-white
//             "
//           >
//             <h2 className="text-xl font-semibold">
//               {title}
//             </h2>

//             <button
//               type="button"
//               onClick={onClose}
//               className="
//                 rounded-lg
//                 p-2
//                 hover:bg-slate-100
//               "
//             >
//               <X size={20} />
//             </button>
//           </div>

//           {/* Body */}

//           <div
//             className="
//               flex-1
//               overflow-y-auto
//               p-8
//             "
//           >
//             {children}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { X } from "lucide-react";

import "../../styles/crud.css";

export default function CrudModal({
  open,
  title,
  children,
  onClose,
}) {
  if (!open) {
    return null;
  }

  return (
    <>
      <div
        className="crud-overlay"
        onClick={onClose}
      />

      <div className="crud-modal-wrapper">
        <div className="crud-modal">
          <div className="crud-modal-header">
            <h2>{title}</h2>

            <button
              onClick={onClose}
            >
              <X />
            </button>
          </div>

          <div className="crud-modal-body">
            {children}
          </div>
        </div>
      </div>
    </>
  );
}