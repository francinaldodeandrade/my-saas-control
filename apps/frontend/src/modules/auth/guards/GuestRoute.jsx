// import { Navigate } from "react-router-dom";

// import useAuth from "../hooks/useAuth";

// export default function GuestRoute({
//   children,
// }) {
//   const { token } = useAuth();

//   if (token) {
//     return (
//       <Navigate
//         to="/dashboard"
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

export default function GuestRoute({
  children,
}) {
  const { token } =
    useAuth();

  if (
    token &&
    !isTokenExpired(token)
  ) {
    return (
      <Navigate
        to="/dashboard"
        replace
      />
    );
  }

  return children;
}