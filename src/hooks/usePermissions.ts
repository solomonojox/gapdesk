// import { useMemo } from "react";
// import { buildPermissionMap, hasPermission } from "../utilities/permissionsUtil";

// export function usePermissions(rawPermissions) {
//   const map = useMemo(() => buildPermissionMap(rawPermissions), [rawPermissions]);

//   const can = (moduleName, actionName, permission) =>
//     hasPermission(map, moduleName, actionName, permission);
//   const isEmployer = JSON.parse(localStorage.getItem('isEmployer'));

//   return { can, map, isEmployer };
// }

import { useMemo } from "react";
import {
  buildPermissionMap,
  hasPermission,
  PermissionMap,
} from "../utilities/permissionsUtil";

type UsePermissionsReturn = {
  can: (moduleName: string, actionName: string) => boolean;
  map?: PermissionMap;
  isEmployer: boolean;
};

export function usePermissions(
  rawPermissions?: string[]
): UsePermissionsReturn {
  const map = useMemo(
    () => buildPermissionMap(rawPermissions),
    [rawPermissions]
  );

  const can = (moduleName: string, actionName: string): boolean => {
    if (!map) return false;
    return hasPermission(map, moduleName, actionName);
  };

  const isEmployer: boolean = JSON.parse(
    localStorage.getItem("isEmployer") ?? "false"
  );

  return { can, map, isEmployer };
}

// Usage
// if (can("Users", "Create")) {
//   // show create user button
// }