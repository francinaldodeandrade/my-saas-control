// import {
//   TrendingUp,
// } from "lucide-react";

// export default function CrudCards({
//   cards = [],
// }) {
//   return (
//     <div
//       className="
//         grid
//         grid-cols-1
//         md:grid-cols-2
//         xl:grid-cols-4
//         gap-5
//         mb-6
//       "
//     >
//       {cards.map((card) => {
//         const Icon =
//           card.icon;

//         return (
//           <div
//             key={card.title}
//             className="
//               bg-white
//               border
//               border-slate-200
//               rounded-2xl
//               shadow-sm
//               p-5
//               hover:shadow-md
//               transition-all
//             "
//           >
//             <div className="flex items-start justify-between">
//               <div>
//                 <p
//                   className="
//                     text-sm
//                     text-slate-500
//                   "
//                 >
//                   {card.title}
//                 </p>

//                 <h3
//                   className="
//                     text-3xl
//                     font-bold
//                     mt-2
//                     text-slate-900
//                   "
//                 >
//                   {card.value}
//                 </h3>

//                 {card.description && (
//                   <p
//                     className="
//                       text-xs
//                       text-slate-400
//                       mt-2
//                     "
//                   >
//                     {card.description}
//                   </p>
//                 )}
//               </div>

//               <div
//                 className={`
//                   p-3
//                   rounded-xl
//                   ${card.iconBg || "bg-slate-100"}
//                 `}
//               >
//                 <Icon
//                   size={22}
//                   className={
//                     card.iconColor ||
//                     "text-slate-700"
//                   }
//                 />
//               </div>
//             </div>

//             {card.trend && (
//               <div
//                 className="
//                   mt-4
//                   flex
//                   items-center
//                   gap-2
//                 "
//               >
//                 <TrendingUp
//                   size={14}
//                   className="text-green-600"
//                 />

//                 <span
//                   className="
//                     text-xs
//                     font-medium
//                     text-green-600
//                   "
//                 >
//                   {card.trend}
//                 </span>
//               </div>
//             )}
//           </div>
//         );
//       })}
//     </div>
//   );
// }
import "../../styles/crud.css"

export default function CrudCards({
  cards = [],
}) {
  return (
    <div className="crud-kpi-container">
      {cards.map((card) => {
        const Icon =
          card.icon;

        return (
          <div
            key={card.title}
            className="crud-kpi-card"
          >
            <div className="crud-kpi-header">
              <span className="crud-kpi-title">
                {card.title}
              </span>

              {Icon && (
                <div className="crud-kpi-icon">
                  <Icon size={22} />
                </div>
              )}
            </div>

            <div className="crud-kpi-value">
              {card.value}
            </div>
          </div>
        );
      })}
    </div>
  );
}