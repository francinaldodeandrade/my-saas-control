// import {
//   Search,
// } from "lucide-react";

// export default function CrudSearch({
//   value,
//   onChange,
//   placeholder = "Pesquisar...",
// }) {
//   return (
//     <div className="relative">
//       <Search
//         size={18}
//         className="
//           absolute
//           left-3
//           top-3
//           text-slate-400
//         "
//       />

//       <input
//         value={value}
//         onChange={
//           onChange
//         }
//         placeholder={
//           placeholder
//         }
//         className="crud-input"
//       />

      
//     </div>
//   );
// }

import { Search } from "lucide-react";

export default function CrudSearch({
  value,
  onChange,
  placeholder = "Pesquisar...",
}) {
  return (
    <div className="crud-search">
     <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="crud-input"
      />
      <Search
        size={35}
        className="crud-search-icon"
      />
     </div>
     
  );
}
