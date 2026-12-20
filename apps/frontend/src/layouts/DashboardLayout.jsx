// import { Outlet } from "react-router-dom";

// import Sidebar from "../components/common/Sidebar";
// import Header from "../components/common/Header";

// export default function DashboardLayout() {
//   return (
//     <div className="app-layout">
//       <Sidebar />

//       <div className="app-content">
//         <Header />

//         <main className="page-content">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// }

import {
  useEffect,
} from "react";

import { Outlet } from "react-router-dom";

import Sidebar from "../components/common/Sidebar";
import Header from "../components/common/Header";

import useAuth from "../modules/auth/hooks/useAuth";

export default function DashboardLayout() {
  const {
    loadUser,
    authLoading,
  } = useAuth();

  useEffect(() => {
    loadUser();
  }, []);

  if (authLoading) {
    return (
      <div
        className="
          flex
          items-center
          justify-center
          h-screen
        "
      >
        Carregando...
      </div>
    );
  }

  return (
    <div className="app-layout">
      <Sidebar />

      <div className="app-content">
        <Header />

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}