import { Navigate } from "react-router-dom";

import usePermission from "../hooks/usePermission";

export default function PermissionRoute({
  permission,
  children,
}) {
  const { can } =
    usePermission();

  if (!can(permission)) {
    return (
      <Navigate
        to="/dashboard"
        replace
      />
    );
  }

  return children;
}