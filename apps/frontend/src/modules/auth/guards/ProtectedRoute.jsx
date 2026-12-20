// import { Navigate } from "react-router-dom";

// import useAuth from "../hooks/useAuth";

// export default function ProtectedRoute({
//   children,
// }) {
//   const { token } = useAuth();

//   if (!token) {
//     return (
//       <Navigate
//         to="/login"
//         replace
//       />
//     );
//   }

//   return children;
// }

import { Navigate } from "react-router-dom";

import useAuth from "../hooks/useAuth";

import {
  isTokenExpired,
} from "../../../utils/auth.utils";

export default function ProtectedRoute({
  children,
}) {
  const { token } =
    useAuth();

  if (
    !token ||
    isTokenExpired(token)
  ) {
    localStorage.clear();

    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  return children;
}