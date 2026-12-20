import useAuth from "./useAuth";

import {
  ROLE_PERMISSIONS,
} from "../../../config/rolePermissions";

export default function usePermission() {
  const { user } = useAuth();

  const role =
    user?.role?.name;

  const permissions =
    ROLE_PERMISSIONS[
      role
    ] || [];

  function can(permission) {
    return permissions.includes(
      permission
    );
  }

  return {
    permissions,
    can,
  };
}